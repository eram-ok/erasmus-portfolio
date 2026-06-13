import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";

const profile = {
  name: "ERASMUS OKIROR",
  title: "Computer Science Student | Aspiring Cybersecurity Engineer | Full-Stack Developer",
  location: "Kampala, Uganda",
  email: "erasmuscruise@gmail.com",
  phone: "+256 782 234 020",
  github: "https://github.com/eram-ok",
  linkedin: "https://www.linkedin.com/in/erasmus-okiror-10a5391b0/",
  x: "https://x.com/eram_ok",
  instagram: "https://www.instagram.com/e.r.a.m_ok/",
  cv: "#",
};

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const skills = [
  {
    category: "Programming",
    icon: "code",
    items: ["Python", "Java", "C++", "JavaScript", "SQL"],
  },
  {
    category: "Web Development",
    icon: "code",
    items: ["HTML", "CSS", "React", "Tailwind", "Laravel"],
  },
  {
    category: "Cybersecurity",
    icon: "shield",
    items: ["Kali Linux", "Wireshark", "Nmap", "Burp Suite", "Basic Hardening"],
  },
  {
    category: "Networking & Systems",
    icon: "wifi",
    items: ["MikroTik", "Linux", "VirtualBox", "Windows Server", "LAN Setup"],
  },
];

const projects = [
  {
    title: "RouterWatch Pro",
    type: "Network Monitoring SaaS",
    description:
      "A monitoring system concept for small ISPs using MikroTik gateways, AP chains, router health checks, client counts, and alerting.",
    stack: ["Python", "MikroTik", "SSH", "HTML", "JavaScript"],
    github: "#",
    demo: "#",
  },
  {
    title: "MamaCare Maternal Health System",
    type: "Health Technology Prototype",
    description:
      "A maternal healthcare management prototype for ANC booking, risk detection, reminders, emergency support, and health-worker dashboards.",
    stack: ["React", "UI/UX", "HealthTech", "Data Flow"],
    github: "#",
    demo: "#",
  },
  {
    title: "ISP Billing Platform Blueprint",
    type: "Multi-Tenant SaaS Design",
    description:
      "A technical blueprint for hotspot billing, tenant dashboards, mobile money payments, customer portals, and router provisioning.",
    stack: ["Laravel", "MySQL", "Redis", "RouterOS API"],
    github: "#",
    demo: "#",
  },
  {
    title: "Hardware Repair & Maintenance Labs",
    type: "Academic Practical Work",
    description:
      "Hands-on system unit disassembly, OS installation, diagnostics, BIOS/POST checks, user management, networking, and remote support.",
    stack: ["Windows", "Ubuntu", "BIOS", "Networking"],
    github: "#",
    demo: "#",
  },
];

const experience = [
  {
    title: "BSc Computer Science Student",
    place: "Uganda Christian University",
    period: "Current",
    details:
      "Building practical knowledge in programming, networking, databases, hardware maintenance, systems design, and software engineering.",
  },
  {
    title: "Small ISP / Hotspot Operator",
    place: "Local Network Operations",
    period: "Practical Field Work",
    details:
      "Working with MikroTik routers, access point chains, hotspot billing concepts, device monitoring, and network troubleshooting.",
  },
  {
    title: "Technical Project Builder",
    place: "Academic and Personal Projects",
    period: "Ongoing",
    details:
      "Creating prototypes and technical reports around health systems, network monitoring, ISP billing, and web-based platforms.",
  },
];

const certifications = [
  "Networking Practical Labs",
  "Hardware Repair & Maintenance Workshop",
  "Cybersecurity Self-Learning Labs",
  "Web Development Projects",
];

const services = [
  "Website Development",
  "IT Support & Troubleshooting",
  "Network Setup Support",
  "Student System Prototypes",
  "Basic Security Audits",
  "Technical Documentation",
];

function validatePortfolioData(data) {
  const errors = [];

  if (!data.profile.name.trim()) errors.push("Profile name is required.");
  if (!data.profile.email.includes("@")) errors.push("A valid email address is required.");
  if (data.navLinks.length < 4) errors.push("Navigation should contain at least four links.");
  if (data.skills.length < 1) errors.push("At least one skill category is required.");
  if (data.projects.length < 1) errors.push("At least one project is required.");

  data.navLinks.forEach((link) => {
    if (!link.label || !link.href?.startsWith("#")) {
      errors.push(`Invalid navigation link: ${JSON.stringify(link)}`);
    }
  });

  data.projects.forEach((project) => {
    if (!project.title || !project.description || !Array.isArray(project.stack)) {
      errors.push(`Invalid project item: ${JSON.stringify(project)}`);
    }
  });

  return {
    passed: errors.length === 0,
    errors,
  };
}

function runPortfolioSelfTests() {
  const result = validatePortfolioData({ profile, navLinks, skills, projects });

  if (!result.passed) {
    console.error("Portfolio data test failed:", result.errors);
  }

  return result;
}

function Icon({ name, size = 24, className = "", strokeWidth = 2 }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className,
    "aria-hidden": "true",
  };

  const icons = {
    github: (
      <svg {...common} viewBox="0 0 24 24" fill="currentColor" stroke="none">
        <path d="M12 .5A12 12 0 0 0 8.2 23.9c.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.4-4-1.4-.5-1.3-1.2-1.6-1.2-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 .1.6 2.5 3.4 1.8.1-.7.4-1.2.7-1.5-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.2 11.2 0 0 1 6 0C17.1 6.4 18.1 6.7 18.1 6.7c.6 1.6.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z" />
      </svg>
    ),
    linkedin: (
      <svg {...common} viewBox="0 0 24 24" fill="currentColor" stroke="none">
        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.34V8.98h3.42v1.57h.05a3.75 3.75 0 0 1 3.37-1.85c3.61 0 4.27 2.38 4.27 5.47v6.28ZM5.33 7.41a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.78 13.04H3.55V8.98h3.56v11.47ZM22.23 0H1.76C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.76 24h20.47c.97 0 1.77-.77 1.77-1.72V1.72C24 .77 23.2 0 22.23 0Z" />
      </svg>
    ),
    mail: (
      <svg {...common}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    ),
    phone: (
      <svg {...common}>
        <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7A2 2 0 0 1 22 16.9Z" />
      </svg>
    ),
    external: (
      <svg {...common}>
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
        <path d="M15 3h6v6" />
        <path d="m10 14 11-11" />
      </svg>
    ),
    download: (
      <svg {...common}>
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <path d="M7 10l5 5 5-5" />
        <path d="M12 15V3" />
      </svg>
    ),
    shield: (
      <svg {...common}>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
    code: (
      <svg {...common}>
        <path d="m16 18 6-6-6-6" />
        <path d="m8 6-6 6 6 6" />
      </svg>
    ),
    server: (
      <svg {...common}>
        <rect x="3" y="4" width="18" height="8" rx="2" />
        <rect x="3" y="12" width="18" height="8" rx="2" />
        <path d="M7 8h.01" />
        <path d="M7 16h.01" />
      </svg>
    ),
    wifi: (
      <svg {...common}>
        <path d="M5 13a10 10 0 0 1 14 0" />
        <path d="M8.5 16.5a5 5 0 0 1 7 0" />
        <path d="M2 9a15 15 0 0 1 20 0" />
        <path d="M12 20h.01" />
      </svg>
    ),
    graduation: (
      <svg {...common}>
        <path d="m22 10-10-5-10 5 10 5 10-5Z" />
        <path d="M6 12v5c3 2 9 2 12 0v-5" />
      </svg>
    ),
    briefcase: (
      <svg {...common}>
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
        <path d="M2 12h20" />
      </svg>
    ),
    award: (
      <svg {...common}>
        <circle cx="12" cy="8" r="6" />
        <path d="M15.5 13 17 22l-5-3-5 3 1.5-9" />
      </svg>
    ),
    menu: (
      <svg {...common}>
        <path d="M4 6h16" />
        <path d="M4 12h16" />
        <path d="M4 18h16" />
      </svg>
    ),
    x: (
      <svg {...common}>
        <path d="M18 6 6 18" />
        <path d="m6 6 12 12" />
      </svg>
    ),
    arrowRight: (
      <svg {...common}>
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
      </svg>
    ),
    mapPin: (
      <svg {...common}>
        <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  };

  return icons[name] || icons.code;
}

function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">{eyebrow}</p>
      <h2 className="text-3xl font-bold text-white md:text-4xl">{title}</h2>
      {subtitle && <p className="mt-4 text-base leading-7 text-slate-300">{subtitle}</p>}
    </div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <a href="#home" className="flex items-center gap-2 text-lg font-bold text-white">
          <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-cyan-400 text-slate-950">EO</span>
          <span>Erasmus.dev</span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-medium text-slate-300 transition hover:text-cyan-300">
              {link.label}
            </a>
          ))}
          <a href={profile.cv} className="rounded-full border border-cyan-400/60 px-4 py-2 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-400 hover:text-slate-950">
            Resume
          </a>
        </div>

        <button className="text-white md:hidden" onClick={() => setOpen(!open)} aria-label="Open menu">
          <Icon name={open ? "x" : "menu"} />
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-slate-950 px-5 pb-5 md:hidden">
          <div className="flex flex-col gap-4 pt-4">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="text-sm font-medium text-slate-300">
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-slate-950 px-5 pt-32 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.22),transparent_30%),radial-gradient(circle_at_left,rgba(59,130,246,0.18),transparent_35%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:48px_48px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
            <Icon name="shield" size={16} /> Available for internships, collaborations, and freelance work
          </div>
          <h1 className="text-4xl font-black leading-tight md:text-6xl">
            Hi, I’m <span className="text-cyan-300">{profile.name}</span>.
            <br /> I build secure, useful digital systems.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">{profile.title}. I focus on practical software, network systems, cybersecurity learning, and solutions that solve real local problems.</p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a href="#projects" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-cyan-400 px-6 py-3 font-bold text-slate-950 shadow-lg shadow-cyan-400/20 transition hover:-translate-y-1 hover:bg-cyan-300">
              View Projects <Icon name="arrowRight" size={18} />
            </a>
            <a href={profile.cv} className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/20 px-6 py-3 font-bold text-white transition hover:-translate-y-1 hover:border-cyan-300 hover:text-cyan-300">
              Download CV <Icon name="download" size={18} />
            </a>
          </div>

          <div className="mt-8 flex items-center gap-4 text-slate-300">
            <a href={profile.github} className="transition hover:text-cyan-300" aria-label="GitHub"><Icon name="github" /></a>
            <a href={profile.linkedin} className="transition hover:text-cyan-300" aria-label="LinkedIn"><Icon name="linkedin" /></a>
            <a href={`mailto:${profile.email}`} className="transition hover:text-cyan-300" aria-label="Email"><Icon name="mail" /></a>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }} className="relative">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-5 shadow-2xl backdrop-blur-xl">
            <div className="rounded-[1.5rem] border border-cyan-400/20 bg-slate-900 p-5">
              <div className="mb-4 flex gap-2">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-green-400" />
              </div>
              <pre className="overflow-hidden whitespace-pre-wrap text-sm leading-7 text-slate-200">
{`> whoami\n${profile.name}\n\n> focus\nCybersecurity • Web Development • Networking\n\n> current_projects\nRouterWatch Pro\nMamaCare Health System\nISP Billing Platform\n\n> status\nBuilding. Learning. Improving.`}
              </pre>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="bg-slate-900 px-5 py-24">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1fr_1.2fr]">
        <div className="rounded-[2rem] border border-white/10 bg-slate-950 p-8">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">About Me</p>
          <h2 className="mt-4 text-3xl font-bold text-white">A student developer with a practical systems mindset.</h2>
          <div className="mt-8 grid gap-4">
            <div className="flex items-center gap-3 text-slate-300"><Icon name="mapPin" className="text-cyan-300" size={20} /> {profile.location}</div>
            <div className="flex items-center gap-3 text-slate-300"><Icon name="graduation" className="text-cyan-300" size={20} /> Uganda Christian University</div>
            <div className="flex items-center gap-3 text-slate-300"><Icon name="briefcase" className="text-cyan-300" size={20} /> Open to internships and collaborations</div>
          </div>
        </div>

        <div className="space-y-5 text-base leading-8 text-slate-300">
          <p>
            I am a Computer Science student interested in cybersecurity, full-stack development, networking, and real-world systems. My work combines classroom knowledge with practical projects such as network monitoring, healthcare prototypes, hardware maintenance labs, and ISP support tools.
          </p>
          <p>
            I enjoy building solutions that are clear, functional, and useful. My current direction is to grow into a strong cybersecurity and software engineering professional who can design secure systems, troubleshoot infrastructure, and build platforms that solve local problems.
          </p>
          <div className="grid gap-4 pt-4 sm:grid-cols-3">
            {["4+ Major Projects", "Cybersecurity Focus", "Network Systems"].map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center font-bold text-white">
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="bg-slate-950 px-5 py-24">
      <SectionHeader eyebrow="Skills" title="Technical Areas" subtitle="Grouped skills make the portfolio easier to scan and show technical credibility clearly." />
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-4">
        {skills.map((group) => (
          <motion.div whileHover={{ y: -8 }} key={group.category} className="rounded-[2rem] border border-white/10 bg-slate-900 p-6 shadow-xl">
            <Icon name={group.icon} className="mb-5 text-cyan-300" size={32} />
            <h3 className="mb-4 text-xl font-bold text-white">{group.category}</h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span key={item} className="rounded-full bg-cyan-400/10 px-3 py-1 text-sm text-cyan-200">
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="bg-slate-900 px-5 py-24">
      <SectionHeader eyebrow="Projects" title="Featured Work" subtitle="A strong portfolio should show a few serious projects with clear descriptions, technologies, and links." />
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <motion.article whileHover={{ y: -8 }} key={project.title} className="rounded-[2rem] border border-white/10 bg-slate-950 p-6 shadow-xl">
            <div className="mb-5 flex h-48 items-center justify-center rounded-[1.5rem] border border-cyan-400/20 bg-gradient-to-br from-cyan-400/20 to-blue-600/10">
              <Icon name="server" className="text-cyan-300" size={56} />
            </div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">{project.type}</p>
            <h3 className="mt-3 text-2xl font-bold text-white">{project.title}</h3>
            <p className="mt-3 leading-7 text-slate-300">{project.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span key={tech} className="rounded-full bg-white/10 px-3 py-1 text-sm text-slate-200">{tech}</span>
              ))}
            </div>
            <div className="mt-6 flex gap-4">
              <a href={project.github} className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-cyan-200"><Icon name="github" size={17} /> Code</a>
              <a href={project.demo} className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-cyan-200"><Icon name="external" size={17} /> Demo</a>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="bg-slate-950 px-5 py-24">
      <SectionHeader eyebrow="Journey" title="Education & Experience" subtitle="A timeline helps show your growth even before formal employment experience." />
      <div className="mx-auto max-w-4xl space-y-6">
        {experience.map((item) => (
          <div key={item.title} className="relative rounded-[2rem] border border-white/10 bg-slate-900 p-6">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-xl font-bold text-white">{item.title}</h3>
              <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-sm text-cyan-200">{item.period}</span>
            </div>
            <p className="font-semibold text-cyan-300">{item.place}</p>
            <p className="mt-3 leading-7 text-slate-300">{item.details}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Certifications() {
  return (
    <section className="bg-slate-900 px-5 py-24">
      <SectionHeader eyebrow="Proof" title="Certifications & Achievements" subtitle="Add real certificates, workshops, badges, hackathons, and awards here as you collect them." />
      <div className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {certifications.map((cert) => (
          <div key={cert} className="rounded-[2rem] border border-white/10 bg-slate-950 p-6 text-center">
            <Icon name="award" className="mx-auto mb-4 text-cyan-300" size={34} />
            <h3 className="font-bold text-white">{cert}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="bg-slate-950 px-5 py-24">
      <SectionHeader eyebrow="Services" title="What I Can Help With" subtitle="This section is useful if you want internships, freelance work, or local clients." />
      <div className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <div key={service} className="rounded-[2rem] border border-white/10 bg-slate-900 p-6 text-white transition hover:border-cyan-400/50">
            <Icon name="shield" className="mb-4 text-cyan-300" />
            <h3 className="text-lg font-bold">{service}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="bg-slate-900 px-5 py-24">
      <SectionHeader eyebrow="Contact" title="Let’s Build Something Useful" subtitle="Use this section for internships, collaborations, freelance work, and technical conversations." />
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
        <div className="rounded-[2rem] border border-white/10 bg-slate-950 p-8">
          <h3 className="text-2xl font-bold text-white">Contact Details</h3>
          <div className="mt-6 space-y-4 text-slate-300">
            <a href={`mailto:${profile.email}`} className="flex items-center gap-3 hover:text-cyan-300"><Icon name="mail" className="text-cyan-300" /> {profile.email}</a>
            <a href={`tel:${profile.phone}`} className="flex items-center gap-3 hover:text-cyan-300"><Icon name="phone" className="text-cyan-300" /> {profile.phone}</a>
            <a href={profile.github} className="flex items-center gap-3 hover:text-cyan-300"><Icon name="github" className="text-cyan-300" /> GitHub</a>
            <a href={profile.linkedin} className="flex items-center gap-3 hover:text-cyan-300"><Icon name="linkedin" className="text-cyan-300" /> LinkedIn</a>
          </div>
        </div>

        <form className="rounded-[2rem] border border-white/10 bg-slate-950 p-8">
          <div className="grid gap-4">
            <input className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400" placeholder="Your name" />
            <input className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400" placeholder="Your email" type="email" />
            <textarea className="min-h-36 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400" placeholder="Your message" />
            <button type="button" className="rounded-2xl bg-cyan-400 px-6 py-3 font-bold text-slate-950 transition hover:bg-cyan-300">
              Send Message
            </button>
          </div>
          <p className="mt-4 text-sm text-slate-400">Note: connect this form to Formspree, EmailJS, Netlify Forms, or your backend before deployment.</p>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950 px-5 py-8 text-center text-slate-400">
      <p className="font-semibold text-white">Building secure and scalable digital solutions.</p>
      <p className="mt-2 text-sm">© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
    </footer>
  );
}

export default function PortfolioWebsite() {
  const selfTest = useMemo(() => runPortfolioSelfTests(), []);

  return (
    <main className="min-h-screen scroll-smooth bg-slate-950 font-sans" data-tests-passed={selfTest.passed ? "true" : "false"}>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Certifications />
      <Services />
      <Contact />
      <Footer />
    </main>
  );
}
