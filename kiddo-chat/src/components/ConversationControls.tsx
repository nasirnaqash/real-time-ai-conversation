import React from 'react';
import { formatTime } from '../utils/helpers';

interface Props {
  isActive: boolean;
  isListening: boolean;
  isSpeaking: boolean;
  timeRemaining: number;
  onStart: () => void;
  onEnd: () => void;
  onToggleMic: () => void;
  disabled: boolean;
}

function ConversationControls({
  isActive,
  isListening,
  isSpeaking,
  timeRemaining,
  onStart,
  onEnd,
  onToggleMic,
  disabled
}: Props) {
  const getStatusText = () => {
    if (isSpeaking) return '🗣️ AI is talking...';
    if (isListening) return '🎤 Listening...';
    if (isActive) return '👂 Tap mic to talk!';
    return 'Ready to chat!';
  };

  const getTimerClass = () => {
    if (timeRemaining <= 10) return 'timer danger';
    if (timeRemaining <= 20) return 'timer warning';
    return 'timer';
  };

  return (
    <div className="controls">
      {isActive && (
        <div className={getTimerClass()}>
          <span className="timer-icon">⏱️</span>
          <span className="timer-value">{formatTime(timeRemaining)}</span>
        </div>
      )}

      <div className="status-indicator">{getStatusText()}</div>

      <div className="control-buttons">
        {!isActive ? (
          <button
            className="btn primary large"
            onClick={onStart}
            disabled={disabled}
          >
            <span>🎙️</span>
            Start Talking!
          </button>
        ) : (
          <>
            <button
              className={`btn mic ${isListening ? 'active' : ''} ${isSpeaking ? 'disabled' : ''}`}
              onClick={onToggleMic}
              disabled={isSpeaking}
            >
              <span className="mic-icon">{isListening ? '🔴' : '🎤'}</span>
              {isListening ? 'Listening...' : 'Tap to Talk'}
            </button>

            <button className="btn secondary" onClick={onEnd}>
              <span>✋</span>
              End Chat
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default ConversationControls;
