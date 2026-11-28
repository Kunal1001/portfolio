import Image from "next/image";
import Link from "next/link";
import {
  FolderGit2,
  ExternalLink,
  Github,
  Star,
  Terminal,
  Cpu,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";
import type { Project } from "@/types/database";

interface ProjectsSectionProps {
  projects: Project[];
}

export default function ProjectsSection({ projects }: ProjectsSectionProps) {
  const hasProjects = projects && projects.length > 0;

  return (
    <section id="projects" className="py-20 relative border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-amber-400">
              <FolderGit2 className="w-3.5 h-3.5" />
              <span>Portfolio & Builds</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Featured Backend Systems
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base max-w-xl">
              Scalable Java services, microservices, and distributed architecture builds.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/admin"
              className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-amber-400 px-3.5 py-2 rounded-lg bg-white/[0.03] border border-white/[0.06] hover:border-amber-500/30 transition-all"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Manage via Admin</span>
            </Link>
          </div>
        </div>

        {/* Dynamic Project Display */}
        {!hasProjects ? (
          /* Sleek Cinema-Inspired Empty State */
          <div className="relative rounded-2xl bg-gradient-to-b from-[#14141A] to-[#0E0E12] border border-white/[0.08] p-8 sm:p-14 text-center overflow-hidden shadow-2xl">
            {/* Ambient amber radial behind icon */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-amber-500/[0.06] rounded-full blur-3xl pointer-events-none" />

            <div className="relative max-w-lg mx-auto space-y-5">
              {/* Terminal Icon Container */}
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-[#20202A] to-[#121218] border border-amber-500/20 flex items-center justify-center shadow-[0_0_25px_rgba(245,158,11,0.12)]">
                <Terminal className="w-7 h-7 text-amber-400" />
              </div>

              {/* Status Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-zinc-300">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                <span>Architecture Repository Active</span>
              </div>

              {/* Empty State Heading */}
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                New architecture & backend builds coming soon
              </h3>

              {/* Explanatory Bio */}
              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
                Enterprise systems, microservices, and distributed architecture
                builds are currently being documented and curated. As projects
                are published through the admin dashboard, they will appear
                here dynamically.
              </p>

              {/* Action Link to Admin */}
              <div className="pt-2">
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-xs font-mono text-amber-300 border border-amber-500/30 hover:border-amber-400 transition-all group"
                >
                  <span>Authenticate to Admin Studio</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        ) : (
          /* Populated Projects Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div
                key={project.id}
                className="group relative rounded-2xl bg-[#141419]/90 border border-white/[0.08] overflow-hidden flex flex-col justify-between hover:border-white/[0.16] hover:shadow-card-glow transition-all"
              >
                {/* Cover Image / Fallback Graphic */}
                <div className="relative h-48 w-full bg-[#111116] overflow-hidden border-b border-white/[0.06]">
                  {project.cover_image_url ? (
                    <Image
                      src={project.cover_image_url}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#181822] to-[#0E0E14] relative">
                      <div className="absolute inset-0 bg-mesh-pattern opacity-10" />
                      <Cpu className="w-10 h-10 text-zinc-600 mb-2 group-hover:text-amber-400/80 transition-colors" />
                      <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-widest">
                        Java Microservice Build
                      </span>
                    </div>
                  )}

                  {/* Featured Badge */}
                  {project.featured && (
                    <div className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold bg-amber-500 text-black shadow-md">
                      <Star className="w-3 h-3 fill-black" />
                      <span>FEATURED</span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-amber-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-400 line-clamp-3 leading-relaxed mb-4">
                      {project.short_description}
                    </p>
                  </div>

                  <div>
                    {/* Tech Pills */}
                    {project.tech_stack && project.tech_stack.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-5 pt-3 border-t border-white/[0.06]">
                        {project.tech_stack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded text-[11px] font-mono bg-white/[0.04] text-zinc-300 border border-white/[0.06]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Action Links */}
                    <div className="flex items-center gap-3 pt-2">
                      {project.github_url && (
                        <a
                          href={project.github_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-300 hover:text-white px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>Code</span>
                        </a>
                      )}

                      {project.live_url && (
                        <a
                          href={project.live_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-mono text-amber-300 hover:text-amber-200 px-3 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
