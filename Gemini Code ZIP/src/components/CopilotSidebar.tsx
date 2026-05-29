import React, { useState, useRef, useEffect } from "react";
import { 
  Send, 
  Sparkles, 
  Trash2, 
  HelpCircle, 
  RefreshCw, 
  ArrowLeft, 
  MessageSquare,
  FileCheck2,
  TrendingUp,
  X
} from "lucide-react";
import { CopilotMessage } from "../types";

interface CopilotSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  tenantName: string;
}

export function CopilotSidebar({ isOpen, onClose, tenantName }: CopilotSidebarProps) {
  const [messages, setMessages] = useState<CopilotMessage[]>([
    {
      id: "init",
      role: "assistant",
      content: `Hello! I am your **CorpStage AI Copilot**, initialized with standard security permissions mapped specifically for **${tenantName}**. 
      
I analyze corporate PDF documentation and extract layout-aware ESG indicators, automatically computing margins impact linking back into bottom-line corporate EBITDA metrics.

Ask me questions about:
* *"What is our Scope 1 audit emission count?"*
* *"Explain the tax credits mapping for our Rotterdam furnaces."*
* *"What is the financial penalty risk exposure models?"*`,
      timestamp: new Date().toISOString()
    }
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestedPrompts = [
    "How does Scope 1 link to EBITDA?",
    "Review SEC climate risk exposure",
    "What frameworks are current?"
  ];

  // Auto-scroll to bottom of messages
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMessage: CopilotMessage = {
      id: `msg-${Date.now()}`,
      role: "user",
      content: textToSend,
      timestamp: new Date().toISOString()
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/copilot/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          messages: [...messages, userMessage].map(msg => ({
            role: msg.role,
            content: msg.content
          }))
        })
      });

      if (!response.ok) {
        throw new Error("Failed to consult Gemini backend proxy.");
      }

      const data = await response.json();

      const assistantMessage: CopilotMessage = {
        id: `msg-${Date.now() + 1}`,
        role: "assistant",
        content: data.content,
        timestamp: new Date().toISOString(),
        referenceMetrics: data.referenceMetrics,
        referenceDocs: data.referenceDocs
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err) {
      console.error("Failed to connect with AI assistant:", err);
      // Fallback message
      const errorMessage: CopilotMessage = {
        id: `msg-${Date.now() + 1}`,
        role: "assistant",
        content: "I apologize. I encountered a pipeline connection exception talking with the backend. Please verify your GEMINI_API_KEY parameters in the Settings Secrets tab or retry.",
        timestamp: new Date().toISOString()
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearHistory = () => {
    setMessages([
      {
        id: "init",
        role: "assistant",
        content: "Conversation history cleared. How can I assist you with your Corporate Operational Intelligence audits today?",
        timestamp: new Date().toISOString()
      }
    ]);
  };

  if (!isOpen) return null;

  return (
    <aside className="w-96 bg-white border-l border-slate-200 flex flex-col h-full shadow-lg relative" id="copilot-sidebar-panel">
      
      {/* Sidebar Header Panel */}
      <div className="p-4 border-b border-slate-250 bg-slate-900 text-slate-100 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-4 h-4 text-teal-400 animate-pulse" />
          <div>
            <h3 className="text-xs font-bold leading-none text-white tracking-wide uppercase">AI Corporate Copilot</h3>
            <span className="text-[9px] text-teal-400 font-mono tracking-widest mt-1 block">SECURED GROUNDED ENGINE</span>
          </div>
        </div>
        <div className="flex items-center space-x-1">
          <button 
            onClick={handleClearHistory}
            className="text-slate-400 hover:text-white p-1 rounded-md transition-colors"
            title="Clear Chat History"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-md transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Message History Scroller */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
        {messages.map((msg) => {
          const isUser = msg.role === "user";
          return (
            <div 
              key={msg.id}
              className={`flex flex-col max-w-[85%] ${isUser ? "ml-auto items-end" : "mr-auto items-start"}`}
            >
              {/* Message Bubble Container */}
              <div 
                className={`p-3 rounded-xl border text-xs leading-relaxed ${
                  isUser 
                    ? "bg-[#1E3E62] text-white border-blue-800 rounded-br-none" 
                    : "bg-white text-slate-800 border-slate-200 rounded-bl-none shadow-xs"
                }`}
              >
                {/* Simplified Text Presentation supporting bullet lists slightly */}
                <div className="space-y-2 whitespace-pre-line font-serif leading-relaxed">
                  {msg.content}
                </div>

                {/* Grounding Reference Links if available */}
                {!isUser && (msg.referenceMetrics || msg.referenceDocs) && (
                  <div className="mt-3 pt-2.5 border-t border-slate-100 space-y-1.5 text-[9px] font-mono text-slate-500">
                    {msg.referenceDocs?.map((docName) => (
                      <div key={docName} className="flex items-center space-x-1 bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded-sm w-fit truncate">
                        <FileCheck2 className="w-3 h-3 text-blue-600 flex-shrink-0" />
                        <span>Source: {docName}</span>
                      </div>
                    ))}
                    {msg.referenceMetrics?.map((metricCode) => (
                      <div key={metricCode} className="flex items-center space-x-1 bg-teal-50 text-teal-700 px-1.5 py-0.5 rounded-sm w-fit">
                        <TrendingUp className="w-3 h-3 text-teal-600 flex-shrink-0" />
                        <span>Metric: {metricCode}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              {/* Timestamp */}
              <span className="text-[9px] font-mono text-slate-450 mt-1 uppercase">
                {isUser ? "Auditor" : "Copilot"} • {msg.timestamp.substring(11, 16)}
              </span>
            </div>
          );
        })}

        {/* Streaming/Loading State indicator */}
        {isLoading && (
          <div className="flex items-center space-x-2 text-slate-500 text-[10px] font-mono bg-white p-2.5 rounded-lg border border-slate-200 w-fit">
            <RefreshCw className="w-3.5 h-3.5 animate-spin text-teal-500" />
            <span>Evaluating document trace indicators...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Quick Prompts Container */}
      <div className="p-3 border-t border-slate-200 bg-white space-y-1.5">
        <span className="text-[10px] text-slate-400 font-mono tracking-wide uppercase block">Suggested Calibrations:</span>
        <div className="flex flex-wrap gap-1.5">
          {suggestedPrompts.map((prompt) => (
            <button
              key={prompt}
              onClick={() => handleSendMessage(prompt)}
              className="text-[10px] bg-slate-100 hover:bg-slate-200 text-[#0F172A] border border-slate-200 rounded-md py-1.5 px-2.5 transition-colors cursor-pointer block text-left"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      {/* Message Ingress Form panel */}
      <div className="p-3 border-t border-slate-200 bg-slate-50">
        <form 
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage(inputMessage);
          }}
          className="flex space-x-1.5"
        >
          <input
            type="text"
            placeholder="Query regulatory performance links..."
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            disabled={isLoading}
            className="flex-1 bg-white border border-slate-250 text-xs px-3 py-2.5 rounded-lg text-[#0F172A] focus:outline-none focus:border-[#1E3E62] font-semibold"
            id="copilot-chat-input"
          />
          <button
            type="submit"
            disabled={isLoading || !inputMessage}
            className="bg-[#1E3E62] hover:bg-[#153456] text-white p-2.5 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
            id="btn-copilot-submit"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>

    </aside>
  );
}
