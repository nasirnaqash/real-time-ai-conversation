import { useState, useCallback, useRef, useEffect } from "react";
import geminiService from "../services/geminiService";
import speechService from "../services/speechService";
import { Message, ImagePrompt, ToolCall, AIResponse } from "../types";

const CONVERSATION_DURATION = 60;

interface UseConversationReturn {
  messages: Message[];
  isActive: boolean;
  isListening: boolean;
  isSpeaking: boolean;
  timeRemaining: number;
  error: string | null;
  startConversation: () => Promise<void>;
  endConversation: () => void;
  toggleListening: () => void;
}

export function useConversation(
  imageContext: ImagePrompt | null,
  onToolCall?: (call: ToolCall) => void,
): UseConversationReturn {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isActive, setIsActive] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(CONVERSATION_DURATION);
  const [error, setError] = useState<string | null>(null);

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const isProcessingRef = useRef(false);
  const isActiveRef = useRef(false);

  // keep ref in sync
  useEffect(() => {
    isActiveRef.current = isActive;
  }, [isActive]);

  // cleanup
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      speechService.cancelSpeech();
      speechService.stopListening();
    };
  }, []);

  const endConversation = useCallback(() => {
    setIsActive(false);
    setIsListening(false);
    speechService.stopListening();
    speechService.cancelSpeech();
    geminiService.endConversation();
    if (timerRef.current) clearInterval(timerRef.current);
  }, []);

  // timer
  useEffect(() => {
    if (isActive && timeRemaining > 0) {
      timerRef.current = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            endConversation();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, endConversation]);

  const addMessage = useCallback(
    (role: "user" | "assistant", content: string): Message => {
      const newMsg: Message = {
        id: Date.now().toString(),
        role,
        content,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, newMsg]);
      return newMsg;
    },
    [],
  );

  const startListening = useCallback(() => {
    console.log(
      "startListening called, isProcessing:",
      isProcessingRef.current,
    );

    if (isProcessingRef.current) return;

    setIsListening(true);

    speechService.startListening(
      async (transcript: string) => {
        setIsListening(false);

        if (isProcessingRef.current) return;
        isProcessingRef.current = true;

        addMessage("user", transcript);

        try {
          const response: AIResponse =
            await geminiService.sendMessage(transcript);

          if (response.text) {
            addMessage("assistant", response.text);
          }

          if (response.toolCalls?.length > 0) {
            for (const call of response.toolCalls) {
              onToolCall?.(call);
            }
          }

          if (response.text) {
            setIsSpeaking(true);
            speechService.speak(response.text, () => {
              setIsSpeaking(false);
              if (isActiveRef.current) {
                setTimeout(() => startListening(), 300);
              }
            });
          }
        } catch (err) {
          console.error("Error:", err);
          setError("Something went wrong");
        } finally {
          isProcessingRef.current = false;
        }
      },
      (err: string) => {
        setIsListening(false);
        if (err === "no-speech" && isActiveRef.current) {
          setTimeout(() => startListening(), 500);
        }
      },
    );
  }, [addMessage, onToolCall]);

  const handleAIResponse = useCallback(
    async (response: AIResponse) => {
      if (response.text) {
        addMessage("assistant", response.text);
      }

      if (response.toolCalls?.length > 0) {
        for (const call of response.toolCalls) {
          onToolCall?.(call);
        }
      }

      if (response.text) {
        setIsSpeaking(true);
        speechService.speak(response.text, () => {
          setIsSpeaking(false);
          if (isActiveRef.current) {
            startListening();
          }
        });
      }
    },
    [addMessage, onToolCall, startListening],
  );

  const startConversation = useCallback(async () => {
    if (!imageContext) {
      setError("No image selected");
      return;
    }

    setError(null);
    setMessages([]);
    setTimeRemaining(CONVERSATION_DURATION);
    setIsActive(true);
    isProcessingRef.current = true;

    try {
      await speechService.preloadVoices();
      const response = await geminiService.startConversation(imageContext);
      await handleAIResponse(response);
    } catch (err) {
      console.error("Failed to start:", err);
      setError("Could not start conversation");
      setIsActive(false);
    } finally {
      isProcessingRef.current = false;
    }
  }, [imageContext, handleAIResponse]);

  const toggleListening = useCallback(() => {
    if (isListening) {
      speechService.stopListening();
      setIsListening(false);
    } else {
      startListening();
    }
  }, [isListening, startListening]);

  return {
    messages,
    isActive,
    isListening,
    isSpeaking,
    timeRemaining,
    error,
    startConversation,
    endConversation,
    toggleListening,
  };
}
