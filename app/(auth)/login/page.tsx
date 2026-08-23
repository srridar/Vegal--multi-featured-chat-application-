"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { login, clearError, setLoading, setError } from "@/redux/slices/authSlice";
import { toast } from "sonner";
import { Mail, Lock, LogIn, Loader2 } from "lucide-react";

export default function LoginPage() {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const loading = useSelector((state: RootState) => state.auth?.loading ?? false);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      toast.error("Please fill in all fields");
      return;
    }

    dispatch(clearError());
    dispatch(setLoading(true));

    const loadingToast = toast.loading("Signing you in...");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        dispatch(setLoading(false));
        dispatch(setError(data.message));

        toast.error(data.message || "Login failed", {
          id: loadingToast,
        });
        return;
      }

      dispatch(
        login({ user: data.user, token: data.token})
      );

      toast.success("Welcome back!", { id: loadingToast });
      router.push("/profile");
    } catch (err: any) {
      console.error("Login Error:", err);
      dispatch(setLoading(false));
      toast.error(err?.message || "Something went wrong", {
        id: loadingToast,
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 antialiased flex items-center justify-center p-4 relative overflow-hidden selection:bg-teal-500/30 selection:text-teal-200">
      

      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-72 bg-gradient-to-b from-teal-500/10 via-indigo-500/5 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="relative z-10 w-full max-w-md rounded-3xl border border-zinc-800/80 bg-zinc-900/30 backdrop-blur-xl p-8 shadow-2xl space-y-6">
        <div className="text-center space-y-2">
         
          <h1 className="text-2xl font-extrabold tracking-tight text-teal-600 mb-5">
            Welcome Back
          </h1>
          <p className="text-xs text-zinc-400">
            Enter your credentials to access your account and start chatting.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Email Field */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400 flex items-center gap-2">
              <Mail size={14} className="text-teal-400" />
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
              className="w-full bg-zinc-950/60 border border-zinc-800/80 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-teal-500/40 focus:border-teal-500/50 transition-all"
            />
          </div>

          {/* Password Field */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400 flex items-center gap-2">
              <Lock size={14} className="text-teal-400" />
              Password
            </label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              required
              className="w-full bg-zinc-950/60 border border-zinc-800/80 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-teal-500/40 focus:border-teal-500/50 transition-all"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-3 rounded-xl bg-teal-500 hover:bg-teal-400 disabled:opacity-50 text-zinc-950 font-semibold text-xs transition-all flex items-center justify-center gap-2 shadow-lg shadow-teal-500/10 active:scale-[0.98]"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin text-zinc-950" />
            ) : (
              <LogIn className="h-4 w-4 stroke-[2.5]" />
            )}
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        {/* Register Link */}
        <div className="text-center pt-2 border-t border-zinc-800/60">
          <p className="text-xs text-zinc-400">
            Don&apos;t have an account?{" "}
            <Link
              href="/register"
              className="text-teal-400 font-medium hover:underline transition-all"
            >
              Sign Up
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
}