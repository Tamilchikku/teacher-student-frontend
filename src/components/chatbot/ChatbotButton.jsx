import React from 'react';
import './ChatbotButton.css';

const ChatbotButton = ({ onClick, isOpen }) => {
  return (
    <button 
      className={`chatbot-button ${isOpen ? 'chatbot-button-open' : ''}`}
      onClick={onClick}
      title="Chat with Assistant"
    >
      <span className="chatbot-icon">
        {isOpen ? '✕' : '💬'}
      </span>
      <span className="chatbot-pulse"></span>
    </button>
  );
};

export default ChatbotButton;