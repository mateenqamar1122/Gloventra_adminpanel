import React from 'react';
import { useCommunitySupabase } from '../hooks/useCommunitySupabase';
import { PostCreator } from '../components/PostCreator';
import { CommunitySidebar } from '../components/CommunitySidebar';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Flame, Clock, Users, Heart, MessageCircle, Loader2 } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

const CommunityFeed: React.FC = () => {
  const { posts, events, rules, loading, createPost, toggleLike, addComment } = useCommunitySupabase();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-b from-primary/5 to-background border-b">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-3xl">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Community</h1>
            <p className="text-muted-foreground">
              Connect, learn, and grow with fellow professionals
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex gap-8">
          {/* Feed */}
          <main className="flex-1 min-w-0 max-w-2xl space-y-6">
            {/* Post Creator */}
            <PostCreator onPost={createPost} />

            {/* Feed Tabs */}
            <Tabs defaultValue="latest" className="space-y-4">
              <TabsList>
                <TabsTrigger value="trending" className="gap-2">
                  <Flame className="w-4 h-4" />
                  Trending
                </TabsTrigger>
                <TabsTrigger value="latest" className="gap-2">
                  <Clock className="w-4 h-4" />
                  Latest
                </TabsTrigger>
              </TabsList>

              {loading ? (
                <div className="flex items-center justify-center py-16">
                  <Loader2 className="w-8 h-8 animate-spin text-primary" />
                </div>
              ) : (
                <>
                  <TabsContent value="trending" className="space-y-4">
                    {[...posts]
                      .sort((a, b) => (b.likes_count || 0) - (a.likes_count || 0))
                      .map((post) => (
                        <Card key={post.id}>
                          <CardContent className="p-4">
                            <div className="flex items-start gap-3">
                              <Avatar>
                                <AvatarImage src={post.author?.avatar_url || ''} />
                                <AvatarFallback>U</AvatarFallback>
                              </Avatar>
                              <div className="flex-1">
                                <div className="flex items-center gap-2">
                                  <span className="font-medium">{post.author?.full_name || 'User'}</span>
                                  <span className="text-sm text-muted-foreground">
                                    {formatDistanceToNow(new Date(post.created_at), { addSuffix: true })}
                                  </span>
                                </div>
                                <p className="mt-2">{post.content}</p>
                                {post.images && post.images.length > 0 && (
                                  <div className="mt-3 grid gap-2">
                                    {post.images.map((img, i) => (
                                      <img key={i} src={img} alt="" className="rounded-lg max-h-64 object-cover" />
                                    ))}
                                  </div>
                                )}
                                <div className="flex items-center gap-4 mt-3">
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => toggleLike(post.id)}
                                    className={post.isLiked ? 'text-red-500' : ''}
                                  >
                                    <Heart className={`w-4 h-4 mr-1 ${post.isLiked ? 'fill-red-500' : ''}`} />
                                    {post.likes_count || 0}
                                  </Button>
                                  <Button variant="ghost" size="sm">
                                    <MessageCircle className="w-4 h-4 mr-1" />
                                    {post.comments_count || 0}
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                  </TabsContent>

                  <TabsContent value="latest" className="space-y-4">
                    {[...posts]
                      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
                      .map((post) => (
                        <Card key={post.id}>
                          <CardContent className="p-4">
                            <div className="flex items-start gap-3">
                              <Avatar>
                                <AvatarImage src={post.author?.avatar_url || ''} />
                                <AvatarFallback>U</AvatarFallback>
                              </Avatar>
                              <div className="flex-1">
                                <div className="flex items-center gap-2">
                                  <span className="font-medium">{post.author?.full_name || 'User'}</span>
                                  <span className="text-sm text-muted-foreground">
                                    {formatDistanceToNow(new Date(post.created_at), { addSuffix: true })}
                                  </span>
                                </div>
                                <p className="mt-2">{post.content}</p>
                                {post.images && post.images.length > 0 && (
                                  <div className="mt-3 grid gap-2">
                                    {post.images.map((img, i) => (
                                      <img key={i} src={img} alt="" className="rounded-lg max-h-64 object-cover" />
                                    ))}
                                  </div>
                                )}
                                <div className="flex items-center gap-4 mt-3">
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => toggleLike(post.id)}
                                    className={post.isLiked ? 'text-red-500' : ''}
                                  >
                                    <Heart className={`w-4 h-4 mr-1 ${post.isLiked ? 'fill-red-500' : ''}`} />
                                    {post.likes_count || 0}
                                  </Button>
                                  <Button variant="ghost" size="sm">
                                    <MessageCircle className="w-4 h-4 mr-1" />
                                    {post.comments_count || 0}
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                  </TabsContent>
                </>
              )}
            </Tabs>
          </main>

          {/* Sidebar */}
          <aside className="hidden lg:block w-80 flex-shrink-0">
            <div className="sticky top-4 space-y-4">
              <Card>
                <CardContent className="p-4">
                  <h3 className="font-semibold mb-3">Upcoming Events</h3>
                  {events.length > 0 ? (
                    <div className="space-y-2">
                      {events.map((event) => (
                        <div key={event.id} className="p-2 rounded-lg bg-muted/50">
                          <p className="font-medium text-sm">{event.title}</p>
                          <p className="text-xs text-muted-foreground">{event.event_date}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">No upcoming events</p>
                  )}
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <h3 className="font-semibold mb-3">Community Rules</h3>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    {rules.map((rule, i) => (
                      <li key={i}>• {rule}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default CommunityFeed;
