import React from 'react';
import { useChatbot } from '../../pages/context/ChatbotContext';
import ChatbotButton from './ChatbotButton';
import ChatbotWindow from './ChatbotWindow';

const Chatbot = () => {
  const { isChatbotOpen, toggleChatbot } = useChatbot();

  return (
    <>
      <ChatbotButton 
        onClick={toggleChatbot} 
        isOpen={isChatbotOpen} 
      />
      <ChatbotWindow />
    </>
  );
};

export default Chatbot;