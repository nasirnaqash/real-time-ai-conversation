export const UI_TOOLS = [
  {
    name: "trigger_celebration",
    description:
      "Triggers a fun celebration animation on screen when the child does something great",
    parameters: {
      type: "object",
      properties: {
        reason: { type: "string", description: "Why we are celebrating" },
        intensity: {
          type: "string",
          enum: ["small", "medium", "big"],
          description: "How big the celebration should be",
        },
      },
      required: ["reason"],
    },
  },
  {
    name: "highlight_image_area",
    description: "Highlights a specific part of the image being discussed",
    parameters: {
      type: "object",
      properties: {
        area: {
          type: "string",
          description:
            "Which part of the image to highlight (top, bottom, left, right, center)",
        },
      },
      required: ["area"],
    },
  },
  {
    name: "change_background_mood",
    description: "Changes the background color/mood based on conversation tone",
    parameters: {
      type: "object",
      properties: {
        mood: {
          type: "string",
          enum: ["happy", "curious", "excited", "calm"],
          description: "The mood to set",
        },
      },
      required: ["mood"],
    },
  },
];
