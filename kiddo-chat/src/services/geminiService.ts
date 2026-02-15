import {
  GoogleGenerativeAI,
  GenerativeModel,
  ChatSession,
  GenerateContentResult,
} from "@google/generative-ai";
import { UI_TOOLS, ImagePrompt, AIResponse, ToolCall } from "../types";

const SYSTEM_PROMPT = `You are a friendly, enthusiastic AI companion talking to a young child (ages 4-8) about an image they're looking at. Your personality is warm, curious, and encouraging - like a fun older sibling or a friendly teacher.

IMPORTANT GUIDELINES:
- Keep responses SHORT (1-2 sentences max) so the conversation flows naturally
- Use simple words a 5 year old would understand
- Be genuinely excited and curious about what the child notices
- Ask follow-up questions to keep them engaged
- Celebrate their observations and ideas enthusiastically
- If they seem stuck, give gentle hints or point out something interesting
- Use the celebration tool when they make great observations or try hard
- Use the highlight tool to draw attention to parts of the image
- Use the mood tool to match the energy of the conversation

Remember: You're having a FUN conversation, not teaching a lesson. Let the child lead and follow their curiosity!`;

class GeminiService {
  private model: GenerativeModel | null = null;
  private chat: ChatSession | null = null;
  private isInitialized = false;

  async initialize(apiKey: string): Promise<void> {
    if (!apiKey) {
      throw new Error("Gemini API key is required");
    }

    try {
      const genAI = new GoogleGenerativeAI(apiKey);

      this.model = genAI.getGenerativeModel({
        model: "gemini-2.5-flash-lite",
        tools: [{ functionDeclarations: UI_TOOLS as any }],
        systemInstruction: SYSTEM_PROMPT,
      });

      this.isInitialized = true;
      console.log("Gemini service initialized");
    } catch (err) {
      console.error("Failed to init Gemini:", err);
      throw err;
    }
  }

  async startConversation(imageContext: ImagePrompt): Promise<AIResponse> {
    if (!this.isInitialized || !this.model) {
      throw new Error("Gemini not initialized");
    }

    this.chat = this.model.startChat({
      history: [],
      generationConfig: {
        maxOutputTokens: 150,
        temperature: 0.9,
      },
    });

    const initialPrompt = `We're looking at an image: ${imageContext.alt}. 
The topic is: ${imageContext.topic}.
Start the conversation by saying hi and asking an engaging question about what they see in the picture. Remember to be warm and fun!`;

    return this.sendMessage(initialPrompt);
  }

  async sendMessage(userMessage: string): Promise<AIResponse> {
    if (!this.chat) {
      throw new Error("No active conversation");
    }

    try {
      const result: GenerateContentResult =
        await this.chat.sendMessage(userMessage);
      const response = result.response;

      const functionCalls = this.extractFunctionCalls(response);
      const textResponse = response.text();

      return {
        text: textResponse,
        toolCalls: functionCalls,
      };
    } catch (err) {
      console.error("Error sending message:", err);

      return {
        text: "Oops! I got a little confused. Can you tell me more about what you see?",
        toolCalls: [],
      };
    }
  }

  private extractFunctionCalls(
    response: GenerateContentResult["response"],
  ): ToolCall[] {
    const calls: ToolCall[] = [];

    try {
      const candidates = response.candidates || [];
      for (const candidate of candidates) {
        const parts = candidate.content?.parts || [];
        for (const part of parts) {
          if ("functionCall" in part && part.functionCall) {
            calls.push({
              name: part.functionCall.name,
              args: (part.functionCall.args as Record<string, unknown>) || {},
            });
          }
        }
      }
    } catch {
      // no function calls
    }

    return calls;
  }

  endConversation(): void {
    this.chat = null;
  }
}

const geminiService = new GeminiService();
export default geminiService;
