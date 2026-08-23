import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import EagleLogo from "./BirdMessageScene"; // Ensure path matches your project structure

export default function HeroSection() {
  return (

    <div className="relative z-10 mx-auto mt-16 max-w-7xl max-h-4xl rounded-3xl bg-white/5 p-6 backdrop-blur-md shadow-2xl sm:p-8 lg:p-6">
      <div className="flex flex-col items-center justify-between gap-8 lg:flex-row lg:text-left">
        
        <div className="flex flex-1 flex-col items-center text-center lg:items-start lg:text-left">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-400 border border-emerald-500/20">
            Now supporting group calls up to 5 people
          </div>


          <h1 className="text-3xl font-semibold leading-tight text-white md:text-4xl lg:text-5xl">
            Your chat, <span className="block text-zinc-400">without the clutter.</span>
          </h1>

          <div className="mt-2 w-full max-w-lg">
           <p>messaging, voice, video, & file sharing in one fast workspace.</p>    
          </div>

          <div className="mt-6 flex w-full flex-col gap-3 sm:flex-row sm:w-auto">
            <Link href="/login">
              <button className="flex w-2/3 items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-black transition hover:bg-emerald-400 sm:w-auto">
                Start Chatting <ArrowRight size={16} />
              </button>
            </Link>
            <Link href="/login">
              <button className="flex w-1/2 rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-sm font-medium transition hover:bg-white/10 sm:w-auto">
                Sign In
              </button>
            </Link>
          </div>

          <div className="mt-8 flex items-center gap-3 text-xs text-zinc-400">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <Image
                  key={i}
                  src={`https://i.pravatar.cc/64?img=${i + 10}`}
                  alt=""
                  width={28}
                  height={28}
                  className="rounded-full border-2 border-slate-900"
                />
              ))}
            </div>
            <span>Trusted by 12,000+ teams worldwide</span>
          </div>
        </div>

        <div className="flex flex-1 items-center justify-center w-[90%] h-[50%] ">
          <EagleLogo />
        </div>

      </div>
    </div>
  );
}