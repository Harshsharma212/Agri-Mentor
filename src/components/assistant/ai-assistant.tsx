'use client';
import { useState, useRef, useEffect } from 'react';
import { Bot, Send, X, LoaderCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { getAssistantResponse } from '@/ai/flows/assistant-flow';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

type Message = {
  role: 'user' | 'model';
  content: string;
};

export function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
        setMessages([
            { role: 'model', content: "Hello! I'm the AgriMentor assistant. How can I help you today?" }
        ]);
    }
  }, [isOpen, messages.length]);

  useEffect(() => {
    if (scrollAreaRef.current) {
        scrollAreaRef.current.scrollTo({
            top: scrollAreaRef.current.scrollHeight,
            behavior: 'smooth'
        });
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMessage: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
        const history = messages.slice(-10); // keep history short
        const response = await getAssistantResponse({ query: input, history });
        const assistantMessage: Message = { role: 'model', content: response };
        setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
        console.error("Error fetching assistant response:", error);
        const errorMessage: Message = { role: 'model', content: "Sorry, I'm having trouble connecting. Please try again later." };
        setMessages(prev => [...prev, errorMessage]);
    } finally {
        setLoading(false);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        handleSend();
    }
  }

  return (
    <>
      <div className={cn("fixed bottom-6 right-6 z-50 transition-transform duration-300 ease-in-out", isOpen ? "scale-0" : "scale-100")}>
        <Button size="lg" className="rounded-full h-16 w-16 shadow-lg" onClick={() => setIsOpen(true)}>
          <Bot className="h-8 w-8" />
          <span className="sr-only">Open AI Assistant</span>
        </Button>
      </div>

      <Card className={cn(
        "fixed bottom-6 right-6 z-50 w-[calc(100%-3rem)] max-w-md shadow-2xl transition-all duration-300 ease-in-out",
        isOpen ? 'transform-none opacity-100' : 'transform translate-y-4 opacity-0 pointer-events-none'
      )}>
        <CardHeader className="flex flex-row items-center justify-between">
          <div className="flex items-center gap-3">
             <Avatar>
                <AvatarFallback>AI</AvatarFallback>
             </Avatar>
             <div>
                <CardTitle className="font-headline text-xl">AI Assistant</CardTitle>
                <CardDescription>Ask me anything about AgriMentor</CardDescription>
             </div>
          </div>
          <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
            <X className="h-5 w-5" />
            <span className="sr-only">Close chat</span>
          </Button>
        </CardHeader>
        <CardContent>
           <ScrollArea className="h-[40vh] pr-4" ref={scrollAreaRef}>
                <div className="space-y-4">
                    {messages.map((message, index) => (
                        <div key={index} className={cn("flex items-start gap-3", message.role === 'user' ? 'justify-end' : '')}>
                            {message.role === 'model' && (
                                <Avatar className="w-8 h-8 border">
                                    <AvatarFallback>AI</AvatarFallback>
                                </Avatar>
                            )}
                            <div className={cn("rounded-lg px-4 py-2 max-w-[80%] text-sm", message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted')}>
                                {message.content}
                            </div>
                        </div>
                    ))}
                     {loading && (
                        <div className="flex items-start gap-3">
                             <Avatar className="w-8 h-8 border">
                                <AvatarFallback>AI</AvatarFallback>
                            </Avatar>
                            <div className="rounded-lg px-4 py-2 bg-muted flex items-center">
                                <LoaderCircle className="h-5 w-5 animate-spin"/>
                            </div>
                        </div>
                    )}
                </div>
           </ScrollArea>
        </CardContent>
        <CardFooter>
          <div className="relative w-full">
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your message..."
              className="pr-16"
              disabled={loading}
            />
            <Button size="icon" className="absolute right-2 top-1/2 -translate-y-1/2" onClick={handleSend} disabled={loading || !input.trim()}>
              <Send className="h-5 w-5" />
              <span className="sr-only">Send message</span>
            </Button>
          </div>
        </CardFooter>
      </Card>
    </>
  );
}
