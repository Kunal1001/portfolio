import { Briefcase, Calendar, MapPin, CheckCircle2 } from "lucide-react";

export default function Experience() {
  /*
   * Structured bullet points covering enterprise Java/Spring Boot development,
   * RESTful API design, and database performance.
   * Mark bullet text clearly so Kunal can customize specific metrics.
   */
  const experienceDetails = {
    company: "Tata Consultancy Services (TCS)",
    role: "C1 Java Backend Engineer",
    period: "Current / Present",
    division: "Enterprise Banking & Distributed Backend Architecture",
    location: "India",
    skills: [
      "Java 17/21",
      "Spring Boot",
      "Microservices",
      "REST APIs",
      "PostgreSQL",
      "Docker",
      "Git",
      "System Design",
      "JUnit / Mockito",
    ],
    // CUSTOMIZABLE ACHIEVEMENTS: Edit these points with your project metrics
    achievements: [
      {
        id: "ach-1",
        label: "Enterprise Microservices & High-Throughput APIs",
        description:
          "Architected and deployed scalable, modular RESTful microservices using Java 17/21 and Spring Boot, establishing clean domain boundaries and robust error handling hierarchies.",
      },
      {
        id: "ach-2",
        label: "Relational Database Optimization & SQL Tuning",
        description:
          "Engineered PostgreSQL database queries and schema designs; optimized slow-running queries through composite indexing and execution plan profiling, significantly reducing transaction response times.",
      },
      {
        id: "ach-3",
        label: "Distributed Architecture & Inter-Service Resiliency",
        description:
          "Implemented resilient inter-service communication protocols with circuit breaking, retry policies, and structured API contracts to prevent cascading failures in production.",
      },
      {
        id: "ach-4",
        label: "Containerization & Continuous Delivery",
        description:
          "Dockerized backend microservice workloads to ensure consistent execution environments across staging and production clusters, integrating automated container checks into CI/CD pipelines.",
      },
      {
        id: "ach-5",
        label: "Code Quality & Rigorous Testing",
        description:
          "Maintained high test coverage across core business logic using JUnit 5 and Mockito, ensuring reliable regression-free releases for enterprise client deliverables.",
      },
    ],
  };

  return (
    <section id="experience" className="py-20 relative border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="space-y-2 mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-amber-400">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career Trajectory</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Professional Experience
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base max-w-2xl">
            Driving backend scalability, microservices architecture, and enterprise API performance.
          </p>
        </div>

        {/* Experience Timeline Card */}
        <div className="relative rounded-2xl bg-[#141419]/90 border border-white/[0.08] p-6 sm:p-8 lg:p-10 shadow-card-glow hover:border-white/[0.15] transition-all">
          {/* Top Bar with Role & Company */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2">
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  {experienceDetails.role}
                </h3>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-amber-500/10 text-amber-300 border border-amber-500/20">
                  C1 Grade
                </span>
              </div>
              <div className="text-base font-semibold text-zinc-300">
                {experienceDetails.company}
              </div>
              <div className="text-xs text-zinc-400">
                {experienceDetails.division}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-zinc-400 sm:text-right">
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.06]">
                <Calendar className="w-3.5 h-3.5 text-amber-400" />
                <span>{experienceDetails.period}</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.06]">
                <MapPin className="w-3.5 h-3.5 text-zinc-400" />
                <span>{experienceDetails.location}</span>
              </div>
            </div>
          </div>

          {/* Structured Key Achievements */}
          <div className="pt-6 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400">
              Key Contributions & Engineering Responsibilities
            </h4>

            <div className="grid gap-3.5">
              {experienceDetails.achievements.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-[#18181F]/70 border border-white/[0.04] hover:border-white/[0.09] transition-colors"
                >
                  <CheckCircle2 className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                  <div className="space-y-1">
                    <span className="text-sm font-semibold text-zinc-200 block">
                      {item.label}
                    </span>
                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack Associated */}
          <div className="pt-6 mt-6 border-t border-white/[0.08] flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono text-zinc-400 mr-2">
              Stack Utilized:
            </span>
            {experienceDetails.skills.map((skill) => (
              <span
                key={skill}
                className="px-2.5 py-1 rounded-md text-xs font-mono bg-white/[0.04] text-zinc-300 border border-white/[0.06]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
