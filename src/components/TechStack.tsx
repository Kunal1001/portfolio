import {
  Layers,
  Server,
  Database,
  Cloud,
  CheckCircle,
  Cpu,
  GitBranch,
  Terminal,
} from "lucide-react";

export default function TechStack() {
  const stackCategories = [
    {
      title: "Backend & Frameworks",
      icon: Server,
      accent: "text-amber-400",
      description: "Enterprise Java backend architectures, microservices, and secure APIs.",
      skills: [
        { name: "Java (17 / 21)", highlight: true },
        { name: "Spring Boot", highlight: true },
        { name: "Microservices", highlight: true },
        { name: "RESTful APIs", highlight: true },
        { name: "Spring Cloud", highlight: false },
        { name: "Spring Security", highlight: false },
        { name: "Hibernate / JPA", highlight: false },
        { name: "System Design", highlight: true },
      ],
    },
    {
      title: "Databases & Messaging",
      icon: Database,
      accent: "text-emerald-400",
      description: "ACID compliance, schema modeling, query tuning, and caching.",
      skills: [
        { name: "PostgreSQL", highlight: true },
        { name: "SQL Optimization", highlight: true },
        { name: "Indexing & Tuning", highlight: true },
        { name: "Redis Caching", highlight: false },
        { name: "Liquibase / Flyway", highlight: false },
        { name: "Connection Pooling (HikariCP)", highlight: false },
        { name: "Event & Message Queues", highlight: false },
        { name: "Relational Modeling", highlight: false },
      ],
    },
    {
      title: "Cloud, DevOps & Tooling",
      icon: Cloud,
      accent: "text-blue-400",
      description: "Containerization, version control, build tools, and automated testing.",
      skills: [
        { name: "Docker", highlight: true },
        { name: "Git & GitHub", highlight: true },
        { name: "Maven / Gradle", highlight: false },
        { name: "CI/CD Workflows", highlight: false },
        { name: "Linux / Shell", highlight: false },
        { name: "Postman", highlight: false },
        { name: "JUnit 5", highlight: true },
        { name: "Mockito", highlight: true },
      ],
    },
  ];

  const engineeringPrinciples = [
    "High-Throughput RESTful Architecture",
    "Domain-Driven Design (DDD)",
    "Database Query Optimization & Indexing",
    "Fault Tolerance & Circuit Breaking",
    "Comprehensive Unit & Integration Testing",
    "Zero-Downtime Microservice Deployment",
  ];

  return (
    <section id="stack" className="py-20 relative border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="space-y-2 mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-amber-400">
            <Layers className="w-3.5 h-3.5" />
            <span>Technical Arsenal</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Core Stack & Capabilities
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base max-w-2xl">
            A battle-tested stack honed for resilient enterprise workloads, high concurrency, and data integrity.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stackCategories.map((category) => {
            const Icon = category.icon;
            return (
              <div
                key={category.title}
                className="rounded-2xl bg-[#141419]/90 border border-white/[0.08] p-6 sm:p-7 flex flex-col justify-between hover:border-white/[0.16] hover:shadow-card-glow transition-all group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center">
                      <Icon className={`w-5 h-5 ${category.accent}`} />
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                      Tier 1 Stack
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2">
                    {category.title}
                  </h3>
                  <p className="text-xs text-zinc-400 mb-6 leading-relaxed">
                    {category.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/[0.06]">
                  {category.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-colors ${
                        skill.highlight
                          ? "bg-amber-500/10 text-amber-300 border border-amber-500/30 font-semibold"
                          : "bg-white/[0.04] text-zinc-300 border border-white/[0.06] hover:border-white/20"
                      }`}
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Wide Engineering Principles Card */}
        <div className="mt-6 rounded-2xl bg-gradient-to-r from-[#141419] via-[#16161E] to-[#141419] border border-white/[0.08] p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-1 max-w-md">
              <div className="flex items-center gap-2 text-xs font-mono text-amber-400">
                <Cpu className="w-4 h-4" />
                <span>ARCHITECTURAL PHILOSOPHY</span>
              </div>
              <h4 className="text-xl font-bold text-white">
                Enterprise Engineering Standards
              </h4>
              <p className="text-xs text-zinc-400">
                Building backends prioritizing correctness, performance profiling, and maintainability.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1 lg:max-w-2xl">
              {engineeringPrinciples.map((principle) => (
                <div
                  key={principle}
                  className="flex items-center gap-2.5 text-xs text-zinc-300 bg-white/[0.02] border border-white/[0.04] px-3 py-2 rounded-lg"
                >
                  <CheckCircle className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                  <span>{principle}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
