import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import geminiService from '../services/geminiService';

interface ConversationContextType {
  isInitialized: boolean;
  apiKey: string;
  initError: string | null;
  initializeGemini: (key: string) => Promise<boolean>;
  restoreSession: () => Promise<boolean>;
}

const ConversationContext = createContext<ConversationContextType | null>(null);

interface ProviderProps {
  children: ReactNode;
}

export function ConversationProvider({ children }: ProviderProps) {
  const [isInitialized, setIsInitialized] = useState(false);
  const [apiKey, setApiKey] = useState('');
  const [initError, setInitError] = useState<string | null>(null);

  const initializeGemini = useCallback(async (key: string): Promise<boolean> => {
    try {
      setInitError(null);
      await geminiService.initialize(key);
      setApiKey(key);
      setIsInitialized(true);
      sessionStorage.setItem('gemini_key', key);
      return true;
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to initialize';
      setInitError(msg);
      return false;
    }
  }, []);

  const restoreSession = useCallback(async (): Promise<boolean> => {
    const savedKey = sessionStorage.getItem('gemini_key');
    if (savedKey) {
      return initializeGemini(savedKey);
    }
    return false;
  }, [initializeGemini]);

  const value: ConversationContextType = {
    isInitialized,
    apiKey,
    initError,
    initializeGemini,
    restoreSession
  };

  return (
    <ConversationContext.Provider value={value}>
      {children}
    </ConversationContext.Provider>
  );
}

export function useConversationContext(): ConversationContextType {
  const context = useContext(ConversationContext);
  if (!context) {
    throw new Error('useConversationContext must be used within ConversationProvider');
  }
  return context;
}
