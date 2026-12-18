"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { MessageCircle, X, Send, Bot, User, Sparkles } from "lucide-react";
import { apiPost, getApiErrorMessage } from "@/lib/api";
import { Button } from "@/components/ui/button";

type Message = {
  role: "user" | "bot";
  content: string;
  displayedContent?: string;
  isTyping?: boolean;
};

function TypingDots() {
  return (
    <div className="flex items-center gap-1 px-1 py-1">
      <span className="size-1.5 animate-bounce rounded-full bg-primary/60 [animation-delay:0ms]" />
      <span className="size-1.5 animate-bounce rounded-full bg-primary/60 [animation-delay:150ms]" />
      <span className="size-1.5 animate-bounce rounded-full bg-primary/60 [animation-delay:300ms]" />
    </div>
  );
}

function formatBotText(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "bot",
      content:
        "Hi! I'm the Blood Donation Assistant. Ask me about donor eligibility, preparation, the donation process, or aftercare. 🩸",
      displayedContent:
        "Hi! I'm the Blood Donation Assistant. Ask me about donor eligibility, preparation, the donation process, or aftercare. 🩸",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const typingInterval = useRef<ReturnType<typeof setInterval> | null>(null);

  const scrollToBottom = useCallback(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  useEffect(() => {
    return () => {
      if (typingInterval.current) clearInterval(typingInterval.current);
    };
  }, []);

  const animateTyping = useCallback(
    (fullText: string) => {
      let charIndex = 0;
      const charsPerTick = 2;

      if (typingInterval.current) clearInterval(typingInterval.current);

      typingInterval.current = setInterval(() => {
        charIndex += charsPerTick;
        if (charIndex >= fullText.length) {
          charIndex = fullText.length;
          if (typingInterval.current) clearInterval(typingInterval.current);
          typingInterval.current = null;
          setMessages((prev) =>
            prev.map((m, i) =>
              i === prev.length - 1
                ? { ...m, displayedContent: fullText, isTyping: false }
                : m,
            ),
          );
        } else {
          setMessages((prev) =>
            prev.map((m, i) =>
              i === prev.length - 1
                ? { ...m, displayedContent: fullText.slice(0, charIndex) }
                : m,
            ),
          );
        }
        scrollToBottom();
      }, 15);
    },
    [scrollToBottom],
  );

  const handleSend = async () => {
    const text = input.trim();
    if (!text || loading) return;
    setInput("");
    setMessages((prev) => [
      ...prev,
      { role: "user", content: text, displayedContent: text },
    ]);
    setLoading(true);
    try {
      const res = await apiPost<{ reply: string }>("/chatbot", {
        message: text,
      });
      const reply = res.reply;
      setMessages((prev) => [
        ...prev,
        { role: "bot", content: reply, displayedContent: "", isTyping: true },
      ]);
      setLoading(false);
      animateTyping(reply);
    } catch (err) {
      const errMsg = getApiErrorMessage(err);
      setMessages((prev) => [
        ...prev,
        { role: "bot", content: errMsg, displayedContent: errMsg },
      ]);
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating toggle button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 flex size-14 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/80 text-primary-foreground shadow-xl shadow-primary/25 transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-primary/30 active:scale-95"
        aria-label="Toggle chatbot"
      >
        <span
          className={`absolute transition-all duration-300 ${open ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"}`}
        >
          <MessageCircle className="size-6" />
        </span>
        <span
          className={`absolute transition-all duration-300 ${open ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"}`}
        >
          <X className="size-6" />
        </span>
      </button>

      {/* Chat window */}
      <div
        className={`fixed bottom-24 right-4 left-4 z-50 flex max-w-[400px] flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-2xl transition-all duration-300 sm:left-auto sm:right-6 ${open ? "pointer-events-auto h-[520px] scale-100 opacity-100" : "pointer-events-none h-0 scale-95 opacity-0"}`}
      >
        {/* Header */}
        <div className="relative flex items-center gap-3 overflow-hidden bg-gradient-to-r from-primary to-primary/80 px-4 py-4">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.1),transparent_70%)]" />
          <div className="relative flex size-10 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
            <Sparkles className="size-5 text-white" />
          </div>
          <div className="relative">
            <h3 className="font-semibold text-white">Blood Donation AI</h3>
            <p className="text-xs text-white/70">
              Ask me anything about blood donation
            </p>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="space-y-4">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex gap-2.5 ${m.role === "user" ? "justify-end" : "justify-start"}`}
                style={{ animation: "fadeSlideIn 0.3s ease-out" }}
              >
                {m.role === "bot" && (
                  <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary/15 to-primary/5">
                    <Bot className="size-4 text-primary" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] text-sm leading-relaxed ${
                    m.role === "user"
                      ? "rounded-2xl rounded-br-md bg-primary px-4 py-2.5 text-primary-foreground"
                      : "rounded-2xl rounded-bl-md bg-muted/70 px-4 py-2.5"
                  }`}
                >
                  <p className="whitespace-pre-wrap">
                    {m.role === "bot"
                      ? formatBotText(m.displayedContent ?? m.content)
                      : m.content}
                    {m.isTyping && (
                      <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-primary" />
                    )}
                  </p>
                </div>
                {m.role === "user" && (
                  <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted">
                    <User className="size-4 text-muted-foreground" />
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="flex gap-2.5">
                <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary/15 to-primary/5">
                  <Bot className="size-4 text-primary" />
                </div>
                <div className="rounded-2xl rounded-bl-md bg-muted/70 px-4 py-3">
                  <TypingDots />
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>
        </div>

        {/* Input */}
        <div className="border-t border-border bg-muted/30 p-3">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question..."
              className="flex-1 rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none transition-shadow focus:ring-2 focus:ring-primary/20 focus:border-primary"
              disabled={loading}
              maxLength={2000}
            />
            <Button
              type="submit"
              size="icon"
              disabled={loading || !input.trim()}
              className="size-10 shrink-0 rounded-xl"
            >
              <Send className="size-4" />
            </Button>
          </form>
          <p className="mt-2 text-center text-[10px] text-muted-foreground/60">
            Always consult a healthcare professional for medical advice
          </p>
        </div>
      </div>

    </>
  );
}
