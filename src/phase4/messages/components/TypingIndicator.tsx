import React from 'react';

export const TypingIndicator: React.FC = () => {
  return (
    <div className="bg-muted rounded-2xl rounded-bl-sm px-4 py-3 inline-flex items-center gap-1">
      <span
        className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce"
        style={{ animationDelay: '0ms' }}
      />
      <span
        className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce"
        style={{ animationDelay: '150ms' }}
      />
      <span
        className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce"
        style={{ animationDelay: '300ms' }}
      />
    </div>
  );
};
