"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState, useCallback } from "react";
import {
  Camera,
  ArrowLeft,
  Save,
  User,
  Mail,
  Info,

  Loader2,
} from "lucide-react";
import Image from "next/image";
import ProfileLoader from "@/components/general/ProfileLoader";
import { toast } from "sonner";

type UserType = {
  username: string;
  email: string;
  bio: string;
  avatar: string;
};

export default function EditProfilePage() {
  const params = useParams();
  const userId = params?.userId as string;
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [user, setUser] = useState<UserType | null>(null);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const fetchUserProfile = useCallback(async (id: string) => {
    try {
      setInitialLoading(true);
      const response = await fetch(`/api/auth/profile/${id}`, {
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Failed to load user profile");
      }

      const data = await response.json();
      setUser(data.user);
    } catch (error: any) {
      toast.error(error?.message || "Error fetching profile");
    } finally {
      setInitialLoading(false);
    }
  }, []);

  useEffect(() => {
    if (userId) fetchUserProfile(userId);
  }, [userId, fetchUserProfile]);

  const handleImageChange = (file: File) => {
    if (file.size > 2 * 1024 * 1024) {
      toast.error("File size must be under 2MB");
      return;
    }
    setAvatarFile(file);
    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);
  };

  // Clean up object URL memory leak on unmount or change
  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);
      const form = new FormData();
      if (user?.username) form.append("username", user.username.trim());
      if (user?.bio) form.append("bio", user.bio.trim());
      if (avatarFile) {
        form.append("avatar", avatarFile);
      }

      const res = await fetch("/api/auth/update-profile", {
        method: "PUT",
        body: form,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to update profile");

      toast.success("Profile updated successfully");
      router.push("/profile");
    } catch (error: any) {
      toast.error(error?.message || "Something went wrong while saving");
    } finally {
      setLoading(false);
    }
  };

  if (initialLoading || !user) {
    return <ProfileLoader />;
  }

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 antialiased selection:bg-teal-500/30 selection:text-teal-200">
      {/* Background Ambient Glow */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-64 bg-gradient-to-b from-teal-500/10 via-transparent to-transparent blur-3xl pointer-events-none" />

      <div className="relative max-w-2xl mx-auto p-4 md:p-8 space-y-6">
        
        {/* Navigation Bar */}
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => router.back()}
            className="text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 transition-all rounded-xl border border-zinc-800/80 bg-zinc-950/60 px-3.5 py-2 flex items-center gap-2 text-xs font-medium"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>
        </div>

        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white flex items-center gap-2">
            Edit Profile
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            Update your avatar, handle, and bio information across the platform.
          </p>
        </div>

        <form onSubmit={handleSave} className="space-y-6">
          
          {/* Avatar Section */}
          <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/30 p-6 backdrop-blur-xl flex flex-col sm:flex-row items-center gap-6">
            <div className="relative group flex-shrink-0">
              <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-zinc-700/80 bg-zinc-900 relative shadow-xl">
                <Image
                  src={previewUrl || user.avatar || "/person2.png"}
                  alt="Profile Preview"
                  width={96}
                  height={96}
                  className="rounded-full object-cover w-full h-full"
                />
              </div>

              <label className="absolute inset-0 flex flex-col items-center justify-center bg-black/70 rounded-full opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity border border-teal-500/50">
                <Camera className="h-5 w-5 text-teal-400" />
                <span className="text-[10px] text-zinc-300 font-medium mt-1">Change</span>
                <input
                  type="file"
                  className="hidden"
                  accept="image/*"
                  onChange={(e) =>
                    e.target.files?.[0] && handleImageChange(e.target.files[0])
                  }
                />
              </label>
            </div>

            <div className="text-center sm:text-left space-y-1">
              <h3 className="text-sm font-semibold text-white flex items-center justify-center sm:justify-start gap-1.5">
                Profile Picture
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Supports PNG, JPG or WebP up to 2MB. A 1:1 square ratio works best.
              </p>
            </div>
          </div>

          {/* Form Fields Section */}
          <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/30 p-6 backdrop-blur-xl space-y-5">
            
            {/* Username */}
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400 flex items-center gap-2">
                <User size={14} className="text-teal-400" />
                Display Name
              </label>

              <input
                type="text"
                value={user.username || ""}
                onChange={(e) =>
                  setUser({ ...user, username: e.target.value })
                }
                className="w-full bg-zinc-950/60 border border-zinc-800/80 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-teal-500/40 focus:border-teal-500/50 transition-all placeholder:text-zinc-600"
                placeholder="Enter username"
                required
              />
            </div>

            {/* Email (Read-only) */}
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400 flex items-center gap-2">
                <Mail size={14} className="text-zinc-500" />
                Email Address
              </label>

              <input
                type="email"
                value={user.email || ""}
                disabled
                className="w-full bg-zinc-950/30 border border-zinc-800/50 rounded-xl px-4 py-2.5 text-sm text-zinc-500 cursor-not-allowed selection:bg-transparent"
              />
            </div>

            {/* Bio */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400 flex items-center gap-2">
                  <Info size={14} className="text-teal-400" />
                  About / Bio
                </label>
                <span className="text-[10px] font-mono font-bold text-zinc-500">
                  {(user.bio || "").length} / 160
                </span>
              </div>

              <textarea
                rows={3}
                maxLength={160}
                value={user.bio || ""}
                onChange={(e) =>
                  setUser({ ...user, bio: e.target.value })
                }
                placeholder="Tell others a bit about yourself..."
                className="w-full bg-zinc-950/60 border border-zinc-800/80 rounded-xl px-4 py-2.5 text-sm text-white resize-none focus:outline-none focus:ring-2 focus:ring-teal-500/40 focus:border-teal-500/50 transition-all placeholder:text-zinc-600"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => router.back()}
              className="px-4 py-2 text-xs font-medium text-zinc-400 hover:text-white transition-colors"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="flex items-center justify-center gap-2 px-5 py-2.5 bg-teal-500 hover:bg-teal-400 disabled:opacity-50 text-zinc-950 font-semibold text-xs rounded-xl shadow-lg shadow-teal-500/10 transition-all active:scale-[0.98]"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin text-zinc-950" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}