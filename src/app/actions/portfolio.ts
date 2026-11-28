"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function signOutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

export async function updateProfileAction(formData: FormData) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Unauthorized. Please log in." };
  }

  const full_name = (formData.get("full_name") as string)?.trim() || "Kunal";
  const headline =
    (formData.get("headline") as string)?.trim() ||
    "C1 Java Backend Engineer @ TCS";
  const bio = (formData.get("bio") as string)?.trim() || "";
  const linkedin_url =
    (formData.get("linkedin_url") as string)?.trim() ||
    "https://www.linkedin.com/in/iamkunal1001/";
  const avatar_url = (formData.get("avatar_url") as string)?.trim() || null;

  const { error } = await supabase
    .from("profile")
    .upsert({
      id: 1,
      full_name,
      headline,
      bio,
      linkedin_url,
      avatar_url,
      updated_at: new Date().toISOString(),
    })
    .select();

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/");
  revalidatePath("/admin");
  return { success: true };
}

export async function createProjectAction(data: {
  title: string;
  short_description: string;
  tech_stack: string[];
  github_url?: string | null;
  live_url?: string | null;
  cover_image_url?: string | null;
  featured?: boolean;
  display_order?: number;
}) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Unauthorized. Please log in." };
  }

  const { error } = await supabase.from("projects").insert({
    title: data.title.trim(),
    short_description: data.short_description.trim(),
    tech_stack: data.tech_stack || [],
    github_url: data.github_url?.trim() || null,
    live_url: data.live_url?.trim() || null,
    cover_image_url: data.cover_image_url?.trim() || null,
    featured: Boolean(data.featured),
    display_order: Number(data.display_order) || 0,
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/");
  revalidatePath("/admin");
  return { success: true };
}

export async function updateProjectAction(
  id: string,
  data: {
    title: string;
    short_description: string;
    tech_stack: string[];
    github_url?: string | null;
    live_url?: string | null;
    cover_image_url?: string | null;
    featured?: boolean;
    display_order?: number;
  }
) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Unauthorized. Please log in." };
  }

  const { error } = await supabase
    .from("projects")
    .update({
      title: data.title.trim(),
      short_description: data.short_description.trim(),
      tech_stack: data.tech_stack || [],
      github_url: data.github_url?.trim() || null,
      live_url: data.live_url?.trim() || null,
      cover_image_url: data.cover_image_url?.trim() || null,
      featured: Boolean(data.featured),
      display_order: Number(data.display_order) || 0,
    })
    .eq("id", id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/");
  revalidatePath("/admin");
  return { success: true };
}

export async function deleteProjectAction(
  id: string,
  coverImageUrl?: string | null
) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Unauthorized. Please log in." };
  }

  // If there's an image stored in our portfolio-media bucket, delete it
  if (coverImageUrl && coverImageUrl.includes("/storage/v1/object/public/portfolio-media/")) {
    try {
      const parts = coverImageUrl.split("/portfolio-media/");
      if (parts[1]) {
        const filePath = decodeURIComponent(parts[1]);
        await supabase.storage.from("portfolio-media").remove([filePath]);
      }
    } catch {
      // Ignore storage deletion errors to ensure db record is removed cleanly
    }
  }

  const { error } = await supabase.from("projects").delete().eq("id", id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/");
  revalidatePath("/admin");
  return { success: true };
}
