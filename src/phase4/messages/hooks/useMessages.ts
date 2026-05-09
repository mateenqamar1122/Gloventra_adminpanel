import { useState, useCallback } from 'react';
import { Message, Conversation } from '../types';
import { mockConversations, mockMessages, currentUser } from '../data/mockMessages';

export function useMessages() {
  const [conversations, setConversations] = useState<Conversation[]>(mockConversations);
  const [messages, setMessages] = useState<Record<string, Message[]>>(mockMessages);
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [isTyping, setIsTyping] = useState(false);

  const activeConversation = conversations.find((c) => c.id === activeConversationId);
  const activeMessages = activeConversationId ? messages[activeConversationId] || [] : [];

  const sendMessage = useCallback((content: string, attachments?: any[]) => {
    if (!activeConversationId) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      senderId: currentUser.id,
      content,
      timestamp: new Date().toISOString(),
      isRead: true,
      attachments,
    };

    setMessages((prev) => ({
      ...prev,
      [activeConversationId]: [...(prev[activeConversationId] || []), newMessage],
    }));

    // Update conversation's last message
    setConversations((prev) =>
      prev.map((conv) =>
        conv.id === activeConversationId
          ? { ...conv, lastMessage: newMessage }
          : conv
      )
    );

    // Simulate typing and response
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      const responseMessage: Message = {
        id: (Date.now() + 1).toString(),
        senderId: activeConversation?.participant.id || '',
        content: getRandomResponse(),
        timestamp: new Date().toISOString(),
        isRead: false,
      };

      setMessages((prev) => ({
        ...prev,
        [activeConversationId]: [...(prev[activeConversationId] || []), responseMessage],
      }));

      setConversations((prev) =>
        prev.map((conv) =>
          conv.id === activeConversationId
            ? { ...conv, lastMessage: responseMessage, unreadCount: conv.unreadCount + 1 }
            : conv
        )
      );
    }, 2000 + Math.random() * 2000);
  }, [activeConversationId, activeConversation]);

  const markAsRead = useCallback((conversationId: string) => {
    setConversations((prev) =>
      prev.map((conv) =>
        conv.id === conversationId ? { ...conv, unreadCount: 0 } : conv
      )
    );
  }, []);

  const selectConversation = useCallback((conversationId: string) => {
    setActiveConversationId(conversationId);
    markAsRead(conversationId);
  }, [markAsRead]);

  return {
    conversations,
    activeConversation,
    activeMessages,
    activeConversationId,
    isTyping,
    sendMessage,
    selectConversation,
    markAsRead,
    currentUser,
  };
}

const responses = [
  "That's a great point! 👍",
  "I'll get back to you on that.",
  "Sounds good to me!",
  "Let me think about it.",
  "Thanks for sharing!",
  "Interesting perspective!",
  "I agree completely.",
  "That makes sense.",
];

const getRandomResponse = () => responses[Math.floor(Math.random() * responses.length)];
