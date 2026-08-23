"use client";

import { useRouter } from "next/navigation";

const ProfileNotFound = () => {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center px-4">
      <div className="w-full max-w-md text-center">
        {/* Icon */}
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/10 border border-emerald-500/20">
          <span className="text-3xl">👤</span>
        </div>

        {/* Title */}
        <h1 className="text-2xl font-bold text-white">
          User or Profile Not Found
        </h1>

        {/* Description */}
        <p className="mt-3 text-sm leading-6 text-gray-400">
          We couldn't find the user profile you're looking for. The profile
          may have been removed, or you may need to sign in again.
        </p>

        {/* Buttons */}
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            onClick={() => window.location.reload()}
            className="rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-emerald-600"
          >
            Try Again
          </button>

          <button
            onClick={() => router.push("/login")}
            className="rounded-lg border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-medium text-gray-200 transition hover:bg-white/10"
          >
            Go to Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileNotFound;