import Link from "next/link";
import { Linkedin, Mail, ArrowUp, Shield } from "lucide-react";

interface FooterProps {
  linkedinUrl?: string;
  fullName?: string;
}

export default function Footer({
  linkedinUrl = "https://www.linkedin.com/in/iamkunal1001/",
  fullName = "Kunal",
}: FooterProps) {
  return (
    <footer id="contact" className="border-t border-white/[0.08] bg-[#0A0A0C] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/[0.06]">
          {/* Brand & Positioning */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#1F1F27] border border-white/10 flex items-center justify-center font-mono font-bold text-amber-400">
                K
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                {fullName}
              </span>
            </div>
            <p className="text-sm text-zinc-400 max-w-md leading-relaxed">
              C1 Java Backend Engineer at Tata Consultancy Services (TCS).
              Specialized in scalable microservice architectures, enterprise
              Spring Boot systems, and relational database optimization.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li>
                <a href="#about" className="hover:text-amber-400 transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-amber-400 transition-colors">
                  Experience
                </a>
              </li>
              <li>
                <a href="#stack" className="hover:text-amber-400 transition-colors">
                  Tech Stack
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-amber-400 transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <Link href="/admin" className="hover:text-amber-400 transition-colors">
                  Admin Studio
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400">
              Direct Contact
            </h4>
            <div className="space-y-2">
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-zinc-300 hover:text-amber-400 transition-colors"
              >
                <Linkedin className="w-4 h-4 text-[#0A66C2]" />
                <span>linkedin.com/in/iamkunal1001</span>
              </a>
            </div>
            <div className="pt-2">
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-xs font-medium text-white border border-white/10 transition-all"
              >
                <span>Message on LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 font-mono">
          <div>
            © {new Date().getFullYear()} {fullName}. Built with Next.js, TypeScript & Supabase.
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/admin"
              className="hover:text-zinc-400 inline-flex items-center gap-1"
            >
              <Shield className="w-3 h-3" />
              <span>Admin Access</span>
            </Link>

            <a
              href="#about"
              className="hover:text-zinc-300 inline-flex items-center gap-1 p-1"
              aria-label="Back to top"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
