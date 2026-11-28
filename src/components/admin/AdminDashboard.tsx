"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Shield,
  LogOut,
  ExternalLink,
  Upload,
  User,
  FolderGit2,
  Plus,
  Trash2,
  Edit3,
  Star,
  Github,
  CheckCircle2,
  AlertCircle,
  Loader2,
  X,
  ImageIcon,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import {
  signOutAction,
  updateProfileAction,
  createProjectAction,
  updateProjectAction,
  deleteProjectAction,
} from "@/app/actions/portfolio";
import type { Profile, Project } from "@/types/database";

interface AdminDashboardProps {
  userEmail: string;
  initialProfile: Profile | null;
  initialProjects: Project[];
}

export default function AdminDashboard({
  userEmail,
  initialProfile,
  initialProjects,
}: AdminDashboardProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"profile" | "projects">("profile");

  // Profile Form States
  const [fullName, setFullName] = useState(initialProfile?.full_name || "Kunal");
  const [headline, setHeadline] = useState(
    initialProfile?.headline || "C1 Java Backend Engineer @ TCS"
  );
  const [bio, setBio] = useState(
    initialProfile?.bio ||
      "Backend-focused software engineer at Tata Consultancy Services (TCS) specializing in scalable Java architectures, high-throughput REST APIs, and enterprise distributed systems."
  );
  const [linkedinUrl, setLinkedinUrl] = useState(
    initialProfile?.linkedin_url || "https://www.linkedin.com/in/iamkunal1001/"
  );
  const [avatarUrl, setAvatarUrl] = useState<string | null>(
    initialProfile?.avatar_url || null
  );
  const [savingProfile, setSavingProfile] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [profileNotice, setProfileNotice] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  // Projects State
  const [projectsList, setProjectsList] = useState<Project[]>(initialProjects);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);

  // Project Modal Form States
  const [projectTitle, setProjectTitle] = useState("");
  const [projectDescription, setProjectDescription] = useState("");
  const [techStackInput, setTechStackInput] = useState("");
  const [techStackTags, setTechStackTags] = useState<string[]>([]);
  const [githubUrl, setGithubUrl] = useState("");
  const [liveUrl, setLiveUrl] = useState("");
  const [coverImageUrl, setCoverImageUrl] = useState<string | null>(null);
  const [featured, setFeatured] = useState(false);
  const [displayOrder, setDisplayOrder] = useState<number>(0);
  const [savingProject, setSavingProject] = useState(false);
  const [uploadingProjectCover, setUploadingProjectCover] = useState(false);
  const [projectNotice, setProjectNotice] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const avatarInputRef = useRef<HTMLInputElement>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);

  // -------------------------------------------------------------
  // Profile Picture Upload Handler
  // -------------------------------------------------------------
  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingAvatar(true);
    setProfileNotice(null);

    try {
      const supabase = createClient();
      const fileExt = file.name.split(".").pop();
      const fileName = `avatar-${Date.now()}.${fileExt}`;
      const filePath = `avatars/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from("portfolio-media")
        .upload(filePath, file, {
          cacheControl: "3600",
          upsert: true,
        });

      if (uploadError) {
        throw uploadError;
      }

      const { data: urlData } = supabase.storage
        .from("portfolio-media")
        .getPublicUrl(filePath);

      const publicUrl = urlData.publicUrl;
      setAvatarUrl(publicUrl);

      // Auto update profile record with new avatar
      const formData = new FormData();
      formData.append("full_name", fullName);
      formData.append("headline", headline);
      formData.append("bio", bio);
      formData.append("linkedin_url", linkedinUrl);
      formData.append("avatar_url", publicUrl);

      const result = await updateProfileAction(formData);
      if (result?.error) {
        setProfileNotice({ type: "error", message: result.error });
      } else {
        setProfileNotice({
          type: "success",
          message: "Profile avatar updated and published live!",
        });
        router.refresh();
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to upload avatar.";
      setProfileNotice({ type: "error", message: msg });
    } finally {
      setUploadingAvatar(false);
    }
  };

  // -------------------------------------------------------------
  // Profile Text Update Handler
  // -------------------------------------------------------------
  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    setProfileNotice(null);

    try {
      const formData = new FormData();
      formData.append("full_name", fullName);
      formData.append("headline", headline);
      formData.append("bio", bio);
      formData.append("linkedin_url", linkedinUrl);
      if (avatarUrl) {
        formData.append("avatar_url", avatarUrl);
      }

      const res = await updateProfileAction(formData);
      if (res?.error) {
        setProfileNotice({ type: "error", message: res.error });
      } else {
        setProfileNotice({
          type: "success",
          message: "Profile details updated successfully!",
        });
        router.refresh();
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to save profile.";
      setProfileNotice({ type: "error", message: msg });
    } finally {
      setSavingProfile(false);
    }
  };

  // -------------------------------------------------------------
  // Project Cover Upload Handler
  // -------------------------------------------------------------
  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingProjectCover(true);
    try {
      const supabase = createClient();
      const fileExt = file.name.split(".").pop();
      const fileName = `cover-${Date.now()}.${fileExt}`;
      const filePath = `projects/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from("portfolio-media")
        .upload(filePath, file, {
          cacheControl: "3600",
          upsert: true,
        });

      if (uploadError) {
        throw uploadError;
      }

      const { data: urlData } = supabase.storage
        .from("portfolio-media")
        .getPublicUrl(filePath);

      setCoverImageUrl(urlData.publicUrl);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to upload cover.";
      alert(msg);
    } finally {
      setUploadingProjectCover(false);
    }
  };

  // -------------------------------------------------------------
  // Tech Stack Tag Helpers
  // -------------------------------------------------------------
  const handleAddTag = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      const tag = techStackInput.trim().replace(/^,|,$/g, "");
      if (tag && !techStackTags.includes(tag)) {
        setTechStackTags([...techStackTags, tag]);
        setTechStackInput("");
      }
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTechStackTags(techStackTags.filter((t) => t !== tagToRemove));
  };

  // -------------------------------------------------------------
  // Modal Open For Create / Edit
  // -------------------------------------------------------------
  const openCreateModal = () => {
    setEditingProjectId(null);
    setProjectTitle("");
    setProjectDescription("");
    setTechStackTags([]);
    setTechStackInput("");
    setGithubUrl("");
    setLiveUrl("");
    setCoverImageUrl(null);
    setFeatured(false);
    setDisplayOrder(projectsList.length);
    setIsModalOpen(true);
  };

  const openEditModal = (project: Project) => {
    setEditingProjectId(project.id);
    setProjectTitle(project.title);
    setProjectDescription(project.short_description);
    setTechStackTags(project.tech_stack || []);
    setTechStackInput("");
    setGithubUrl(project.github_url || "");
    setLiveUrl(project.live_url || "");
    setCoverImageUrl(project.cover_image_url || null);
    setFeatured(project.featured);
    setDisplayOrder(project.display_order);
    setIsModalOpen(true);
  };

  // -------------------------------------------------------------
  // Save Project (Create / Update)
  // -------------------------------------------------------------
  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectTitle.trim() || !projectDescription.trim()) {
      alert("Title and Short Description are required.");
      return;
    }

    setSavingProject(true);
    setProjectNotice(null);

    try {
      const payload = {
        title: projectTitle,
        short_description: projectDescription,
        tech_stack: techStackTags,
        github_url: githubUrl || null,
        live_url: liveUrl || null,
        cover_image_url: coverImageUrl,
        featured,
        display_order: displayOrder,
      };

      if (editingProjectId) {
        // Update
        const res = await updateProjectAction(editingProjectId, payload);
        if (res?.error) {
          alert(`Error updating project: ${res.error}`);
        } else {
          setProjectsList((prev) =>
            prev.map((p) =>
              p.id === editingProjectId
                ? {
                    ...p,
                    ...payload,
                    github_url: payload.github_url || null,
                    live_url: payload.live_url || null,
                  }
                : p
            )
          );
          setIsModalOpen(false);
          setProjectNotice({
            type: "success",
            message: "Project updated successfully!",
          });
          router.refresh();
        }
      } else {
        // Create
        const res = await createProjectAction(payload);
        if (res?.error) {
          alert(`Error creating project: ${res.error}`);
        } else {
          setIsModalOpen(false);
          setProjectNotice({
            type: "success",
            message: "New backend project added to portfolio!",
          });
          router.refresh();
        }
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to save project.";
      alert(msg);
    } finally {
      setSavingProject(false);
    }
  };

  // -------------------------------------------------------------
  // Delete Project
  // -------------------------------------------------------------
  const handleDeleteProject = async (id: string, coverUrl?: string | null) => {
    if (!window.confirm("Are you sure you want to permanently delete this project?")) {
      return;
    }

    try {
      const res = await deleteProjectAction(id, coverUrl);
      if (res?.error) {
        alert(res.error);
      } else {
        setProjectsList((prev) => prev.filter((p) => p.id !== id));
        setProjectNotice({
          type: "success",
          message: "Project deleted successfully.",
        });
        router.refresh();
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to delete project.";
      alert(msg);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0C] text-[#F4F4F6] selection:bg-amber-500/20 selection:text-amber-200">
      {/* Admin Top Navigation */}
      <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-[#0E0E13]/90 border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Left: Studio Monogram */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#1F1F27] border border-amber-500/30 flex items-center justify-center font-mono font-bold text-amber-400">
                K
              </div>
              <div>
                <h1 className="text-sm font-bold text-white tracking-tight flex items-center gap-2">
                  <span>Portfolio Studio</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-amber-500/10 text-amber-300 border border-amber-500/20">
                    ADMIN
                  </span>
                </h1>
                <span className="text-[10px] font-mono text-zinc-500 hidden sm:inline">
                  {userEmail}
                </span>
              </div>
            </div>

            {/* Right: Live Preview & Sign Out */}
            <div className="flex items-center gap-3">
              <Link
                href="/"
                target="_blank"
                className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-zinc-300 hover:text-white border border-white/[0.08] transition-colors"
              >
                <span>Live Site</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>

              <form action={signOutAction}>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/20 transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-white/[0.08] pb-3">
          <button
            onClick={() => setActiveTab("profile")}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono transition-all ${
              activeTab === "profile"
                ? "bg-amber-500/15 text-amber-300 border border-amber-500/30 font-semibold"
                : "text-zinc-400 hover:text-white hover:bg-white/[0.04]"
            }`}
          >
            <User className="w-4 h-4" />
            <span>Profile & Avatar Studio</span>
          </button>

          <button
            onClick={() => setActiveTab("projects")}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono transition-all ${
              activeTab === "projects"
                ? "bg-amber-500/15 text-amber-300 border border-amber-500/30 font-semibold"
                : "text-zinc-400 hover:text-white hover:bg-white/[0.04]"
            }`}
          >
            <FolderGit2 className="w-4 h-4" />
            <span>Projects Manager ({projectsList.length})</span>
          </button>
        </div>

        {/* ========================================================= */}
        {/* TAB 1: PROFILE & AVATAR STUDIO */}
        {/* ========================================================= */}
        {activeTab === "profile" && (
          <div className="space-y-6">
            {profileNotice && (
              <div
                className={`p-4 rounded-xl text-xs flex items-center gap-2.5 ${
                  profileNotice.type === "success"
                    ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-300"
                    : "bg-rose-500/10 border border-rose-500/20 text-rose-300"
                }`}
              >
                {profileNotice.type === "success" ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
                )}
                <span>{profileNotice.message}</span>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left Column: Avatar Uploader */}
              <div className="lg:col-span-4 rounded-2xl bg-[#141419]/90 border border-white/[0.08] p-6 space-y-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-white uppercase font-mono tracking-wider">
                    Profile Picture
                  </h3>
                  <span className="text-[10px] font-mono text-zinc-500">
                    portfolio-media
                  </span>
                </div>

                {/* Avatar Preview */}
                <div className="relative w-44 h-44 mx-auto rounded-2xl bg-[#181822] border border-white/10 overflow-hidden flex items-center justify-center shadow-lg group">
                  {avatarUrl ? (
                    <Image
                      src={avatarUrl}
                      alt={fullName}
                      fill
                      className="object-cover"
                      sizes="176px"
                    />
                  ) : (
                    <div className="text-center p-4">
                      <div className="w-16 h-16 mx-auto rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center font-mono text-2xl font-bold text-amber-400 mb-2">
                        K
                      </div>
                      <span className="text-[11px] font-mono text-zinc-500">
                        No picture uploaded
                      </span>
                    </div>
                  )}

                  {uploadingAvatar && (
                    <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center gap-2 text-xs font-mono text-amber-300">
                      <Loader2 className="w-6 h-6 animate-spin text-amber-400" />
                      <span>Uploading...</span>
                    </div>
                  )}
                </div>

                {/* Hidden File Input */}
                <input
                  ref={avatarInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarUpload}
                  className="hidden"
                />

                {/* Upload Trigger Button */}
                <button
                  type="button"
                  disabled={uploadingAvatar}
                  onClick={() => avatarInputRef.current?.click()}
                  className="w-full py-2.5 px-4 rounded-xl bg-white/[0.05] hover:bg-white/[0.09] text-xs font-mono text-zinc-200 border border-white/[0.1] transition-all flex items-center justify-center gap-2"
                >
                  <Upload className="w-4 h-4 text-amber-400" />
                  <span>
                    {uploadingAvatar ? "Uploading Media..." : "Upload New Avatar"}
                  </span>
                </button>

                <p className="text-[11px] text-zinc-500 text-center leading-relaxed">
                  Image is saved to Supabase Storage and updates the live portfolio
                  instantly.
                </p>
              </div>

              {/* Right Column: Profile Info Form */}
              <div className="lg:col-span-8 rounded-2xl bg-[#141419]/90 border border-white/[0.08] p-6 sm:p-8 space-y-6">
                <div>
                  <h3 className="text-sm font-bold text-white uppercase font-mono tracking-wider">
                    Developer Identity & Details
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1">
                    Updates the hero headline, positioning bio, and social links.
                  </p>
                </div>

                <form onSubmit={handleSaveProfile} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        required
                        className="w-full px-3.5 py-2 rounded-xl bg-[#181820] border border-white/[0.08] text-sm text-white focus:outline-none focus:border-amber-500/50 font-mono"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="headline"
                        className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5"
                      >
                        Current Role / Headline
                      </label>
                      <input
                        id="headline"
                        type="text"
                        value={headline}
                        onChange={(e) => setHeadline(e.target.value)}
                        required
                        className="w-full px-3.5 py-2 rounded-xl bg-[#181820] border border-white/[0.08] text-sm text-white focus:outline-none focus:border-amber-500/50 font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="linkedinUrl"
                      className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5"
                    >
                      LinkedIn Profile URL
                    </label>
                    <input
                      id="linkedinUrl"
                      type="url"
                      value={linkedinUrl}
                      onChange={(e) => setLinkedinUrl(e.target.value)}
                      required
                      className="w-full px-3.5 py-2 rounded-xl bg-[#181820] border border-white/[0.08] text-sm text-white focus:outline-none focus:border-amber-500/50 font-mono"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="bio"
                      className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5"
                    >
                      Positioning & Engineering Bio
                    </label>
                    <textarea
                      id="bio"
                      rows={4}
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#181820] border border-white/[0.08] text-sm text-white focus:outline-none focus:border-amber-500/50 leading-relaxed font-sans"
                    />
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      type="submit"
                      disabled={savingProfile}
                      className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-semibold text-xs font-mono shadow-md transition-all disabled:opacity-50 flex items-center gap-2"
                    >
                      {savingProfile ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>Saving Profile...</span>
                        </>
                      ) : (
                        <span>Save Profile Details</span>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 2: PROJECTS MANAGER (FULL CRUD) */}
        {/* ========================================================= */}
        {activeTab === "projects" && (
          <div className="space-y-6">
            {projectNotice && (
              <div
                className={`p-4 rounded-xl text-xs flex items-center gap-2.5 ${
                  projectNotice.type === "success"
                    ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-300"
                    : "bg-rose-500/10 border border-rose-500/20 text-rose-300"
                }`}
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>{projectNotice.message}</span>
              </div>
            )}

            {/* Header with Add Button */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-[#141419]/90 border border-white/[0.08]">
              <div>
                <h3 className="text-base font-bold text-white tracking-tight">
                  Backend Projects & Repositories
                </h3>
                <p className="text-xs text-zinc-400 mt-0.5">
                  Manage live project cards, tech stack pills, and GitHub / Live links.
                </p>
              </div>

              <button
                onClick={openCreateModal}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-semibold text-xs font-mono shadow-md transition-all self-start sm:self-auto"
              >
                <Plus className="w-4 h-4 stroke-[2.5]" />
                <span>Add New Project</span>
              </button>
            </div>

            {/* Projects List */}
            {projectsList.length === 0 ? (
              <div className="p-12 rounded-2xl bg-[#141419]/60 border border-dashed border-white/[0.1] text-center space-y-3">
                <div className="w-12 h-12 mx-auto rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-zinc-500">
                  <FolderGit2 className="w-6 h-6" />
                </div>
                <h4 className="text-sm font-semibold text-white">
                  No projects added yet
                </h4>
                <p className="text-xs text-zinc-400 max-w-sm mx-auto">
                  The portfolio projects section is currently showing the sleek
                  empty state. Click &ldquo;Add New Project&rdquo; to publish your first build.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projectsList.map((project) => (
                  <div
                    key={project.id}
                    className="rounded-2xl bg-[#141419]/90 border border-white/[0.08] overflow-hidden flex flex-col justify-between"
                  >
                    {/* Cover Preview */}
                    <div className="relative h-40 w-full bg-[#101015] border-b border-white/[0.06]">
                      {project.cover_image_url ? (
                        <Image
                          src={project.cover_image_url}
                          alt={project.title}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-zinc-600">
                          <ImageIcon className="w-8 h-8" />
                        </div>
                      )}

                      {project.featured && (
                        <div className="absolute top-2 right-2 px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500 text-black">
                          FEATURED
                        </div>
                      )}
                    </div>

                    {/* Card Content */}
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <h4 className="text-base font-bold text-white">
                            {project.title}
                          </h4>
                          <span className="text-[10px] font-mono text-zinc-500">
                            Order: {project.display_order}
                          </span>
                        </div>
                        <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                          {project.short_description}
                        </p>

                        {/* Tech Pills */}
                        {project.tech_stack && project.tech_stack.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-3">
                            {project.tech_stack.map((t) => (
                              <span
                                key={t}
                                className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-white/[0.04] text-zinc-300 border border-white/[0.06]"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Footer Actions */}
                      <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          {project.github_url && (
                            <a
                              href={project.github_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-zinc-400 hover:text-white"
                              title="GitHub Link"
                            >
                              <Github className="w-4 h-4" />
                            </a>
                          )}
                          {project.live_url && (
                            <a
                              href={project.live_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-amber-400 hover:text-amber-300"
                              title="Live Demo"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          )}
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => openEditModal(project)}
                            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.05] transition-colors"
                            title="Edit Project"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() =>
                              handleDeleteProject(
                                project.id,
                                project.cover_image_url
                              )
                            }
                            className="p-1.5 rounded-lg text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition-colors"
                            title="Delete Project"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      {/* ========================================================= */}
      {/* MODAL: ADD / EDIT PROJECT */}
      {/* ========================================================= */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
          <div className="relative w-full max-w-2xl rounded-2xl bg-[#141419] border border-white/[0.12] p-6 sm:p-8 shadow-2xl space-y-6 my-8">
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <FolderGit2 className="w-5 h-5 text-amber-400" />
                <span>
                  {editingProjectId ? "Edit Project" : "Add New Backend Project"}
                </span>
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-zinc-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSaveProject} className="space-y-4">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                  Project Title *
                </label>
                <input
                  type="text"
                  required
                  value={projectTitle}
                  onChange={(e) => setProjectTitle(e.target.value)}
                  placeholder="e.g. High-Throughput Payment Microservice"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#181820] border border-white/[0.08] text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-amber-500/50 font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                  Short Description *
                </label>
                <textarea
                  rows={3}
                  required
                  value={projectDescription}
                  onChange={(e) => setProjectDescription(e.target.value)}
                  placeholder="Summary of architectural choices, concurrency patterns, and database optimizations..."
                  className="w-full px-3.5 py-2 rounded-xl bg-[#181820] border border-white/[0.08] text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-amber-500/50 font-sans"
                />
              </div>

              {/* Tech Stack Tag Input */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                  Tech Stack (Type & Press Enter or comma)
                </label>
                <div className="flex flex-wrap items-center gap-1.5 p-2 rounded-xl bg-[#181820] border border-white/[0.08] min-h-[42px]">
                  {techStackTags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-mono bg-amber-500/10 text-amber-300 border border-amber-500/20"
                    >
                      <span>{tag}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveTag(tag)}
                        className="text-amber-400 hover:text-amber-200"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                  <input
                    type="text"
                    value={techStackInput}
                    onChange={(e) => setTechStackInput(e.target.value)}
                    onKeyDown={handleAddTag}
                    placeholder={
                      techStackTags.length === 0
                        ? "Java 21, Spring Boot, PostgreSQL..."
                        : "Add more..."
                    }
                    className="flex-1 min-w-[120px] bg-transparent text-sm text-white focus:outline-none font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                    GitHub Repository URL (Optional)
                  </label>
                  <input
                    type="url"
                    value={githubUrl}
                    onChange={(e) => setGithubUrl(e.target.value)}
                    placeholder="https://github.com/iamkunal1001/..."
                    className="w-full px-3.5 py-2 rounded-xl bg-[#181820] border border-white/[0.08] text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-amber-500/50 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                    Live Demo / Docs URL (Optional)
                  </label>
                  <input
                    type="url"
                    value={liveUrl}
                    onChange={(e) => setLiveUrl(e.target.value)}
                    placeholder="https://..."
                    className="w-full px-3.5 py-2 rounded-xl bg-[#181820] border border-white/[0.08] text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-amber-500/50 font-mono"
                  />
                </div>
              </div>

              {/* Cover Image Upload */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                  Cover Image (Optional)
                </label>
                <div className="flex items-center gap-4">
                  {coverImageUrl && (
                    <div className="relative w-20 h-14 rounded-lg overflow-hidden border border-white/10 flex-shrink-0">
                      <Image
                        src={coverImageUrl}
                        alt="Preview"
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}

                  <input
                    ref={coverInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleCoverUpload}
                    className="hidden"
                  />

                  <button
                    type="button"
                    disabled={uploadingProjectCover}
                    onClick={() => coverInputRef.current?.click()}
                    className="px-4 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.09] text-xs font-mono text-zinc-200 border border-white/[0.1] transition-all flex items-center gap-2"
                  >
                    <Upload className="w-3.5 h-3.5 text-amber-400" />
                    <span>
                      {uploadingProjectCover
                        ? "Uploading..."
                        : coverImageUrl
                        ? "Change Image"
                        : "Upload Cover Image"}
                    </span>
                  </button>

                  {coverImageUrl && (
                    <button
                      type="button"
                      onClick={() => setCoverImageUrl(null)}
                      className="text-xs font-mono text-rose-400 hover:text-rose-300"
                    >
                      Remove
                    </button>
                  )}
                </div>
              </div>

              {/* Display Order & Featured Checkbox */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                    Display Order
                  </label>
                  <input
                    type="number"
                    value={displayOrder}
                    onChange={(e) => setDisplayOrder(parseInt(e.target.value) || 0)}
                    className="w-full px-3.5 py-2 rounded-xl bg-[#181820] border border-white/[0.08] text-sm text-white focus:outline-none focus:border-amber-500/50 font-mono"
                  />
                </div>

                <div className="flex items-center gap-2.5 pt-6">
                  <input
                    id="featuredToggle"
                    type="checkbox"
                    checked={featured}
                    onChange={(e) => setFeatured(e.target.checked)}
                    className="w-4 h-4 rounded text-amber-500 bg-[#181820] border-white/20 focus:ring-amber-500"
                  />
                  <label
                    htmlFor="featuredToggle"
                    className="text-xs font-mono text-zinc-300 cursor-pointer flex items-center gap-1.5"
                  >
                    <Star className="w-3.5 h-3.5 text-amber-400" />
                    <span>Highlight as Featured Project</span>
                  </label>
                </div>
              </div>

              {/* Modal Action Buttons */}
              <div className="pt-4 border-t border-white/[0.08] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-xs font-mono text-zinc-300 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingProject || uploadingProjectCover}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-semibold text-xs font-mono shadow-md transition-all disabled:opacity-50 flex items-center gap-2"
                >
                  {savingProject ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Saving...</span>
                    </>
                  ) : (
                    <span>
                      {editingProjectId ? "Update Project" : "Publish Project"}
                    </span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
