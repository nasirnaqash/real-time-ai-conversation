import React, { useEffect, useRef } from 'react';
import { Message } from '../types';

interface Props {
  messages: Message[];
}

function ChatMessages({ messages }: Props) {
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (messages.length === 0) {
    return (
      <div className="chat-messages empty">
        <div className="no-messages">
          <span>💬</span>
          <p>Your conversation will appear here!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="chat-messages">
      {messages.map((msg, idx) => (
        <div
          key={msg.id}
          className={`message ${msg.role}`}
          style={{ animationDelay: `${idx * 0.05}s` }}
        >
          <div className="message-avatar">
            {msg.role === 'assistant' ? '🤖' : '👧'}
          </div>
          <div className="message-bubble">
            <p>{msg.content}</p>
          </div>
        </div>
      ))}
      <div ref={endRef} />
    </div>
  );
}

export default ChatMessages;
