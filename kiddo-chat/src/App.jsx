// App.jsx
// Main application component

import React, { useState, useEffect } from 'react';
import { ConversationProvider, useConversationContext } from './context/ConversationContext';
import {
  ApiKeySetup,
  ImageDisplay,
  ImagePicker,
  ChatMessages,
  ConversationControls,
  Celebration
} from './components';
import { useConversation } from './hooks/useConversation';
import { useUIEffects } from './hooks/useUIEffects';
import { getRandomImage } from './assets/imageData';
import './App.css';

function ChatApp() {
  const { isInitialized, restoreSession } = useConversationContext();
  const [selectedImage, setSelectedImage] = useState(null);
  const [isRestoring, setIsRestoring] = useState(true);

  const {
    showCelebration,
    celebrationIntensity,
    highlightArea,
    getMoodColor,
    handleToolCall,
    resetEffects
  } = useUIEffects();

  const {
    messages,
    isActive,
    isListening,
    isSpeaking,
    timeRemaining,
    error,
    startConversation,
    endConversation,
    toggleListening
  } = useConversation(selectedImage, handleToolCall);

  // try to restore previous session
  useEffect(() => {
    const restore = async () => {
      await restoreSession();
      setIsRestoring(false);
    };
    restore();
  }, [restoreSession]);

  // set random image on load
  useEffect(() => {
    if (!selectedImage) {
      setSelectedImage(getRandomImage());
    }
  }, [selectedImage]);

  // reset effects when conversation ends
  useEffect(() => {
    if (!isActive) {
      resetEffects();
    }
  }, [isActive, resetEffects]);

  if (isRestoring) {
    return (
      <div className="loading-screen">
        <div className="loader">
          <span>🌈</span>
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  if (!isInitialized) {
    return <ApiKeySetup />;
  }

  const moodColor = getMoodColor();

  return (
    <div 
      className="app"
      style={{ '--mood-color': moodColor }}
    >
      <header className="app-header">
        <h1>🌟 Kiddo Chat 🌟</h1>
        <p className="tagline">Let's talk about pictures!</p>
      </header>

      <main className="app-main">
        <section className="left-panel">
          <ImageDisplay 
            image={selectedImage} 
            highlightArea={highlightArea}
          />
          
          {!isActive && (
            <ImagePicker
              selectedImage={selectedImage}
              onSelect={setSelectedImage}
              disabled={isActive}
            />
          )}
        </section>

        <section className="right-panel">
          <ChatMessages messages={messages} />
          
          {error && (
            <div className="error-banner">
              <span>😅</span> {error}
            </div>
          )}

          <ConversationControls
            isActive={isActive}
            isListening={isListening}
            isSpeaking={isSpeaking}
            timeRemaining={timeRemaining}
            onStart={startConversation}
            onEnd={endConversation}
            onToggleMic={toggleListening}
            disabled={!selectedImage}
          />
        </section>
      </main>

      <Celebration 
        show={showCelebration} 
        intensity={celebrationIntensity}
      />

      <footer className="app-footer">
        <p>Made with 💜 for curious kids</p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <ConversationProvider>
      <ChatApp />
    </ConversationProvider>
  );
}

export default App;
