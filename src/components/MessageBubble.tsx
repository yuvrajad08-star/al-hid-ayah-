import React from 'react';
import Markdown from 'react-markdown';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface MessageBubbleProps {
  role: 'user' | 'model';
  content: string;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ role, content }) => {
  const isModel = role === 'model';

  return (
    <div
      className={cn(
        "flex w-full mb-6 animate-in fade-in slide-in-from-bottom-2 duration-500",
        isModel ? "justify-start" : "justify-end"
      )}
    >
      <div
        className={cn(
          "max-w-[85%] md:max-w-[70%] p-4 rounded-2xl shadow-sm",
          isModel 
            ? "bg-white border-l-4 border-islamic-gold text-islamic-blue" 
            : "bg-islamic-green text-white rounded-br-none"
        )}
      >
        <div className="markdown-body">
          <Markdown>{content}</Markdown>
        </div>
        {isModel && (
          <div className="mt-2 text-[10px] uppercase tracking-widest text-islamic-gold font-medium opacity-70">
            Amanah AI • Divine Guidance
          </div>
        )}
      </div>
    </div>
  );
};
