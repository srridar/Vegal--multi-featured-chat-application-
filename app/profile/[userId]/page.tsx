"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  MessageCircle,
  Phone,
  Video,
  UserPlus,
  ShieldBan,
  Flag,
  Mail,
  Calendar,
  Clock,
  BadgeCheck,
  Sparkles,
} from "lucide-react";

import Image from "next/image";
import Button from "@/components/ui/Button";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";

type User = {
  _id: string;
  username: string;
  email: string;
  avatar?: string;
  bio?: string;
  isOnline: boolean;
  isVerified: boolean;
  lastSeen?: string;
  createdAt: string;
};

export default function OtherUserProfilePage() {
  const params = useParams<{ userId: string }>();
  const userId = params.userId;

  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const fetchUserProfile = useCallback(async (id: string) => {
    try {
      setIsLoading(true);
      const res = await fetch(`/api/profile/${id}`);
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to load profile");
      }
      setUser(data.user);
    } catch (error: any) {
      toast.error(error?.message || "Failed to fetch user profile");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (userId) {
      fetchUserProfile(userId);
    }
  }, [userId, fetchUserProfile]);

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return "N/A";
    try {
      return new Date(dateStr).toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 antialiased selection:bg-teal-500/30 selection:text-teal-200">
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-72 bg-gradient-to-b from-teal-500/10 via-indigo-500/5 to-transparent blur-3xl pointer-events-none" />
      <div className="relative max-w-4xl mx-auto p-4 md:p-8 space-y-6">
        
        {/* Navigation Bar */}
        <div className="flex items-center justify-between">
          <Button
            onClick={() => router.back()}
            className="text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 transition-all rounded-xl border border-zinc-800/80 bg-zinc-950/60 px-3.5 py-2 flex items-center gap-2 text-xs font-medium"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
        </div>

        {isLoading ? (
          <ProfileSkeleton />
        ) : !user ? (
          <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/30 p-12 text-center text-zinc-400">
            User profile not found or unavailable.
          </div>
        ) : (
          <div className="rounded-3xl border border-zinc-800/80 bg-zinc-900/30 backdrop-blur-xl overflow-hidden shadow-2xl">
            
            {/* Header Banner - Compact height with subtle gradient */}
            <div className="h-28 sm:h-36 bg-gradient-to-r from-zinc-900 via-zinc-800/60 to-zinc-900 relative border-b border-zinc-800/60 overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(20,184,166,0.15),transparent_70%)]" />
            </div>

            {/* Profile Header Block */}
            <div className="p-6 md:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-5 border-b border-zinc-800/60 pb-6 text-center sm:text-left">
                
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  
                  {/* Avatar Container */}
                  <div className="relative group shrink-0">
                    <div className="absolute inset-0 bg-linear-to-tr from-teal-500 to-indigo-500 rounded-full blur-sm opacity-30 group-hover:opacity-50 transition-opacity" />
                    <Image
                      src={user.avatar || "/person2.png"}
                      alt={user.username || "User avatar"}
                      width={96}
                      height={96}
                      className="rounded-full border-2 border-zinc-700/80 relative z-10 shadow-xl object-cover aspect-square bg-zinc-900 h-24 w-24"
                    />
                    {user.isOnline && (
                      <span className="absolute bottom-1 right-1 h-3.5 w-3.5 rounded-full bg-emerald-500 border-2 border-[#09090b] z-20 ring-4 ring-emerald-500/20" />
                    )}
                  </div>

                  {/* Username & Bio */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-center sm:justify-start gap-2">
                      <h1 className="text-2xl font-extrabold tracking-tight text-white">
                        {user.username}
                      </h1>
                      {user.isVerified && (
                        <BadgeCheck className="text-teal-400 h-5 w-5 fill-teal-400/10" />
                      )}
                    </div>
                    <p className="text-xs font-mono text-zinc-500">
                      ID: {user._id.substring(0, 12)}...
                    </p>
                    <p className="text-sm text-zinc-400 max-w-md pt-1 leading-relaxed">
                      {user.bio || "No bio provided yet."}
                    </p>
                  </div>
                </div>

                {/* Primary Action Buttons */}
                <div className="flex flex-wrap sm:flex-nowrap gap-2 w-full sm:w-auto justify-center">
                  <Button className="bg-teal-500 text-zinc-950 hover:bg-teal-400 font-semibold rounded-xl px-4 py-2 text-xs transition-all flex items-center justify-center gap-1.5 shadow-lg shadow-teal-500/10 flex-1 sm:flex-none">
                    <UserPlus className="h-4 w-4 stroke-[2.5]" />
                    Add Friend
                  </Button>

                  <Button className="border border-zinc-800 bg-zinc-900/80 text-zinc-200 hover:bg-zinc-800 font-medium rounded-xl px-4 py-2 text-xs transition-all flex items-center justify-center gap-1.5 flex-1 sm:flex-none">
                    <MessageCircle className="h-4 w-4 text-zinc-400" />
                    Message
                  </Button>
                </div>
              </div>

         
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                <div className="md:col-span-8 space-y-4">
                  <h2 className="text-xs font-semibold uppercase tracking-widest text-zinc-500 flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-teal-400" />
                    Overview
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <InfoTile
                      icon={Mail}
                      label="Email Address"
                      value={user.email}
                    />
                    <InfoTile
                      icon={Calendar}
                      label="Member Since"
                      value={formatDate(user.createdAt)}
                    />
                    <InfoTile
                      icon={Clock}
                      label="Activity Status"
                      value={
                        user.isOnline ? (
                          <span className="text-emerald-400 font-medium">Online now</span>
                        ) : (
                          user.lastSeen || "Offline"
                        )
                      }
                    />
                  </div>
                </div>

                {/* Moderation Controls */}
                <div className="md:col-span-4 space-y-4 md:border-l md:border-zinc-800/60 md:pl-6">
                  <h2 className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
                    Safety
                  </h2>
                  <div className="flex flex-col gap-2">
                    <Button className="flex items-center justify-start gap-4 text-zinc-400 hover:text-rose-400 hover:bg-rose-500/10 border border-zinc-800/60 hover:border-rose-500/20 rounded-xl h-9 text-xs font-medium transition-all  bg-zinc-900/40">
                      <ShieldBan className="h-4 w-4" />
                      Block {user.username}
                    </Button>

                    <Button className="flex items-center justify-start gap-4  text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60 border border-zinc-800/60 rounded-xl h-9 text-xs font-medium transition-all  bg-zinc-900/40">
                      <Flag className="h-4 w-4" />
                      Report Profile
                    </Button>
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Sub-component: Info Tile
function InfoTile({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-xl bg-zinc-900/50 border border-zinc-800/60">
      <div className="p-2 bg-zinc-800/60 rounded-lg text-zinc-400 flex-shrink-0">
        <Icon className="h-4 w-4" />
      </div>
      <div className="overflow-hidden">
        <p className="text-[11px] text-zinc-500 font-medium">{label}</p>
        <p className="text-xs text-zinc-200 font-medium truncate">{value}</p>
      </div>
    </div>
  );
}

// Sub-component: Skeleton State
function ProfileSkeleton() {
  return (
    <div className="rounded-3xl border border-zinc-800/80 bg-zinc-900/20 overflow-hidden animate-pulse">
      <div className="h-28 bg-zinc-800/40" />
      <div className="p-6 md:p-8 space-y-6">
        <div className="flex items-center gap-4">
          <div className="h-24 w-24 rounded-full bg-zinc-800" />
          <div className="space-y-2">
            <div className="h-6 w-48 bg-zinc-800 rounded" />
            <div className="h-4 w-32 bg-zinc-800/60 rounded" />
          </div>
        </div>
        <div className="h-20 w-full bg-zinc-800/30 rounded-xl" />
      </div>
    </div>
  );
}