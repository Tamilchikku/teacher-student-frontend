import React, { createContext, useState, useContext, useRef, useEffect } from 'react';

const ChatbotContext = createContext();

export const useChatbot = () => {
  const context = useContext(ChatbotContext);
  if (!context) {
    throw new Error('useChatbot must be used within a ChatbotProvider');
  }
  return context;
};

export const ChatbotProvider = ({ children }) => {
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your EduAnalytics assistant. How can I help you today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const openChatbot = () => setIsChatbotOpen(true);
  const closeChatbot = () => setIsChatbotOpen(false);
  const toggleChatbot = () => setIsChatbotOpen(prev => !prev);

  // Predefined responses based on keywords
  const getBotResponse = (userMessage) => {
    const message = userMessage.toLowerCase();
    
    // Article related queries
    if (message.includes('article') || message.includes('content')) {
      if (message.includes('create') || message.includes('make') || message.includes('new')) {
        return "To create a new article, go to the Articles page and click 'Create New Article'. You can add text, images, videos, and 3D objects to make engaging content for your students.";
      }
      if (message.includes('view') || message.includes('see') || message.includes('read')) {
        return "You can view all articles in the Articles section. Use the search and filter options to find specific content by category or keywords.";
      }
      return "I can help you with articles! You can create, view, and manage educational content. What specific help do you need with articles?";
    }
    
    // Analytics related queries
    if (message.includes('analytics') || message.includes('stat') || message.includes('data') || message.includes('report')) {
      if (message.includes('student') || message.includes('progress')) {
        return "Student analytics show reading progress, time spent, and completion rates. You can view individual student performance in the Analytics section.";
      }
      if (message.includes('view') || message.includes('engagement')) {
        return "The analytics dashboard displays article views, reading time, and category-wise performance. You can see trends and student engagement metrics.";
      }
      return "Analytics help you track student engagement and article performance. You can see views, reading time, and progress data in the Analytics section.";
    }
    
    // Dashboard queries
    if (message.includes('dashboard') || message.includes('home') || message.includes('overview')) {
      return "Your dashboard provides an overview of key metrics. Teachers see article stats and student engagement, while students see their learning progress and recommendations.";
    }
    
    // Technical help
    if (message.includes('help') || message.includes('support') || message.includes('problem')) {
      return "I'm here to help! For technical issues, please check your internet connection and try refreshing the page. If problems persist, contact our support team.";
    }
    
    // General greetings
    if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
      return "Hello! I'm your EduAnalytics assistant. How can I help you with the platform today?";
    }
    
    // Default response
    const defaultResponses = [
      "I understand you're asking about: '" + userMessage + "'. Could you provide more details so I can assist you better?",
      "I'm still learning about all the platform features. For now, I can help you with articles, analytics, and general navigation.",
      "That's an interesting question! Currently, I can help you with creating content, tracking analytics, and navigating the platform.",
      "I'd love to help! Could you rephrase your question or ask about articles, student progress, or platform features?"
    ];
    
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
  };

  const sendMessage = async (text) => {
    if (!text.trim()) return;

    // Add user message
    const userMessage = {
      id: Date.now(),
      text: text.trim(),
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    // Simulate bot thinking and response
    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        text: getBotResponse(text),
        sender: 'bot',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000); // Random delay between 1-2 seconds
  };

  const clearChat = () => {
    setMessages([
      {
        id: 1,
        text: "Hello! I'm your EduAnalytics assistant. How can I help you today?",
        sender: 'bot',
        timestamp: new Date()
      }
    ]);
  };

  const value = {
    isChatbotOpen,
    messages,
    isTyping,
    openChatbot,
    closeChatbot,
    toggleChatbot,
    sendMessage,
    clearChat
  };

  return (
    <ChatbotContext.Provider value={value}>
      {children}
    </ChatbotContext.Provider>
  );
};