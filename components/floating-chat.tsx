'use client';

import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import Chatbot from '@/components/chat/chatbot';
import { Particles } from './magicui/particles';

const FloatingChat = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      {/* Floating Chat Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={toggleChat}
          size="lg"
          className={`h-14 w-14 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 ${
            isOpen
              ? 'bg-muted hover:bg-muted/90 text-muted-foreground'
              : 'bg-primary hover:bg-primary/90 text-primary-foreground'
          }`}
        >
          {isOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <MessageCircle className="h-6 w-6" />
          )}
        </Button>
      </div>

      {/* Chat Panel Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm"
          onClick={toggleChat}
        />
      )}

      {/* Chat Panel */}
      <div
        className={`fixed bottom-0 right-0 z-50 h-[80vh] w-full max-w-md transform transition-all duration-300 ease-in-out ${
          isOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
        } md:bottom-6 md:right-6 md:h-[600px] md:rounded-lg md:max-w-sm lg:max-w-md`}
      >
        <Card className="h-full flex flex-col shadow-2xl border-0 md:border m-0 p-0 overflow-hidden gap-0">
          {/* Chat Header */}
          <div className="flex items-center justify-between p-4 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 md:rounded-t-lg">
            <div className="flex items-center space-x-2">
              <MessageCircle className="h-5 w-5 text-primary" />
              <h3 className="font-semibold text-foreground">
                ForceFinder Assistant
              </h3>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleChat}
              className="h-8 w-8 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Chat Content */}
          <div className="flex-1 overflow-hidden">
            <div className="h-full relative">
              <Particles className="absolute inset-0" />
              <Chatbot />
            </div>
          </div>
        </Card>
      </div>
    </>
  );
};

export default FloatingChat;
