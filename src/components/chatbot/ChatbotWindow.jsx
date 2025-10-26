import React, { useState, useRef, useEffect } from 'react';
import { useChatbot } from '../../pages/context/ChatbotContext';
import './chatbotWindow.css';

const ChatbotWindow = () => {
  const { 
    isChatbotOpen, 
    messages, 
    isTyping, 
    closeChatbot, 
    sendMessage, 
    clearChat 
  } = useChatbot();
  
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isChatbotOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isChatbotOpen]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (inputText.trim()) {
      sendMessage(inputText);
      setInputText('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage(e);
    }
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const quickActions = [
    { label: "How to create articles?", emoji: "📝" },
    { label: "View analytics", emoji: "📊" },
    { label: "Student progress", emoji: "👥" },
    { label: "Platform help", emoji: "❓" }
  ];

  if (!isChatbotOpen) return null;

  return (
    <div className="chatbot-window">
      <div className="chatbot-header">
        <div className="chatbot-title">
          <div className="chatbot-avatar">🤖</div>
          <div className="chatbot-info">
            <h3>EduAnalytics Assistant</h3>
            <span className="chatbot-status">
              {isTyping ? 'Typing...' : 'Online'}
            </span>
          </div>
        </div>
        <div className="chatbot-actions">
          <button 
            onClick={clearChat}
            className="chatbot-action-btn"
            title="Clear chat"
          >
            🗑️
          </button>
          <button 
            onClick={closeChatbot}
            className="chatbot-action-btn"
            title="Close chat"
          >
            ✕
          </button>
        </div>
      </div>

      <div className="chatbot-messages">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`message ${message.sender === 'user' ? 'message-user' : 'message-bot'}`}
          >
            <div className="message-content">
              <div className="message-text">{message.text}</div>
              <div className="message-time">
                {formatTime(message.timestamp)}
              </div>
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="message message-bot">
            <div className="message-content">
              <div className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Actions */}
      {messages.length <= 2 && (
        <div className="quick-actions">
          <p>Quick questions:</p>
          <div className="quick-buttons">
            {quickActions.map((action, index) => (
              <button
                key={index}
                onClick={() => sendMessage(action.label)}
                className="quick-button"
              >
                <span className="quick-emoji">{action.emoji}</span>
                {action.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <form onSubmit={handleSendMessage} className="chatbot-input-form">
        <div className="input-container">
          <input
            ref={inputRef}
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message here..."
            className="chatbot-input"
            disabled={isTyping}
          />
          <button 
            type="submit" 
            className="send-button"
            disabled={!inputText.trim() || isTyping}
          >
            <span className="send-icon">↑</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default ChatbotWindow;