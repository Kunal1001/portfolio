import Image from "next/image";
import Link from "next/link";
import { Linkedin, ArrowRight, Server, Terminal, Database, ShieldCheck } from "lucide-react";
import type { Profile } from "@/types/database";

interface HeroProps {
  profile: Profile | null;
}

export default function Hero({ profile }: HeroProps) {
  const fullName = profile?.full_name || "Kunal";
  const headline = profile?.headline || "C1 Java Backend Engineer @ TCS";
  const linkedinUrl =
    profile?.linkedin_url || "https://www.linkedin.com/in/iamkunal1001/";
  const avatarUrl = profile?.avatar_url;
  const bio =
    profile?.bio ||
    "Backend-focused software engineer at Tata Consultancy Services (TCS) specializing in scalable Java architectures, high-throughput REST APIs, and enterprise distributed systems.";

  return (
    <section id="about" className="relative pt-12 pb-20 md:pt-20 md:pb-28 overflow-hidden">
      {/* Subtle Radial Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-b from-amber-500/[0.07] to-transparent blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-16">
          {/* Left Text Column */}
          <div className="flex-1 text-center lg:text-left space-y-6">
            {/* Live Role Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#18181D] border border-amber-500/20 text-xs font-mono text-amber-300 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{headline}</span>
            </div>

            {/* Main Editorial Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.12]">
              Architecting{" "}
              <span className="bg-gradient-to-r from-white via-zinc-200 to-amber-200/90 bg-clip-text text-transparent">
                Resilient Backend Systems
              </span>{" "}
              & Enterprise APIs.
            </h1>

            {/* Positioning Bio */}
            <p className="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              {bio}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-semibold text-sm shadow-[0_0_25px_-5px_rgba(245,158,11,0.4)] transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <Linkedin className="w-4 h-4 fill-black" />
                <span>Connect on LinkedIn</span>
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#18181D] hover:bg-[#202028] text-white text-sm font-medium border border-white/10 hover:border-white/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 text-zinc-400" />
              </a>
            </div>

            {/* Quick Spec Highlights */}
            <div className="pt-6 border-t border-white/[0.08] grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
              <div className="p-3 rounded-lg bg-[#141419]/60 border border-white/[0.05]">
                <div className="flex items-center gap-1.5 text-amber-400 mb-1">
                  <Server className="w-3.5 h-3.5" />
                  <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                    Framework
                  </span>
                </div>
                <div className="text-xs font-semibold text-zinc-200">
                  Spring Boot & Cloud
                </div>
              </div>

              <div className="p-3 rounded-lg bg-[#141419]/60 border border-white/[0.05]">
                <div className="flex items-center gap-1.5 text-amber-400 mb-1">
                  <Terminal className="w-3.5 h-3.5" />
                  <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                    Core
                  </span>
                </div>
                <div className="text-xs font-semibold text-zinc-200">
                  Java 17 / 21
                </div>
              </div>

              <div className="p-3 rounded-lg bg-[#141419]/60 border border-white/[0.05]">
                <div className="flex items-center gap-1.5 text-amber-400 mb-1">
                  <Database className="w-3.5 h-3.5" />
                  <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                    Database
                  </span>
                </div>
                <div className="text-xs font-semibold text-zinc-200">
                  PostgreSQL & SQL
                </div>
              </div>

              <div className="p-3 rounded-lg bg-[#141419]/60 border border-white/[0.05]">
                <div className="flex items-center gap-1.5 text-amber-400 mb-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                    Role
                  </span>
                </div>
                <div className="text-xs font-semibold text-zinc-200">
                  TCS C1 Engineer
                </div>
              </div>
            </div>
          </div>

          {/* Right Avatar / Monogram Column */}
          <div className="relative flex-shrink-0">
            {/* Glow Aura */}
            <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/20 via-amber-400/10 to-transparent rounded-3xl blur-2xl transform scale-110" />

            <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-3xl p-1 bg-gradient-to-b from-white/15 via-white/5 to-amber-500/20 border border-white/10 shadow-2xl">
              <div className="w-full h-full rounded-[22px] bg-[#121217] overflow-hidden flex items-center justify-center relative">
                {avatarUrl ? (
                  <Image
                    src={avatarUrl}
                    alt={fullName}
                    fill
                    sizes="(max-width: 640px) 256px, 320px"
                    className="object-cover"
                    priority
                  />
                ) : (
                  /* Editorial Monogram Fallback */
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#1A1A22] via-[#121217] to-[#0D0D10] relative">
                    <div className="absolute inset-0 bg-mesh-pattern opacity-20" />
                    <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-[#242430] to-[#16161D] border border-amber-500/30 flex items-center justify-center shadow-[0_0_30px_rgba(245,158,11,0.15)] mb-3">
                      <span className="text-5xl font-mono font-bold text-amber-400">
                        K
                      </span>
                    </div>
                    <span className="text-sm font-semibold tracking-wider text-zinc-300 uppercase">
                      {fullName}
                    </span>
                    <span className="text-[11px] font-mono text-zinc-500 mt-1">
                      C1 Java Backend @ TCS
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
