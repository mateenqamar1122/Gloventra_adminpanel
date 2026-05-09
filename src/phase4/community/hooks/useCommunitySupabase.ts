import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

export interface PostFromDB {
  id: string;
  author_id: string;
  content: string;
  images: string[] | null;
  video_url: string | null;
  likes_count: number | null;
  comments_count: number | null;
  is_pinned: boolean | null;
  created_at: string;
  updated_at: string;
  author?: {
    full_name: string | null;
    avatar_url: string | null;
  };
  isLiked?: boolean;
}

export interface EventFromDB {
  id: string;
  title: string;
  description: string | null;
  event_date: string;
  event_time: string | null;
  event_type: string | null;
  attendees_count: number | null;
  max_attendees: number | null;
  is_active: boolean | null;
  organizer_id: string;
}

export function useCommunitySupabase() {
  const [posts, setPosts] = useState<PostFromDB[]>([]);
  const [events, setEvents] = useState<EventFromDB[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);

  useEffect(() => {
    fetchData();
    getCurrentUser();
  }, []);

  const getCurrentUser = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    setCurrentUserId(user?.id || null);
  };

  const fetchData = async () => {
    try {
      setLoading(true);
      await Promise.all([fetchPosts(), fetchEvents()]);
    } finally {
      setLoading(false);
    }
  };

  const fetchPosts = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      const { data: postsData, error } = await supabase
        .from('community_posts')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      // Check which posts user has liked
      let likedPostIds: string[] = [];
      if (user) {
        const { data: likes } = await supabase
          .from('post_likes')
          .select('post_id')
          .eq('user_id', user.id);
        likedPostIds = likes?.map(l => l.post_id) || [];
      }

      const postsWithLikes = (postsData || []).map(post => ({
        ...post,
        isLiked: likedPostIds.includes(post.id),
      }));

      setPosts(postsWithLikes as PostFromDB[]);
    } catch (error: any) {
      console.error('Failed to load posts:', error);
    }
  };

  const fetchEvents = async () => {
    try {
      const { data, error } = await supabase
        .from('community_events')
        .select('*')
        .eq('is_active', true)
        .order('event_date', { ascending: true })
        .limit(5);

      if (error) throw error;
      setEvents((data as EventFromDB[]) || []);
    } catch (error: any) {
      console.error('Failed to load events:', error);
    }
  };

  const createPost = async (content: string, images: string[] = []) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        toast.error('Please log in to create a post');
        return null;
      }

      const { data, error } = await supabase
        .from('community_posts')
        .insert({
          author_id: user.id,
          content,
          images,
        })
        .select()
        .single();

      if (error) throw error;
      toast.success('Post created!');
      fetchPosts();
      return data;
    } catch (error: any) {
      toast.error('Failed to create post');
      console.error(error);
      return null;
    }
  };

  const toggleLike = useCallback(async (postId: string) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        toast.error('Please log in to like posts');
        return;
      }

      const post = posts.find(p => p.id === postId);
      if (!post) return;

      if (post.isLiked) {
        // Unlike
        await supabase
          .from('post_likes')
          .delete()
          .eq('post_id', postId)
          .eq('user_id', user.id);

        await supabase
          .from('community_posts')
          .update({ likes_count: (post.likes_count || 1) - 1 })
          .eq('id', postId);
      } else {
        // Like
        await supabase
          .from('post_likes')
          .insert({ post_id: postId, user_id: user.id });

        await supabase
          .from('community_posts')
          .update({ likes_count: (post.likes_count || 0) + 1 })
          .eq('id', postId);
      }

      // Update local state
      setPosts(prev => prev.map(p => 
        p.id === postId 
          ? { 
              ...p, 
              isLiked: !p.isLiked, 
              likes_count: p.isLiked ? (p.likes_count || 1) - 1 : (p.likes_count || 0) + 1 
            }
          : p
      ));
    } catch (error: any) {
      console.error('Failed to toggle like:', error);
    }
  }, [posts]);

  const addComment = useCallback(async (postId: string, content: string) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        toast.error('Please log in to comment');
        return null;
      }

      const { data, error } = await supabase
        .from('post_comments')
        .insert({
          post_id: postId,
          author_id: user.id,
          content,
        })
        .select()
        .single();

      if (error) throw error;

      // Update comment count
      const post = posts.find(p => p.id === postId);
      if (post) {
        await supabase
          .from('community_posts')
          .update({ comments_count: (post.comments_count || 0) + 1 })
          .eq('id', postId);

        setPosts(prev => prev.map(p => 
          p.id === postId 
            ? { ...p, comments_count: (p.comments_count || 0) + 1 }
            : p
        ));
      }

      toast.success('Comment added!');
      return data;
    } catch (error: any) {
      toast.error('Failed to add comment');
      console.error(error);
      return null;
    }
  }, [posts]);

  const deletePost = async (postId: string) => {
    try {
      const { error } = await supabase
        .from('community_posts')
        .delete()
        .eq('id', postId);

      if (error) throw error;
      toast.success('Post deleted');
      setPosts(prev => prev.filter(p => p.id !== postId));
    } catch (error: any) {
      toast.error('Failed to delete post');
      console.error(error);
    }
  };

  const rules = [
    "Be respectful and professional",
    "No spam or self-promotion",
    "Stay on topic",
    "Help others when you can",
    "Report inappropriate content"
  ];

  return {
    posts,
    events,
    rules,
    loading,
    currentUserId,
    createPost,
    toggleLike,
    addComment,
    deletePost,
    refetch: fetchData,
  };
}
