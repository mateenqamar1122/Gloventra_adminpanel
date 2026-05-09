import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

export interface ConversationFromDB {
  id: string;
  participant_one: string;
  participant_two: string;
  last_message_at: string | null;
  created_at: string;
  otherUser?: {
    id: string;
    full_name: string | null;
    avatar_url: string | null;
  };
  lastMessage?: MessageFromDB | null;
  unreadCount?: number;
}

export interface MessageFromDB {
  id: string;
  conversation_id: string;
  sender_id: string;
  content: string;
  attachments: any;
  is_read: boolean | null;
  created_at: string;
}

export function useMessagesSupabase() {
  const [conversations, setConversations] = useState<ConversationFromDB[]>([]);
  const [messages, setMessages] = useState<MessageFromDB[]>([]);
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);

  useEffect(() => {
    initializeMessages();
  }, []);

  useEffect(() => {
    if (activeConversationId) {
      fetchMessages(activeConversationId);
      subscribeToMessages(activeConversationId);
    }
  }, [activeConversationId]);

  const initializeMessages = async () => {
    try {
      setLoading(true);
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      
      setCurrentUserId(user.id);
      await fetchConversations(user.id);
    } catch (error) {
      console.error('Failed to initialize messages:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchConversations = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('conversations')
        .select('*')
        .or(`participant_one.eq.${userId},participant_two.eq.${userId}`)
        .order('last_message_at', { ascending: false });

      if (error) throw error;

      // Get other user info and last message for each conversation
      const conversationsWithDetails = await Promise.all(
        (data || []).map(async (conv) => {
          const otherUserId = conv.participant_one === userId 
            ? conv.participant_two 
            : conv.participant_one;

          // Get other user profile
          const { data: profileData } = await supabase
            .from('profiles')
            .select('user_id, full_name, avatar_url')
            .eq('user_id', otherUserId)
            .single();

          // Get last message
          const { data: lastMsgData } = await supabase
            .from('messages')
            .select('*')
            .eq('conversation_id', conv.id)
            .order('created_at', { ascending: false })
            .limit(1)
            .single();

          // Get unread count
          const { count } = await supabase
            .from('messages')
            .select('*', { count: 'exact', head: true })
            .eq('conversation_id', conv.id)
            .eq('is_read', false)
            .neq('sender_id', userId);

          return {
            ...conv,
            otherUser: profileData ? {
              id: profileData.user_id,
              full_name: profileData.full_name,
              avatar_url: profileData.avatar_url,
            } : undefined,
            lastMessage: lastMsgData as MessageFromDB | null,
            unreadCount: count || 0,
          };
        })
      );

      setConversations(conversationsWithDetails);
    } catch (error: any) {
      console.error('Failed to fetch conversations:', error);
    }
  };

  const fetchMessages = async (conversationId: string) => {
    try {
      const { data, error } = await supabase
        .from('messages')
        .select('*')
        .eq('conversation_id', conversationId)
        .order('created_at', { ascending: true });

      if (error) throw error;
      setMessages((data as MessageFromDB[]) || []);

      // Mark messages as read
      if (currentUserId) {
        await supabase
          .from('messages')
          .update({ is_read: true })
          .eq('conversation_id', conversationId)
          .neq('sender_id', currentUserId);
      }
    } catch (error: any) {
      console.error('Failed to fetch messages:', error);
    }
  };

  const subscribeToMessages = (conversationId: string) => {
    const channel = supabase
      .channel(`messages:${conversationId}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'messages',
          filter: `conversation_id=eq.${conversationId}`,
        },
        (payload) => {
          setMessages((prev) => [...prev, payload.new as MessageFromDB]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  };

  const sendMessage = async (content: string, attachments?: any[]) => {
    try {
      if (!activeConversationId || !currentUserId) return null;

      const { data, error } = await supabase
        .from('messages')
        .insert({
          conversation_id: activeConversationId,
          sender_id: currentUserId,
          content,
          attachments: attachments || [],
        })
        .select()
        .single();

      if (error) throw error;

      // Update conversation's last_message_at
      await supabase
        .from('conversations')
        .update({ last_message_at: new Date().toISOString() })
        .eq('id', activeConversationId);

      return data;
    } catch (error: any) {
      toast.error('Failed to send message');
      console.error(error);
      return null;
    }
  };

  const createConversation = async (otherUserId: string) => {
    try {
      if (!currentUserId) {
        toast.error('Please log in to start a conversation');
        return null;
      }

      // Check if conversation already exists
      const { data: existing } = await supabase
        .from('conversations')
        .select('*')
        .or(`and(participant_one.eq.${currentUserId},participant_two.eq.${otherUserId}),and(participant_one.eq.${otherUserId},participant_two.eq.${currentUserId})`)
        .single();

      if (existing) {
        setActiveConversationId(existing.id);
        return existing;
      }

      const { data, error } = await supabase
        .from('conversations')
        .insert({
          participant_one: currentUserId,
          participant_two: otherUserId,
        })
        .select()
        .single();

      if (error) throw error;
      await fetchConversations(currentUserId);
      setActiveConversationId(data.id);
      return data;
    } catch (error: any) {
      toast.error('Failed to create conversation');
      console.error(error);
      return null;
    }
  };

  const selectConversation = useCallback((conversationId: string) => {
    setActiveConversationId(conversationId);
  }, []);

  const activeConversation = conversations.find(c => c.id === activeConversationId);

  return {
    conversations,
    messages,
    activeConversation,
    activeConversationId,
    loading,
    currentUserId,
    sendMessage,
    selectConversation,
    createConversation,
    refetch: () => currentUserId && fetchConversations(currentUserId),
  };
}
