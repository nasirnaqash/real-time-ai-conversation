import { useState, useCallback } from 'react';
import { ToolCall } from '../types';

const MOOD_COLORS: Record<string, string> = {
  happy: '#FFE66D',
  curious: '#4ECDC4',
  excited: '#FF6B6B',
  calm: '#95E1D3',
  default: '#667eea'
};

interface UseUIEffectsReturn {
  showCelebration: boolean;
  celebrationIntensity: string;
  highlightArea: string | null;
  backgroundMood: string;
  getMoodColor: () => string;
  handleToolCall: (call: ToolCall) => void;
  resetEffects: () => void;
}

export function useUIEffects(): UseUIEffectsReturn {
  const [showCelebration, setShowCelebration] = useState(false);
  const [celebrationIntensity, setCelebrationIntensity] = useState('medium');
  const [highlightArea, setHighlightArea] = useState<string | null>(null);
  const [backgroundMood, setBackgroundMood] = useState('default');

  const triggerCelebration = useCallback((intensity = 'medium') => {
    setCelebrationIntensity(intensity);
    setShowCelebration(true);

    const duration = intensity === 'big' ? 3000 : intensity === 'medium' ? 2000 : 1500;
    setTimeout(() => setShowCelebration(false), duration);
  }, []);

  const triggerHighlight = useCallback((area: string) => {
    setHighlightArea(area);
    setTimeout(() => setHighlightArea(null), 2500);
  }, []);

  const changeMood = useCallback((mood: string) => {
    setBackgroundMood(mood);
  }, []);

  const handleToolCall = useCallback((toolCall: ToolCall) => {
    const { name, args } = toolCall;

    switch (name) {
      case 'trigger_celebration':
        triggerCelebration((args.intensity as string) || 'medium');
        break;
      case 'highlight_image_area':
        triggerHighlight(args.area as string);
        break;
      case 'change_background_mood':
        changeMood(args.mood as string);
        break;
      default:
        console.log('Unknown tool:', name);
    }
  }, [triggerCelebration, triggerHighlight, changeMood]);

  const getMoodColor = useCallback(() => {
    return MOOD_COLORS[backgroundMood] || MOOD_COLORS.default;
  }, [backgroundMood]);

  const resetEffects = useCallback(() => {
    setShowCelebration(false);
    setHighlightArea(null);
    setBackgroundMood('default');
  }, []);

  return {
    showCelebration,
    celebrationIntensity,
    highlightArea,
    backgroundMood,
    getMoodColor,
    handleToolCall,
    resetEffects
  };
}
