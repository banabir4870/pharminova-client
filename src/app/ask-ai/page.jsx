"use client";

import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import {
    FaRobot,
    FaPaperPlane,
    FaTrash,
    FaPlus,
    FaHistory,
    FaTimes,
    FaUser,
    FaExclamationTriangle,
    FaSpinner,
} from "react-icons/fa";

const API = `${process.env.NEXT_PUBLIC_API_URL}/ai`;

// Markdown-like renderer for AI replies
function AIMessage({ content }) {
    // Simple formatting: bold **text**, newlines → <br>
    const formatted = content
        .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
        .replace(/\*(.*?)\*/g, "<em>$1</em>")
        .split("\n")
        .map((line, i) => (
            <span key={i}>
                {i > 0 && <br />}
                <span dangerouslySetInnerHTML={{ __html: line || "&nbsp;" }} />
            </span>
        ));
    return <div className="text-[15px] leading-7 text-slate-700">{formatted}</div>;
}

export default function AskAiPage() {
    const session = authClient.useSession();
    const user = session?.data?.user;
    const userId = user?.id || "guest";

    const [messages, setMessages] = useState([]);
    const [inputValue, setInputValue] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [sessionId, setSessionId] = useState(null);
    const [sessions, setSessions] = useState([]);
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [loadingHistory, setLoadingHistory] = useState(false);

    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);

    // Welcome message
    useEffect(() => {
        setMessages([
            {
                role: "model",
                content:
                    "Hello! 👋 I'm **PharmBot**, your AI assistant for PharmInova.\n\nI can help you:\n• Explore our medicine catalog\n• Understand medicine categories and general pharmaceutical info\n• Navigate the platform\n\n⚠️ I **cannot** diagnose conditions or prescribe medications. Always consult a licensed doctor for medical advice.\n\nHow can I assist you today?",
                timestamp: new Date(),
            },
        ]);
    }, []);

    // Auto-scroll on new messages
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isLoading]);

    const fetchHistory = async () => {
        if (!userId || userId === "guest") return;
        setLoadingHistory(true);
        try {
            const { data } = await axios.get(`${API}/history/${userId}`);
            setSessions(data.sessions || []);
        } catch {
            toast.error("Failed to load history.");
        } finally {
            setLoadingHistory(false);
        }
    };

    const loadSession = async (sid) => {
        try {
            const { data } = await axios.get(`${API}/session/${sid}`);
            setMessages(data.messages || []);
            setSessionId(sid);
            setSidebarOpen(false);
        } catch {
            toast.error("Failed to load session.");
        }
    };

    const deleteSession = async (sid) => {
        try {
            await axios.delete(`${API}/session/${sid}`);
            setSessions((prev) => prev.filter((s) => s._id !== sid));
            if (sessionId === sid) startNewChat();
            toast.success("Session deleted.");
        } catch {
            toast.error("Failed to delete session.");
        }
    };

    const clearAllHistory = async () => {
        if (!confirm("Delete all chat history? This cannot be undone.")) return;
        try {
            await axios.delete(`${API}/history/${userId}`);
            setSessions([]);
            startNewChat();
            toast.success("All history cleared.");
        } catch {
            toast.error("Failed to clear history.");
        }
    };

    const startNewChat = () => {
        setSessionId(null);
        setMessages([
            {
                role: "model",
                content:
                    "Hello! 👋 I'm **PharmBot**, your AI assistant for PharmInova.\n\nI can help you:\n• Explore our medicine catalog\n• Understand medicine categories and general pharmaceutical info\n• Navigate the platform\n\n⚠️ I **cannot** diagnose conditions or prescribe medications. Always consult a licensed doctor for medical advice.\n\nHow can I assist you today?",
                timestamp: new Date(),
            },
        ]);
        setSidebarOpen(false);
        inputRef.current?.focus();
    };

    const sendMessage = async () => {
        const text = inputValue.trim();
        if (!text || isLoading) return;

        const userMsg = { role: "user", content: text, timestamp: new Date() };
        setMessages((prev) => [...prev, userMsg]);
        setInputValue("");
        setIsLoading(true);

        try {
            const { data } = await axios.post(`${API}/chat`, {
                userId,
                message: text,
                sessionId,
            });

            setMessages((prev) => [
                ...prev,
                { role: "model", content: data.reply, timestamp: data.timestamp },
            ]);
            setSessionId(data.sessionId);
        } catch (err) {
            const errMsg =
                err.response?.data?.message ||
                "AI service is temporarily unavailable. Please try again.";
            setMessages((prev) => [
                ...prev,
                { role: "error", content: errMsg, timestamp: new Date() },
            ]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    const formatTime = (ts) => {
        if (!ts) return "";
        const d = new Date(ts);
        return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    };

    const formatDate = (ts) => {
        if (!ts) return "";
        const d = new Date(ts);
        return d.toLocaleDateString([], { month: "short", day: "numeric" });
    };

    // Suggested prompts
    const suggestions = [
        "What are OTC medicines?",
        "How do I search for a medicine?",
        "What is paracetamol used for generally?",
        "How do I add a medicine to my cart?",
    ];

    return (
        <main className="min-h-screen bg-gradient-to-br from-slate-50 via-cyan-50/30 to-slate-50 flex flex-col">
            {/* Header */}
            <div className="border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-20">
                <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#16B7A8] to-[#0F4C81] shadow-md">
                            <FaRobot className="text-white" size={18} />
                        </div>
                        <div>
                            <h1 className="text-xl font-black text-slate-900">PharmBot AI</h1>
                            <p className="text-xs text-slate-500 font-medium">
                                Powered by Google Gemini
                            </p>
                        </div>
                        <span className="ml-2 flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-600">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            Online
                        </span>
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            onClick={startNewChat}
                            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm hover:border-[#16B7A8] hover:text-[#16B7A8] transition"
                        >
                            <FaPlus size={12} />
                            New Chat
                        </button>
                        {userId !== "guest" && (
                            <button
                                onClick={() => {
                                    fetchHistory();
                                    setSidebarOpen(true);
                                }}
                                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm hover:border-[#16B7A8] hover:text-[#16B7A8] transition"
                            >
                                <FaHistory size={12} />
                                History
                            </button>
                        )}
                    </div>
                </div>
            </div>

            <div className="mx-auto w-full max-w-6xl flex flex-1 gap-0 px-4 py-6">
                {/* Chat Area */}
                <div className="flex flex-1 flex-col">
                    {/* Safety Notice */}
                    <div className="mb-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4">
                        <FaExclamationTriangle className="mt-0.5 shrink-0 text-amber-500" size={16} />
                        <p className="text-sm font-medium text-amber-700 leading-6">
                            <strong>Medical Disclaimer:</strong> PharmBot provides general pharmaceutical information only. It cannot diagnose conditions or prescribe medications. Always consult a licensed doctor or pharmacist for personalised medical advice.
                        </p>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 space-y-6 overflow-y-auto pb-4">
                        {messages.map((msg, i) => {
                            if (msg.role === "user") {
                                return (
                                    <div key={i} className="flex justify-end gap-3">
                                        <div className="max-w-[75%]">
                                            <div className="rounded-3xl rounded-tr-lg bg-gradient-to-br from-[#16B7A8] to-[#0d9e91] px-5 py-3.5 text-[15px] font-medium text-white shadow-md">
                                                {msg.content}
                                            </div>
                                            <p className="mt-1.5 text-right text-xs text-slate-400">
                                                {formatTime(msg.timestamp)}
                                            </p>
                                        </div>
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-200 text-slate-600">
                                            {user?.image ? (
                                                <img src={user.image} alt="You" className="h-9 w-9 rounded-full object-cover" />
                                            ) : (
                                                <FaUser size={14} />
                                            )}
                                        </div>
                                    </div>
                                );
                            }

                            if (msg.role === "error") {
                                return (
                                    <div key={i} className="flex justify-start gap-3">
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#16B7A8] to-[#0F4C81] shadow-md">
                                            <FaRobot className="text-white" size={14} />
                                        </div>
                                        <div className="max-w-[75%]">
                                            <div className="rounded-3xl rounded-tl-lg border border-red-200 bg-red-50 px-5 py-3.5 text-[15px] text-red-600">
                                                {msg.content}
                                            </div>
                                        </div>
                                    </div>
                                );
                            }

                            // Model message
                            return (
                                <div key={i} className="flex justify-start gap-3">
                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#16B7A8] to-[#0F4C81] shadow-md">
                                        <FaRobot className="text-white" size={14} />
                                    </div>
                                    <div className="max-w-[75%]">
                                        <div className="rounded-3xl rounded-tl-lg border border-slate-200 bg-white px-5 py-4 shadow-sm">
                                            <AIMessage content={msg.content} />
                                        </div>
                                        <p className="mt-1.5 text-xs text-slate-400">
                                            PharmBot • {formatTime(msg.timestamp)}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}

                        {/* Typing indicator */}
                        {isLoading && (
                            <div className="flex justify-start gap-3">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#16B7A8] to-[#0F4C81] shadow-md">
                                    <FaRobot className="text-white" size={14} />
                                </div>
                                <div className="rounded-3xl rounded-tl-lg border border-slate-200 bg-white px-6 py-4 shadow-sm">
                                    <div className="flex items-center gap-1.5">
                                        <span className="h-2 w-2 rounded-full bg-[#16B7A8] animate-bounce" style={{ animationDelay: "0ms" }} />
                                        <span className="h-2 w-2 rounded-full bg-[#16B7A8] animate-bounce" style={{ animationDelay: "150ms" }} />
                                        <span className="h-2 w-2 rounded-full bg-[#16B7A8] animate-bounce" style={{ animationDelay: "300ms" }} />
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Suggestions (shown when only welcome message) */}
                    {messages.length === 1 && (
                        <div className="mb-4 grid grid-cols-2 gap-3">
                            {suggestions.map((s, i) => (
                                <button
                                    key={i}
                                    onClick={() => {
                                        setInputValue(s);
                                        inputRef.current?.focus();
                                    }}
                                    className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-left text-sm font-semibold text-slate-700 shadow-sm hover:border-[#16B7A8] hover:text-[#16B7A8] transition"
                                >
                                    {s}
                                </button>
                            ))}
                        </div>
                    )}

                    {/* Input Area */}
                    <div className="mt-2 rounded-3xl border border-slate-200 bg-white shadow-lg p-2">
                        <div className="flex items-end gap-3 px-3 py-2">
                            <textarea
                                ref={inputRef}
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyDown={handleKeyDown}
                                rows={1}
                                placeholder="Ask PharmBot anything about medicines or the platform..."
                                className="flex-1 resize-none bg-transparent text-[15px] text-slate-800 placeholder-slate-400 outline-none leading-7 max-h-36"
                                style={{ minHeight: "28px" }}
                                onInput={(e) => {
                                    e.target.style.height = "auto";
                                    e.target.style.height = Math.min(e.target.scrollHeight, 144) + "px";
                                }}
                                disabled={isLoading}
                            />
                            <button
                                onClick={sendMessage}
                                disabled={!inputValue.trim() || isLoading}
                                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#16B7A8] to-[#0F4C81] text-white shadow-md transition hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed"
                            >
                                {isLoading ? (
                                    <FaSpinner className="animate-spin" size={14} />
                                ) : (
                                    <FaPaperPlane size={14} />
                                )}
                            </button>
                        </div>
                        <p className="px-4 pb-2 text-center text-xs text-slate-400">
                            Press <kbd className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] font-mono">Enter</kbd> to send · <kbd className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] font-mono">Shift+Enter</kbd> for new line
                        </p>
                    </div>
                </div>
            </div>

            {/* History Sidebar (slide-in) */}
            {sidebarOpen && (
                <div className="fixed inset-0 z-40 flex">
                    {/* Backdrop */}
                    <div
                        className="flex-1 bg-black/30 backdrop-blur-sm"
                        onClick={() => setSidebarOpen(false)}
                    />
                    {/* Panel */}
                    <div className="w-80 bg-white shadow-2xl flex flex-col h-full overflow-hidden">
                        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                            <h2 className="text-lg font-black text-slate-900">Chat History</h2>
                            <div className="flex items-center gap-2">
                                {sessions.length > 0 && (
                                    <button
                                        onClick={clearAllHistory}
                                        className="rounded-xl bg-red-50 px-3 py-1.5 text-xs font-bold text-red-600 hover:bg-red-100 transition"
                                    >
                                        Clear All
                                    </button>
                                )}
                                <button
                                    onClick={() => setSidebarOpen(false)}
                                    className="flex h-8 w-8 items-center justify-center rounded-xl text-slate-400 hover:bg-slate-100 transition"
                                >
                                    <FaTimes size={14} />
                                </button>
                            </div>
                        </div>

                        <button
                            onClick={startNewChat}
                            className="mx-4 my-3 flex items-center gap-2 rounded-2xl border-2 border-dashed border-slate-200 px-4 py-3 text-sm font-semibold text-slate-500 hover:border-[#16B7A8] hover:text-[#16B7A8] transition"
                        >
                            <FaPlus size={12} />
                            New Chat
                        </button>

                        <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-2">
                            {loadingHistory ? (
                                <div className="flex items-center justify-center py-12">
                                    <FaSpinner className="animate-spin text-[#16B7A8]" size={20} />
                                </div>
                            ) : sessions.length === 0 ? (
                                <div className="flex flex-col items-center justify-center py-12 text-center">
                                    <FaHistory className="mb-3 text-slate-300" size={32} />
                                    <p className="text-sm font-semibold text-slate-400">No chat history yet</p>
                                    <p className="text-xs text-slate-400 mt-1">Your conversations will appear here</p>
                                </div>
                            ) : (
                                sessions.map((s) => (
                                    <div
                                        key={s._id}
                                        className={`group flex cursor-pointer items-start justify-between gap-2 rounded-2xl border p-3 transition hover:border-[#16B7A8]/40 hover:bg-cyan-50/50 ${sessionId === s._id
                                            ? "border-[#16B7A8]/50 bg-cyan-50"
                                            : "border-slate-100 bg-slate-50"
                                            }`}
                                        onClick={() => loadSession(s._id)}
                                    >
                                        <div className="flex-1 min-w-0">
                                            <p className="truncate text-sm font-semibold text-slate-800">
                                                {s.title || "New conversation"}
                                            </p>
                                            <p className="text-xs text-slate-400 mt-0.5">
                                                {formatDate(s.updatedAt)}
                                            </p>
                                        </div>
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                deleteSession(s._id);
                                            }}
                                            className="shrink-0 rounded-lg p-1.5 text-slate-300 opacity-0 group-hover:opacity-100 hover:bg-red-50 hover:text-red-500 transition"
                                        >
                                            <FaTrash size={11} />
                                        </button>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}