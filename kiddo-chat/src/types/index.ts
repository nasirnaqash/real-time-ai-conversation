export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export interface ImagePrompt {
  id: string;
  src: string;
  alt: string;
  topic: string;
  starterPrompt: string;
}

export interface ToolCall {
  name: string;
  args: Record<string, unknown>;
}

export interface AIResponse {
  text: string;
  toolCalls: ToolCall[];
}

export interface FunctionDeclaration {
  name: string;
  description: string;
  parameters: {
    type: string;
    properties: Record<string, unknown>;
    required: string[];
  };
}

export const UI_TOOLS: FunctionDeclaration[] = [
  {
    name: 'trigger_celebration',
    description: 'Triggers a fun celebration animation on screen when the child does something great',
    parameters: {
      type: 'object',
      properties: {
        reason: {
          type: 'string',
          description: 'Why we are celebrating'
        },
        intensity: {
          type: 'string',
          enum: ['small', 'medium', 'big'],
          description: 'How big the celebration should be'
        }
      },
      required: ['reason']
    }
  },
  {
    name: 'highlight_image_area',
    description: 'Highlights a specific part of the image being discussed',
    parameters: {
      type: 'object',
      properties: {
        area: {
          type: 'string',
          description: 'Which part of the image to highlight (top, bottom, left, right, center)'
        }
      },
      required: ['area']
    }
  },
  {
    name: 'change_background_mood',
    description: 'Changes the background color/mood based on conversation tone',
    parameters: {
      type: 'object',
      properties: {
        mood: {
          type: 'string',
          enum: ['happy', 'curious', 'excited', 'calm'],
          description: 'The mood to set'
        }
      },
      required: ['mood']
    }
  }
];

// web speech api types (not fully typed in standard lib)
export interface SpeechRecognitionEvent extends Event {
  results: SpeechRecognitionResultList;
}

export interface SpeechRecognitionResultList {
  readonly length: number;
  item(index: number): SpeechRecognitionResult;
  [index: number]: SpeechRecognitionResult;
}

export interface SpeechRecognitionResult {
  readonly length: number;
  item(index: number): SpeechRecognitionAlternative;
  [index: number]: SpeechRecognitionAlternative;
  readonly isFinal: boolean;
}

export interface SpeechRecognitionAlternative {
  readonly transcript: string;
  readonly confidence: number;
}
