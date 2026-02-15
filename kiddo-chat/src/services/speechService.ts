import { SpeechRecognitionEvent } from "../types";

type ResultCallback = (transcript: string) => void;
type ErrorCallback = (error: string) => void;

declare global {
  interface Window {
    SpeechRecognition: new () => SpeechRecognition;
    webkitSpeechRecognition: new () => SpeechRecognition;
  }
}

interface SpeechRecognition extends EventTarget {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}

class SpeechService {
  private recognition: SpeechRecognition | null = null;
  private synthesis: SpeechSynthesis;
  private isListening = false;
  private onResultCallback: ResultCallback | null = null;
  private onErrorCallback: ErrorCallback | null = null;
  private restartTimeout: ReturnType<typeof setTimeout> | null = null;
  private shouldRestart = false;

  constructor() {
    this.synthesis = window.speechSynthesis;
  }

  private createRecognition(): SpeechRecognition | null {
    const SpeechRecognitionAPI =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognitionAPI) {
      console.warn("Speech recognition not supported");
      return null;
    }

    const recognition = new SpeechRecognitionAPI();
    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    return recognition;
  }

  startListening(onResult: ResultCallback, onError?: ErrorCallback): void {
    this.onResultCallback = onResult;
    this.onErrorCallback = onError || null;
    this.shouldRestart = true;

    this.doStartListening();
  }

  private doStartListening(): void {
    if (!this.shouldRestart) return;

    // Create fresh recognition each time
    this.recognition = this.createRecognition();

    if (!this.recognition) {
      this.onErrorCallback?.("Speech recognition not available");
      return;
    }

    this.recognition.onresult = (event: SpeechRecognitionEvent) => {
      const transcript = event.results[0][0].transcript;
      console.log("Heard:", transcript);

      this.shouldRestart = false;
      this.isListening = false;

      if (this.onResultCallback) {
        this.onResultCallback(transcript);
      }
    };

    this.recognition.onerror = (event) => {
      console.log("Speech error:", event.error);

      // Keep restarting on no-speech, abort on real errors
      if (event.error === "no-speech" || event.error === "aborted") {
        if (this.shouldRestart) {
          this.restartTimeout = setTimeout(() => this.doStartListening(), 100);
        }
      } else {
        this.isListening = false;
        this.onErrorCallback?.(event.error);
      }
    };

    this.recognition.onend = () => {
      // Auto-restart if we should still be listening
      if (this.shouldRestart) {
        this.restartTimeout = setTimeout(() => this.doStartListening(), 100);
      } else {
        this.isListening = false;
      }
    };

    try {
      this.recognition.start();
      this.isListening = true;
    } catch (err) {
      console.log("Recognition start error, retrying...");
      if (this.shouldRestart) {
        this.restartTimeout = setTimeout(() => this.doStartListening(), 200);
      }
    }
  }

  stopListening(): void {
    this.shouldRestart = false;

    if (this.restartTimeout) {
      clearTimeout(this.restartTimeout);
      this.restartTimeout = null;
    }

    if (this.recognition) {
      try {
        this.recognition.stop();
      } catch (e) {
        // ignore
      }
      this.recognition = null;
    }

    this.isListening = false;
  }

  speak(text: string, onEnd?: () => void): void {
    this.synthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    const voices = this.synthesis.getVoices();
    const preferredVoice = voices.find((v) => v.name.includes("Zira"));
voices.find((v) => v.lang.startsWith("en"));

    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    utterance.rate = 0.9;
    utterance.pitch = 1.1;
    utterance.volume = 1;

    utterance.onend = () => onEnd?.();
    utterance.onerror = () => onEnd?.();

    this.synthesis.speak(utterance);
  }

  cancelSpeech(): void {
    this.synthesis.cancel();
  }

  async preloadVoices(): Promise<SpeechSynthesisVoice[]> {
    return new Promise((resolve) => {
      const voices = this.synthesis.getVoices();
      if (voices.length > 0) {
        resolve(voices);
        return;
      }

      this.synthesis.onvoiceschanged = () => {
        resolve(this.synthesis.getVoices());
      };

      setTimeout(() => resolve([]), 1000);
    });
  }
}

const speechService = new SpeechService();
export default speechService;
