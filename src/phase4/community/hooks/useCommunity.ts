import { useState, useCallback } from 'react';
import { Post, Comment } from '../types';
import { mockPosts, mockEvents, mockRules } from '../data/mockCommunity';

export function useCommunity() {
  const [posts, setPosts] = useState<Post[]>(mockPosts);
  const [events] = useState(mockEvents);
  const [rules] = useState(mockRules);

  const createPost = useCallback((content: string, images: string[]) => {
    const newPost: Post = {
      id: Date.now().toString(),
      author: {
        id: 'current-user',
        name: 'You',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100',
      },
      content,
      images,
      likes: 0,
      comments: [],
      isLiked: false,
      createdAt: new Date().toISOString(),
    };
    setPosts((prev) => [newPost, ...prev]);
    return newPost;
  }, []);

  const toggleLike = useCallback((postId: string) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              isLiked: !post.isLiked,
              likes: post.isLiked ? post.likes - 1 : post.likes + 1,
            }
          : post
      )
    );
  }, []);

  const addComment = useCallback((postId: string, content: string) => {
    const newComment: Comment = {
      id: Date.now().toString(),
      author: {
        id: 'current-user',
        name: 'You',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100',
      },
      content,
      createdAt: new Date().toISOString(),
      likes: 0,
    };
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? { ...post, comments: [...post.comments, newComment] }
          : post
      )
    );
  }, []);

  return {
    posts,
    events,
    rules,
    createPost,
    toggleLike,
    addComment,
  };
}
