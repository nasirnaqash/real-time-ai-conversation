// components/ChatMessages.jsx
// Displays the conversation history in a friendly chat bubble format

import React, { useEffect, useRef } from 'react';

function ChatMessages({ messages }) {
  const messagesEndRef = useRef(null);

  // auto-scroll to latest message
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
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
      {messages.map((msg, index) => (
        <div 
          key={msg.id}
          className={`message ${msg.role}`}
          style={{ animationDelay: `${index * 0.05}s` }}
        >
          <div className="message-avatar">
            {msg.role === 'assistant' ? '🤖' : '👧'}
          </div>
          <div className="message-bubble">
            <p>{msg.content}</p>
          </div>
        </div>
      ))}
      <div ref={messagesEndRef} />
    </div>
  );
}

export default ChatMessages;
