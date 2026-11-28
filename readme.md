<div align="center">

# ⚡ Kunal — Backend Engineering Portfolio

**Modern, dark editorial portfolio & admin studio tailored for high-throughput Java microservices & distributed systems.**

[![Next.js](https://img.shields.io/badge/Next.js-15.1-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Database%20%7C%20Auth%20%7C%20Storage-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Enterprise%20SQL-336791?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)

[Live Demo](#) · [Connect on LinkedIn](https://www.linkedin.com/in/iamkunal1001/) · [Explore Schema](./supabase/schema.sql) · [Admin Portal](#admin-studio-portal)

</div>

---

## 📌 Overview

This repository powers the personal portfolio web application of **Kunal**, **C1 Java Backend Engineer at Tata Consultancy Services (TCS)**. 

Engineered with a **cinema-inspired dark editorial aesthetic** (influenced by *Moctale*), the site highlights enterprise backend engineering capabilities—including scalable **Java 17/21**, **Spring Boot**, **Microservices**, **PostgreSQL optimization**, and **Docker containerization**. 

The application is backed by **Supabase PostgreSQL**, **Supabase Auth**, and **Supabase Storage**, featuring a protected **Admin Studio (`/admin`)** with full CRUD capabilities for dynamically publishing real-time projects and updating profile metadata.

---

## ✨ Key Features

- **🎬 Dark Editorial & Cinema Aesthetic:** Deep obsidian (`#0A0A0C`) and charcoal backgrounds, elevated glassmorphic cards with subtle white borders, off-white typography, and warm amber/crimson-gold accents.
- **🍱 Bento Grid Technical Arsenal:** Categorized stack modules covering *Backend & Frameworks*, *Databases & Caching*, *Cloud & DevOps*, and *Architectural Standards*.
- **⚡ Dynamic Projects Engine:**
  - **Zero Dummy Projects:** The database starts clean with an empty projects table.
  - **Graceful Empty State:** Renders an architectural repository placeholder (*"New architecture & backend builds coming soon"*) until projects are published.
  - **Editorial Cards:** Renders cover imagery, tag pills, GitHub repository links, and live demo buttons once populated.
- **🔐 Protected Admin Studio (`/admin`):**
  - **Supabase Authentication:** Secure email/password login at `/admin/login` with server-side validation via `getUser()` in Next.js middleware.
  - **Profile & Avatar Manager:** Drag-and-drop or select images uploaded directly to the Supabase `portfolio-media/avatars/` bucket with instant homepage cache revalidation (`revalidatePath('/')`).
  - **Projects Full CRUD:** Add, edit, reorder, feature, and delete project entries and their associated cover assets.
- **🛡️ Enterprise Row Level Security (RLS):** Strict PostgreSQL RLS policies allowing public read access while restricting inserts, updates, and deletes strictly to authenticated admins.

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend Framework** | [Next.js 15 (App Router)](https://nextjs.org/) & [React 19](https://react.dev/) |
| **Language** | [TypeScript](https://www.typescriptlang.org/) (Strict Mode) |
| **Styling & UI** | [Tailwind CSS](https://tailwindcss.com/) & [Lucide Icons](https://lucide.dev/) |
| **Database** | [PostgreSQL via Supabase](https://supabase.com/) |
| **Authentication** | [Supabase Auth (`@supabase/ssr`)](https://supabase.com/docs/guides/auth) |
| **Storage** | [Supabase Storage (`portfolio-media`)](https://supabase.com/docs/guides/storage) |
| **Typography** | `Plus Jakarta Sans`, `Inter`, and `JetBrains Mono` |

---

## 📂 Project Architecture

```plaintext
├── supabase/
│   └── schema.sql                 # Complete database schema, RLS policies, & bucket setup
├── src/
│   ├── middleware.ts              # Server-side auth proxy & session refresh
│   ├── types/
│   │   └── database.ts            # Typed interfaces (Profile, Project, Database)
│   ├── lib/
│   │   ├── utils.ts               # Classnames (clsx + twMerge) & monogram initials
│   │   └── supabase/
│   │       ├── client.ts          # Client-side Supabase browser client
│   │       ├── server.ts          # Server-side Supabase client with Next.js cookies
│   │       └── middleware.ts      # Auth protection logic (getUser validation)
│   ├── components/
│   │   ├── Navbar.tsx             # Sticky frosted-glass navbar with monogram & anchors
│   │   ├── Hero.tsx               # Dynamic avatar, role badges, headline, & CTAs
│   │   ├── Experience.tsx         # TCS C1 Java Backend role & key achievements
│   │   ├── TechStack.tsx          # Categorized bento grid & architectural principles
│   │   ├── ProjectsSection.tsx    # Live project cards or sleek empty state card
│   │   ├── Footer.tsx             # Editorial footer with contact & LinkedIn link
│   │   └── admin/
│   │       └── AdminDashboard.tsx # Profile editor, media uploader & project manager
│   └── app/
│       ├── layout.tsx             # Root layout with fonts & metadata
│       ├── globals.css            # Dark theme, glassmorphism, & custom scrollbar
│       ├── icon.svg               # Monogram 'K' favicon
│       ├── page.tsx               # Server-rendered dynamic portfolio homepage
│       ├── actions/
│       │   └── portfolio.ts       # Server actions with instant cache revalidation
│       └── admin/
│           ├── page.tsx           # Server-protected admin studio
│           └── login/
│               └── page.tsx       # Admin authentication portal
├── .env.example                   # Environment configuration template
├── next.config.ts                 # Next.js remote patterns for Supabase storage
└── tailwind.config.ts             # Theme extensions & custom palette
```

---

## 🚀 Getting Started

### 1. Prerequisites

Ensure you have installed:
- [Node.js](https://nodejs.org/) (v18.18 or higher recommended)
- [npm](https://www.npmjs.com/) or [pnpm](https://pnpm.io/)

### 2. Clone the Repository

```bash
git clone https://github.com/iamkunal1001/portfolio.git
cd portfolio
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Supabase Setup

1. Create a free project at [supabase.com](https://supabase.com).
2. Go to **SQL Editor** in the Supabase Dashboard.
3. Copy and run the contents of [`supabase/schema.sql`](./supabase/schema.sql).
   - Initializes the single-row `profile` table with Kunal's default bio.
   - Creates the empty `projects` table with ordering indexes.
   - Creates the public `portfolio-media` storage bucket.
   - Enforces Row Level Security (RLS) policies across tables and storage.
4. Go to **Authentication $\rightarrow$ Users $\rightarrow$ Add User $\rightarrow$ Create User** to create your admin login credentials.

### 5. Configure Environment Variables

Create a `.env.local` file in the project root:

```bash
cp .env.example .env.local
```

Populate the keys from **Supabase Dashboard $\rightarrow$ Project Settings $\rightarrow$ API**:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

### 6. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the live portfolio.

---

## 🔒 Admin Studio Portal

Navigate to `/admin` or click the lock icon in the navbar:

1. **Sign In (`/admin/login`):** Enter the email and password you created in your Supabase Auth dashboard.
2. **Profile & Avatar Studio:**
   - Upload a new avatar directly to Supabase Storage; changes update immediately on the live homepage.
   - Update your headline, positioning bio, and social links.
3. **Projects Manager (Full CRUD):**
   - Click **Add New Project** to input titles, descriptions, tag pills, GitHub repository links, live demos, and cover thumbnails.
   - Edit or delete projects with automated media deletion from the `portfolio-media` bucket upon removal.

---

## 👨‍💻 Developer & Contact

**Kunal**  
*C1 Java Backend Engineer @ Tata Consultancy Services (TCS)*  
- **LinkedIn:** [linkedin.com/in/iamkunal1001](https://www.linkedin.com/in/iamkunal1001/)
- **Core Specialization:** Enterprise Java architectures, Spring Boot, high-throughput REST APIs, and database performance tuning.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
