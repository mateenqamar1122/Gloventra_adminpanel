import React, { useRef, useEffect } from 'react';
import { Message, ChatUser, Conversation } from '../types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Phone, Video, MoreVertical, Info } from 'lucide-react';
import { cn } from '@/lib/utils';
import { MessageInput } from './MessageInput';
import { TypingIndicator } from './TypingIndicator';

interface ChatWindowProps {
  conversation: Conversation;
  messages: Message[];
  currentUserId: string;
  isTyping: boolean;
  onSendMessage: (content: string, attachments?: any[]) => void;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({
  conversation,
  messages,
  currentUserId,
  isTyping,
  onSendMessage,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
    });
  };

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) return 'Today';
    if (date.toDateString() === yesterday.toDateString()) return 'Yesterday';
    return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  };

  const groupMessagesByDate = (msgs: Message[]) => {
    const groups: { date: string; messages: Message[] }[] = [];
    let currentDate = '';

    msgs.forEach((msg) => {
      const msgDate = formatDate(msg.timestamp);
      if (msgDate !== currentDate) {
        currentDate = msgDate;
        groups.push({ date: currentDate, messages: [msg] });
      } else {
        groups[groups.length - 1].messages.push(msg);
      }
    });

    return groups;
  };

  const messageGroups = groupMessagesByDate(messages);

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Avatar className="w-10 h-10">
              <AvatarImage src={conversation.participant.avatar} />
              <AvatarFallback>{conversation.participant.name[0]}</AvatarFallback>
            </Avatar>
            {conversation.participant.isOnline && (
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-background" />
            )}
          </div>
          <div>
            <h3 className="font-medium">{conversation.participant.name}</h3>
            <p className="text-xs text-muted-foreground">
              {conversation.participant.isOnline
                ? 'Online'
                : `Last seen ${conversation.participant.lastSeen}`}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon">
            <Phone className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon">
            <Video className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon">
            <Info className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Messages */}
      <ScrollArea ref={scrollRef} className="flex-1 p-4">
        <div className="space-y-6">
          {messageGroups.map((group) => (
            <div key={group.date} className="space-y-4">
              {/* Date Separator */}
              <div className="flex items-center gap-4">
                <div className="flex-1 h-px bg-border" />
                <span className="text-xs text-muted-foreground font-medium">{group.date}</span>
                <div className="flex-1 h-px bg-border" />
              </div>

              {/* Messages */}
              {group.messages.map((message, index) => {
                const isOwn = message.senderId === currentUserId;
                const showAvatar =
                  !isOwn &&
                  (index === group.messages.length - 1 ||
                    group.messages[index + 1]?.senderId !== message.senderId);

                return (
                  <div
                    key={message.id}
                    className={cn('flex gap-2', isOwn && 'flex-row-reverse')}
                  >
                    {!isOwn && (
                      <div className="w-8">
                        {showAvatar && (
                          <Avatar className="w-8 h-8">
                            <AvatarImage src={conversation.participant.avatar} />
                            <AvatarFallback>{conversation.participant.name[0]}</AvatarFallback>
                          </Avatar>
                        )}
                      </div>
                    )}
                    <div
                      className={cn(
                        'max-w-[70%] group',
                        isOwn && 'items-end'
                      )}
                    >
                      <div
                        className={cn(
                          'rounded-2xl px-4 py-2',
                          isOwn
                            ? 'bg-primary text-primary-foreground rounded-br-sm'
                            : 'bg-muted rounded-bl-sm'
                        )}
                      >
                        <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                      </div>
                      <span
                        className={cn(
                          'text-xs text-muted-foreground mt-1 opacity-0 group-hover:opacity-100 transition-opacity',
                          isOwn ? 'text-right block' : 'text-left block'
                        )}
                      >
                        {formatTime(message.timestamp)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex gap-2">
              <Avatar className="w-8 h-8">
                <AvatarImage src={conversation.participant.avatar} />
                <AvatarFallback>{conversation.participant.name[0]}</AvatarFallback>
              </Avatar>
              <TypingIndicator />
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Input */}
      <MessageInput onSend={onSendMessage} />
    </div>
  );
};
