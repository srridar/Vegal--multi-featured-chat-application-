"use client";

import { useParams } from "next/navigation";
import ChatWindow from "@/components/chat/ChatWindow";
import ChatHeader from "@/components/chat/ChatHeader";
import { useEffect, useState } from "react";
import { AlertCircle,  MessageCircle, RefreshCw } from "lucide-react";
import type { User } from "@/types/call";

interface Chat {
  _id: string;
  name: string;
  avatar?: string;
  receiverId?: string;
  isOnline?: boolean;
  lastSeen?: string;
  participants?: User[];
  type: "private" | "group";
}

export default function ChatPage() {
  const params = useParams();
  const chatId = params.chatId as string;

  const [chat, setChat] = useState<Chat | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchChat = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await fetch(`/api/chats/${chatId}`, {
        method: "GET",
        credentials: "include",
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.message || "Failed to fetch chat");
      }

      setChat(result.data);
    } catch (err) {
      console.error(err);
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (chatId) {
      fetchChat();
    }
  }, [chatId]);


  if (loading) {
    return (
      <div className="flex h-full min-h-[400px] items-center justify-center bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950">
        <div className="flex flex-col items-center gap-5">
          <div className="relative flex h-16 w-16 items-center justify-center">
            <div className="absolute inset-0 rounded-full border border-emerald-500/20" />
            <div className="absolute inset-1 rounded-full border-2 border-transparent border-t-emerald-400 border-r-teal-400 animate-spin" />
            <MessageCircle className="h-6 w-6 text-emerald-400" />
          </div>

          <div className="text-center">
            <p className="text-sm font-medium text-white">
              Loading conversation
            </p>
            <p className="mt-1 text-xs text-zinc-500">
              Please wait a moment...
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="flex h-full min-h-[400px] items-center justify-center bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 p-6">
        <div className="w-full max-w-sm rounded-2xl border border-red-500/10 bg-white/[0.03] p-8 text-center shadow-2xl backdrop-blur-xl">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-red-500/10 ring-1 ring-red-500/20">
            <AlertCircle className="h-7 w-7 text-red-400" />
          </div>

          <h2 className="text-lg font-semibold text-white">
            Unable to load chat
          </h2>

          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            We couldn &apos;t load this conversation. Please check your connection
            and try again.
          </p>

          <button
            onClick={fetchChat}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-emerald-500/10 transition hover:scale-[1.02] hover:from-emerald-400 hover:to-teal-500 active:scale-[0.98]"
          >
            <RefreshCw className="h-4 w-4" />
            Try again
          </button>
        </div>
      </div>
    );
  }

  // Empty state
  if (!chat) {
    return (
      <div className="flex h-full min-h-[400px] items-center justify-center bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 p-6">
        <div className="text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/[0.04] ring-1 ring-white/10">
            <MessageCircle className="h-7 w-7 text-zinc-500" />
          </div>

          <h2 className="text-lg font-semibold text-white">
            Chat not found
          </h2>

          <p className="mt-2 max-w-xs text-sm text-zinc-500">
            This conversation may have been deleted or you may not have access
            to it.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col">
      <ChatHeader chat={chat} />

      <div className="flex-1 overflow-hidden">
        <ChatWindow chatId={chat._id} />
      </div>
    </div>
  );
}
