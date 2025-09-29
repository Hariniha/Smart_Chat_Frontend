import React, { useState, useRef, useEffect } from 'react';
import { Send, Bookmark, BookmarkCheck, User, Bot } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';



const ChatInterface = ({ onSaveNote }) => {
  const [messages, setMessages] = useState([
    {
      id: '1',
      content: "Hi there! How can I help you with your studies today?",
      isAi: true,
      timestamp: new Date(),
      userId: '',
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const { user } = useAuth();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const aiResponses = [
    "Sure, I can help with that. What specific topic are you working on?",
    "That's a great question! Let me break that down for you.",
    "I'd be happy to explain that concept. Here's what you need to know:",
    "Excellent topic choice! This is a fundamental concept in your studies.",
    "Let me provide you with a comprehensive overview of this subject.",
  ];

  const getRandomAIResponse = (userMessage) => {
    if (userMessage.toLowerCase().includes('history')) {
      return "The French Revolution was a period of far-reaching social and political upheaval in France and its colonies beginning in 1789. Key figures include Maximilien Robespierre, Georges Danton, and Napoleon Bonaparte. It fundamentally changed the course of world history.";
    }
    if (userMessage.toLowerCase().includes('science')) {
      return "Science is the systematic study of the natural world through observation and experimentation. It includes fields like biology, chemistry, physics, and earth science, each with its own principles and methods.";
    }
    if (userMessage.toLowerCase().includes('math')) {
      return "Mathematics is the abstract science of number, quantity, and space. It provides tools for understanding patterns, solving problems, and making logical connections across various disciplines.";
    }
    return aiResponses[Math.floor(Math.random() * aiResponses.length)];
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || !user) return;

    const userMessage = {
      id: Date.now().toString(),
      content: inputMessage.trim(),
      isAi: false,
      timestamp: new Date(),
      userId: user.id,
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      const aiMessage = {
        id: (Date.now() + 1).toString(),
        content: getRandomAIResponse(userMessage.content),
        isAi: true,
        timestamp: new Date(),
        userId: user.id,
      };

      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleSaveMessage = (message) => {
    const title = message.content.length > 50 
      ? message.content.substring(0, 50) + '...' 
      : message.content;
    
    onSaveNote(message.content, title);
    
    setMessages(prev => 
      prev.map(msg => 
        msg.id === message.id ? { ...msg, isSaved: true } : msg
      )
    );
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex items-start space-x-3 ${
              message.isAi ? '' : 'justify-end'
            }`}
          >
            {message.isAi && (
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                  <Bot className="h-4 w-4 text-gray-600" />
                </div>
              </div>
            )}
            
            <div className={`flex flex-col ${message.isAi ? 'items-start' : 'items-end'} max-w-xs sm:max-w-md lg:max-w-lg`}>
              <div className="flex items-center space-x-2 mb-1">
                {message.isAi && <span className="text-xs text-gray-500 font-medium">AI Assistant</span>}
                {!message.isAi && <span className="text-xs text-gray-500 font-medium">{user?.email?.split('@')[0] || 'You'}</span>}
              </div>
              
              <div className="group relative">
                <div
                  className={`px-4 py-2 rounded-2xl ${
                    message.isAi
                      ? 'bg-gray-100 text-gray-800'
                      : 'bg-blue-600 text-white'
                  }`}
                >
                  <p className="text-sm leading-relaxed">{message.content}</p>
                </div>
                
                {message.isAi && (
                  <button
                    onClick={() => handleSaveMessage(message)}
                    className={`absolute -top-2 -right-2 p-1.5 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity ${
                      message.isSaved
                        ? 'bg-green-600 text-white'
                        : 'bg-white text-gray-600 hover:text-blue-600'
                    }`}
                    title={message.isSaved ? 'Saved' : 'Save note'}
                  >
                    {message.isSaved ? (
                      <BookmarkCheck className="h-3 w-3" />
                    ) : (
                      <Bookmark className="h-3 w-3" />
                    )}
                  </button>
                )}
              </div>
            </div>

            {!message.isAi && (
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <User className="h-4 w-4 text-white" />
                </div>
              </div>
            )}
          </div>
        ))}

        {isTyping && (
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
              <Bot className="h-4 w-4 text-gray-600" />
            </div>
            <div className="bg-gray-100 rounded-2xl px-4 py-3">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="border-t bg-white p-4">
        <div className="flex space-x-2">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputMessage.trim()}
            className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 disabled:opacity-50 transition-colors"
          >
            <Send className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;