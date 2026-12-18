"use client";

import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Loader2, Bot, User } from "lucide-react";
import { apiPost, getApiErrorMessage } from "@/lib/api";
import { Button } from "@/components/ui/button";

type Message = { role: "user" | "bot"; content: string };

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "bot", content: "Hi! I'm the Blood Donation Assistant. Ask me about donor eligibility, preparation, the donation process, or aftercare." },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    const text = input.trim();
    if (!text || loading) return;
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: text }]);
    setLoading(true);
    try {
      const res = await apiPost<{ reply: string }>("/chatbot", { message: text });
      setMessages((prev) => [...prev, { role: "bot", content: res.reply }]);
    } catch (err) {
      setMessages((prev) => [...prev, { role: "bot", content: getApiErrorMessage(err) }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button onClick={() => setOpen(!open)} className="fixed bottom-6 right-6 z-50 flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-105" aria-label="Toggle chatbot">
        {open ? <X className="size-6" /> : <MessageCircle className="size-6" />}
      </button>

      {open && (
        <div className="fixed bottom-24 right-4 left-4 z-50 flex h-[480px] max-w-[360px] flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-2xl sm:left-auto sm:right-6">
          <div className="flex items-center gap-2 border-b border-border bg-primary/5 px-4 py-3">
            <Bot className="size-5 text-primary" />
            <span className="font-semibold">Blood Donation Assistant</span>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((m, i) => (
              <div key={i} className={`flex gap-2 ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                {m.role === "bot" && <div className="mt-1 flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10"><Bot className="size-4 text-primary" /></div>}
                <div className={`max-w-[80%] rounded-xl px-3 py-2 text-sm ${m.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
                  <p className="whitespace-pre-wrap">{m.content}</p>
                </div>
                {m.role === "user" && <div className="mt-1 flex size-7 shrink-0 items-center justify-center rounded-full bg-muted"><User className="size-4" /></div>}
              </div>
            ))}
            {loading && (
              <div className="flex gap-2">
                <div className="mt-1 flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10"><Bot className="size-4 text-primary" /></div>
                <div className="rounded-xl bg-muted px-3 py-2"><Loader2 className="size-4 animate-spin" /></div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="flex items-center gap-2 border-t border-border p-3">
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about blood donation..." className="flex-1 rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-primary" disabled={loading} maxLength={2000} />
            <Button type="submit" size="icon" disabled={loading || !input.trim()}><Send className="size-4" /></Button>
          </form>
        </div>
      )}
    </>
  );
}
