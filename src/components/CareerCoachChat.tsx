/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState, useRef, useEffect } from "react";
import { Message, FileData } from "../types";
import { Send, User, MessageSquareCode, CircleHelp, RefreshCw } from "lucide-react";

interface CareerCoachChatProps {
  resumeText: string;
  resumeFile: FileData | null;
  jobDescription: string;
}

export const CareerCoachChat: React.FC<CareerCoachChatProps> = ({
  resumeText,
  resumeFile,
  jobDescription,
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "model",
      text: "Hello! I am your AI Career Coach. 🌟\n\nI have indexed your resume and the target job description. You can ask me to help rewrite specific sections of your CV, roleplay a mock interview, suggest keywords to insert, or advise on career strategy. What shall we tackle first?",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [inputVal, setInputVal] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Suggested micro-prompts for easy testing
  const SUGGESTIONS = [
    "What are the top 3 formatting issues here?",
    "Roleplay a mock interview for this job",
    "How can I weave missing skills into my work history?",
    "Draft an eye-catching Profile Summary"
  ];

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: Message = {
      role: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal("");
    setIsTyping(true);

    try {
      const res = await fetch("/api/chat-coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({ role: m.role, text: m.text })),
          resumeText,
          resumeFile,
          jobDescription,
        }),
      });

      if (!res.ok) {
        throw new Error("Chat response failed");
      }

      const data = await res.json();
      
      const coachMsg: Message = {
        role: "model",
        text: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, coachMsg]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          text: "I am having a slight network interruption aligning my parameters. Please make sure the backend Express build completes successfully and try again shortly!",
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend(inputVal);
    }
  };

  const formatMessageText = (text: string) => {
    // Basic formatting replacement to turn bold text (**something**) and newlines into neat structures
    return text.split("\n").map((line, lineIdx) => {
      // Inline bold scanning
      const parts = line.split(/(\*\*.*?\*\*)/g);
      return (
        <span key={lineIdx} className="block mt-1 first:mt-0 min-h-[0.5rem]">
          {parts.map((part, partIdx) => {
            if (part.startsWith("**") && part.endsWith("**")) {
              return <strong key={partIdx} className="font-extrabold text-white">{part.slice(2, -2)}</strong>;
            }
            return part;
          })}
        </span>
      );
    });
  };

  return (
    <div className="flex flex-col h-[560px] bg-slate-900/40 rounded-2xl border border-slate-800 shadow-xs">
      
      {/* Thread Header */}
      <div className="flex items-center justify-between p-4 border-b border-slate-800 bg-slate-950/40 rounded-t-2xl">
        <div className="flex items-center gap-2">
          <div className="relative">
            <div className="h-8.5 w-8.5 rounded-full bg-indigo-600 flex items-center justify-center text-white font-mono text-sm font-black shadow-sm">
              CC
            </div>
            <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-slate-950 animate-pulse" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-white">AI Career Coach</h3>
            <span className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase font-mono">
              Ready to Consult
            </span>
          </div>
        </div>
        
        <button
          type="button"
          onClick={() => {
            setMessages([
              {
                role: "model",
                text: "Session cleared. Let's start fresh! Ask me any careers or optimization question.",
                timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
              },
            ]);
          }}
          className="text-xs text-slate-400 hover:text-rose-400 bg-slate-950 border border-slate-850 px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer hover:bg-rose-950/20"
        >
          Reset Chat
        </button>
      </div>

      {/* Suggestion Prompts */}
      <div className="p-3 border-b border-slate-800 flex flex-wrap gap-2 items-center bg-slate-950/20">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1 shrink-0 font-mono">
          <CircleHelp size={11} /> Quick Topics:
        </span>
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar py-0.5 max-w-full">
          {SUGGESTIONS.map((sug, i) => (
            <button
               key={i}
               type="button"
               onClick={() => handleSend(sug)}
               className="text-[10px] font-medium text-slate-350 hover:text-indigo-400 bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 px-2.5 py-1 rounded-full whitespace-nowrap transition-all shadow-2xs scroll-m-2 cursor-pointer font-mono"
            >
              {sug}
            </button>
          ))}
        </div>
      </div>

      {/* Message Feed */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-0 bg-[#020617]/20">
        {messages.map((m, i) => {
          const isUser = m.role === "user";
          return (
            <div
              key={i}
              className={`flex gap-3 max-w-[85%] ${isUser ? "ml-auto flex-row-reverse" : "mr-auto"}`}
            >
              <div
                className={`flex h-8 w-8 rounded-full shrink-0 items-center justify-center text-xs font-bold ${
                  isUser ? "bg-indigo-950 border border-indigo-805 text-indigo-400 mt-1" : "bg-indigo-600 text-white mt-1 shadow-xs"
                }`}
              >
                {isUser ? <User size={13} /> : <MessageSquareCode size={13} />}
              </div>

              <div className="space-y-1 bg-transparent">
                <div
                  className={`p-3.5 rounded-2xl text-xs leading-relaxed text-left shadow-2xs border ${
                    isUser
                      ? "bg-indigo-600 text-white border-indigo-705 rounded-tr-none shadow-md"
                      : "bg-slate-950 text-slate-200 border-slate-800 rounded-tl-none"
                  }`}
                >
                  {formatMessageText(m.text)}
                </div>
                <span className={`text-[9px] text-slate-500 block px-1 font-mono ${isUser ? "text-right" : "text-left"}`}>
                  {m.timestamp}
                </span>
              </div>
            </div>
          );
        })}

        {isTyping && (
          <div className="flex gap-3 max-w-[80%]">
            <div className="flex h-8 w-8 rounded-full bg-indigo-650 text-white items-center justify-center text-xs shadow-xs animate-spin">
              <RefreshCw size={12} />
            </div>
            <div className="bg-slate-955 bg-slate-950 border border-slate-800 p-3.5 rounded-2xl rounded-tl-none shadow-md flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-slate-500 animate-bounce" style={{ animationDelay: "0ms" }} />
              <span className="h-1.5 w-1.5 rounded-full bg-slate-500 animate-bounce" style={{ animationDelay: "150ms" }} />
              <span className="h-1.5 w-1.5 rounded-full bg-slate-500 animate-bounce" style={{ animationDelay: "300ms" }} />
            </div>
          </div>
        )}
        <div ref={scrollRef} />
      </div>

      {/* Message Input Controls */}
      <div className="p-3 border-t border-slate-800 bg-slate-950/80 rounded-b-2xl">
        <div className="flex gap-2">
          <textarea
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Type a question, ask for specific modifications, or paste a new bullet..."
            rows={1}
            className="flex-1 p-2.5 text-xs bg-slate-900/60 hover:bg-slate-900/80 border border-slate-800 rounded-xl outline-none focus:border-indigo-500 focus:bg-slate-900 text-slate-200 placeholder:text-slate-655 focus:ring-1 focus:ring-indigo-500/20 transition-all resize-none max-h-20 max-w-full"
          />
          <button
            type="button"
            onClick={() => handleSend(inputVal)}
            disabled={!inputVal.trim() || isTyping}
            className={`px-4.5 rounded-xl text-white transition-all flex items-center justify-center cursor-pointer shadow-xs ${
              inputVal.trim() && !isTyping
                ? "bg-indigo-600 hover:bg-indigo-500 hover:shadow-xs text-white font-semibold shadow-lg shadow-indigo-500/10 hover:-translate-y-0.5 active:translate-y-0"
                : "bg-slate-905 bg-slate-900 text-slate-600 border border-slate-850 cursor-not-allowed"
            }`}
          >
            <Send size={13} />
          </button>
        </div>
      </div>

    </div>
  );
};
