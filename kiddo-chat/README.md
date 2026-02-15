# Kiddo Chat 🌟

Real-time AI conversation app for children - built with React + TypeScript + Gemini.

## Setup

```bash
npm install
npm start
```

Enter your Gemini API key when prompted (get one free at [Google AI Studio](https://aistudio.google.com/apikey)).

## Features

- Voice conversations with AI about images
- 60-second timed sessions
- AI tool calls trigger UI effects (confetti, highlights, mood changes)
- Child-friendly design

## Project Structure

```
src/
├── assets/        # Image data
├── components/    # React components (TSX)
├── context/       # React context
├── hooks/         # Custom hooks
├── services/      # Gemini + Speech APIs
├── types/         # TypeScript types
└── utils/         # Helpers
```

## Tech

- React 18 + TypeScript
- Google Gemini 1.5 Flash
- Web Speech API
- CSS with custom properties
