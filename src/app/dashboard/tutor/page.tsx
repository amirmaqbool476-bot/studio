
"use client";

import { useState, useRef, useEffect } from "react";
import { Zap, Send, Loader2, Sparkles, User, Bot, RefreshCcw } from "lucide-react";
import { socraticPhysicsTutor } from "@/ai/flows/socratic-physics-tutor-flow";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";

type Message = {
  role: 'user' | 'assistant';
  content: string;
};

export default function TutorPage() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: "Hello! I'm your Socratic Physics Tutor. Paste a problem statement here, and I'll help guide you to the solution through hints and leading questions." }
  ]);
  const [input, setInput] = useState("");
  const [difficulty, setDifficulty] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Intermediate');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input;
    setInput("");
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setLoading(true);

    try {
      const result = await socraticPhysicsTutor({
        problemStatement: userMessage,
        difficulty: difficulty
      });
      
      setMessages(prev => [...prev, { role: 'assistant', content: result.hints }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: "Sorry, I encountered an error processing your problem. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] max-w-4xl mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-headline font-bold flex items-center gap-2">
            <Zap className="text-primary fill-primary" /> Socratic AI Tutor
          </h1>
          <p className="text-muted-foreground">Solving through reasoning, not just answers.</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Expertise Level</span>
          <Select value={difficulty} onValueChange={(v: any) => setDifficulty(v)}>
            <SelectTrigger className="w-[140px] bg-card border-primary/20">
              <SelectValue placeholder="Difficulty" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Beginner">Beginner</SelectItem>
              <SelectItem value="Intermediate">Intermediate</SelectItem>
              <SelectItem value="Advanced">Advanced</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="icon" onClick={() => setMessages([messages[0]])}>
            <RefreshCcw className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <Card className="flex-1 bg-card/50 backdrop-blur border-border/50 overflow-hidden relative">
        <ScrollArea className="h-full p-6">
          <div className="space-y-6">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-accent/20 text-accent'}`}>
                    {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                  </div>
                  <div className={`p-4 rounded-2xl text-sm leading-relaxed ${msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted border border-border'}`}>
                    {msg.content.split('\n').map((line, idx) => (
                      <p key={idx} className={idx > 0 ? 'mt-2' : ''}>{line}</p>
                    ))}
                  </div>
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="flex gap-3 items-center bg-muted/50 p-4 rounded-2xl border border-border">
                  <Loader2 className="w-4 h-4 animate-spin text-primary" />
                  <span className="text-xs text-muted-foreground font-medium animate-pulse">Consulting Laws of Physics...</span>
                </div>
              </div>
            )}
            <div ref={scrollRef} />
          </div>
        </ScrollArea>
      </Card>

      <div className="bg-card border border-border rounded-xl p-4 shadow-lg">
        <form onSubmit={handleSubmit} className="flex gap-4">
          <Textarea 
            placeholder="Type your physics problem here (e.g. A ball is thrown upwards with...)"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 min-h-[60px] max-h-[200px] resize-none border-transparent focus-visible:ring-0 bg-transparent"
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSubmit(e);
              }
            }}
          />
          <div className="flex flex-col justify-end">
            <Button type="submit" size="icon" disabled={loading || !input.trim()} className="h-12 w-12 rounded-xl">
              {loading ? <Loader2 className="animate-spin" /> : <Send size={18} />}
            </Button>
          </div>
        </form>
        <div className="mt-2 flex items-center gap-2 px-1">
          <Badge variant="outline" className="text-[10px] py-0 border-primary/20 bg-primary/5 text-primary">Hint: Use units in your description</Badge>
          <span className="text-[10px] text-muted-foreground flex items-center gap-1">
            <Sparkles size={10} /> AI is thinking in {difficulty} mode
          </span>
        </div>
      </div>
    </div>
  );
}
