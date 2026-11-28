import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import TechStack from "@/components/TechStack";
import ProjectsSection from "@/components/ProjectsSection";
import Footer from "@/components/Footer";
import { createClient } from "@/lib/supabase/server";
import type { Profile, Project } from "@/types/database";

export const revalidate = 0; // Dynamic server rendering for live updates

export default async function HomePage() {
  let profile: Profile | null = null;
  let projects: Project[] = [];

  try {
    const supabase = await createClient();

    // 1. Fetch Profile (single-row config)
    const { data: profileData } = await supabase
      .from("profile")
      .select("*")
      .eq("id", 1)
      .maybeSingle();

    if (profileData) {
      profile = profileData;
    }

    // 2. Fetch Projects ordered by featured desc, display_order asc, created_at desc
    const { data: projectsData } = await supabase
      .from("projects")
      .select("*")
      .order("featured", { ascending: false })
      .order("display_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (projectsData) {
      projects = projectsData;
    }
  } catch (error) {
    console.error("Supabase fetch notice:", error);
  }

  // Fallback profile if database is initializing or before first profile sync
  const currentProfile: Profile = profile || {
    id: 1,
    full_name: "Kunal",
    headline: "C1 Java Backend Engineer @ TCS",
    bio: "Backend-focused software engineer at Tata Consultancy Services (TCS) specializing in scalable Java architectures, high-throughput REST APIs, and enterprise distributed systems.",
    linkedin_url: "https://www.linkedin.com/in/iamkunal1001/",
    avatar_url: null,
  };

  return (
    <div className="min-h-screen bg-[#0A0A0C] text-[#F4F4F6] selection:bg-amber-500/20 selection:text-amber-200">
      <Navbar linkedinUrl={currentProfile.linkedin_url} />
      <main>
        <Hero profile={currentProfile} />
        <Experience />
        <TechStack />
        <ProjectsSection projects={projects} />
      </main>
      <Footer
        linkedinUrl={currentProfile.linkedin_url}
        fullName={currentProfile.full_name}
      />
    </div>
  );
}
