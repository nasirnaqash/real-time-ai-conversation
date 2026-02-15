// components/ApiKeySetup.jsx
// Initial setup screen for entering Gemini API key

import React, { useState } from 'react';
import { useConversationContext } from '../context/ConversationContext';

function ApiKeySetup() {
  const [keyInput, setKeyInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { initializeGemini, initError } = useConversationContext();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!keyInput.trim()) return;

    setIsLoading(true);
    await initializeGemini(keyInput.trim());
    setIsLoading(false);
  };

  return (
    <div className="api-setup">
      <div className="setup-card">
        <div className="setup-icon">🔑</div>
        <h1>Welcome to Kiddo Chat!</h1>
        <p className="setup-description">
          Enter your Gemini API key to start having fun conversations about pictures!
        </p>
        
        <form onSubmit={handleSubmit}>
          <input
            type="password"
            value={keyInput}
            onChange={(e) => setKeyInput(e.target.value)}
            placeholder="Paste your Gemini API key here..."
            className="api-input"
            disabled={isLoading}
          />
          
          <button 
            type="submit" 
            className="start-btn"
            disabled={!keyInput.trim() || isLoading}
          >
            {isLoading ? 'Setting up...' : "Let's Go! 🚀"}
          </button>
        </form>

        {initError && (
          <div className="error-message">
            <span>⚠️</span> {initError}
          </div>
        )}

        <div className="help-text">
          <p>
            Get your free API key from{' '}
            <a 
              href="https://aistudio.google.com/apikey" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              Google AI Studio
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default ApiKeySetup;
