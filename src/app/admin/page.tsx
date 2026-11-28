import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AdminDashboard from "@/components/admin/AdminDashboard";
import type { Profile, Project } from "@/types/database";

export const revalidate = 0;

export default async function AdminPage() {
  const supabase = await createClient();

  // Server-side auth check
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  // Fetch Profile data
  let profile: Profile | null = null;
  const { data: profileData } = await supabase
    .from("profile")
    .select("*")
    .eq("id", 1)
    .maybeSingle();

  if (profileData) {
    profile = profileData;
  }

  // Fetch Projects list
  let projects: Project[] = [];
  const { data: projectsData } = await supabase
    .from("projects")
    .select("*")
    .order("featured", { ascending: false })
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (projectsData) {
    projects = projectsData;
  }

  return (
    <AdminDashboard
      userEmail={user.email || "admin"}
      initialProfile={profile}
      initialProjects={projects}
    />
  );
}
