"use client";

import React, { useState, useEffect, ReactNode } from "react";
import {
  Moon, Sun, ExternalLink, Smartphone, Globe, Server, Mail, CreditCard,
  Layout, School, Factory, MessageCircle, Code, Layers, Github, Linkedin,
  Twitter, Instagram, Download, Zap, PenTool, CheckCircle2, Circle, Wrench,
  FileText, ArrowUpRight, ArrowRight, Check, Search, Users, Sparkles,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

type ProjectKind = "wordpress" | "mobile";

interface Project {
  name: string;
  image: string;
  weblink: string;
  category: string;
  tech: string;
  kind: ProjectKind;
  domain?: string;
  installs?: string;
}

interface FeaturedWebApp {
  name: string;
  domain: string;
  image: string;
  weblink: string;
  category: string;
  tech: string;
  screenshots: string[];
}

interface ERPProject {
  title: string;
  icon: ReactNode;
  description: string;
  features: string[];
  price: string;
}

interface PricingOption {
  id: string;
  icon: ReactNode;
  label: string;
  detail: string;
  price: number;
  required?: boolean;
}

interface ClientSite {
  name: string;
  url: string;
}

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const WHATSAPP_NUMBER = "919496672190";

const PROJECTS: Project[] = [
  // WordPress
  { kind: "wordpress", name: "Circle Elevators", domain: "circleelavators.com", image: "/assets/website/circle-elevators.png", weblink: "https://circleelevators.com/", category: "Corporate Website", tech: "WordPress + Elementor" },
  { kind: "wordpress", name: "Paalana", domain: "paalana.in", image: "/assets/website/paalana.png", weblink: "https://paalana.in/", category: "Hospital Website", tech: "WordPress + Elementor" },
  { kind: "wordpress", name: "Tanva Ayurveda", domain: "tanvaayurveda.com", image: "/assets/website/tanva-ayurveda.png", weblink: "https://tanvaayurveda.com/", category: "Ayurvedic Website", tech: "WordPress + Elementor" },
  { kind: "wordpress", name: "Byts Interior", domain: "bytsinterior.com", image: "/assets/website/byts-interiors.png", weblink: "https://bytsinterior.com/", category: "Interior Design", tech: "WordPress + Elementor" },
  { kind: "wordpress", name: "Jimoffset Printers", domain: "jimoffsetprinters.in", image: "/assets/website/jimoffset.png", weblink: "https://jimoffsetprinters.in/", category: "Printing Press", tech: "WordPress + Elementor" },
  { kind: "wordpress", name: "Deluxe Bifolds", domain: "deluxebifolds.co.uk", image: "/assets/website/deluxe-bifolds.png", weblink: "https://deluxebifolds.co.uk/", category: "Bi-Folds", tech: "WordPress + Elementor" },
  { kind: "wordpress", name: "Skepskew", domain: "skepskew.com", image: "/assets/website/skepskew.png", weblink: "https://skepskew.com/", category: "Digital Marketing", tech: "WordPress + Elementor" },
  { kind: "wordpress", name: "Campfinder", domain: "campfinder.in", image: "/assets/website/campfinder.png", weblink: "https://campfinder.in/", category: "Travel", tech: "WordPress + Elementor" },
  // Mobile
  { kind: "mobile", name: "StockEx", image: "/assets/flutter-app/stockex.png", installs: "50K+", weblink: "https://play.google.com/store/apps/details?id=com.btechtraders.btechtraders", category: "Stock Trading", tech: "Flutter + Firebase" },
  { kind: "mobile", name: "OptionXi", image: "/assets/flutter-app/optionxi.png", installs: "4K+", weblink: "https://play.google.com/store/apps/details?id=com.optionxi.app", category: "Options Analytics", tech: "Flutter + Supabase + Python" },
  { kind: "mobile", name: "Benchmate", image: "/assets/flutter-app/benchmateapp.png", installs: "10K+", weblink: "https://play.google.com/store/apps/details?id=com.studentscafe.benchmate", category: "Education", tech: "Flutter + Firebase" },
  { kind: "mobile", name: "KCYM App", image: "/assets/flutter-app/kcymapp.png", installs: "4K+", weblink: "https://play.google.com/store/apps/details?id=com.kcym.kcym", category: "Utility", tech: "Flutter + Firebase" },
];

const FEATURED_WEBAPP: FeaturedWebApp = {
  name: "OptionXi Dashboard",
  domain: "app.optionxi.com",
  image: "/assets/optionxi-web.png",
  weblink: "https://app.optionxi.com",
  category: "Analytics Platform",
  tech: "Next.js + Python Backend",
  screenshots: [
    "/assets/web-app/webapp-optionxi-ss1.png",
    "/assets/web-app/webapp-optionxi-ss2.png",
  ],
};

const ERP_PRICE = "4,000";

const ERP_SOLUTIONS: ERPProject[] = [
  {
    title: "Campus ERP",
    icon: <School className="h-5 w-5" />,
    description: "Complete management for schools and colleges, from admissions to fee collection.",
    features: ["Student Management", "Attendance Tracking", "Fee Collection", "Reports & Analytics"],
    price: ERP_PRICE,
  },
  {
    title: "Manufacturing ERP",
    icon: <Factory className="h-5 w-5" />,
    description: "Inventory, production and supply chain tracking with a real-time dashboard and notifications.",
    features: ["Inventory Control", "Production Planning", "Supply Chain", "Quality Management"],
    price: ERP_PRICE,
  },
];

const CLIENT_SITES: ClientSite[] = [
  { name: "Skepskew", url: "https://skepskew.com" },
  { name: "Dubai Docs", url: "https://dubaidocs.com/" },
  { name: "Aloe International", url: "https://aloeinternational.com" },
  { name: "Circle Elevators", url: "https://circleelevators.com" },
  { name: "Migstaffing", url: "https://migstaffing.com" },
  { name: "Paalana Hospital", url: "https://paalana.in" },
  { name: "Tanva Ayurveda", url: "https://tanvaayurveda.com" },
  { name: "KCYM Palakkad", url: "https://kcymdioceseofpalghat.in" },
  { name: "Heerachal", url: "https://heeraachal.in" },
  { name: "Campfinder", url: "https://campfinder.in" },
  { name: "Sinai Renewal Centre", url: "https://sinairenewalcentre.org/" },
  { name: "Sanjo College", url: "https://sanjocollegeofnursing.org/" },
  { name: "Deivadan", url: "https://deivadan.org/" },
  { name: "Home for Aged", url: "https://homefortheaged.org/" },
];

const STATS = [
  { value: "60K+", label: "App installs" },
  { value: "15+", label: "Client websites" },
  { value: "4", label: "Apps on Play Store" },
  { value: "2", label: "ERP products" },
];

const SERVICES = [
  { icon: <Globe className="h-5 w-5" />, title: "Websites", text: "Fast, SEO-ready WordPress sites built with Elementor." },
  { icon: <Smartphone className="h-5 w-5" />, title: "Mobile Apps", text: "Flutter apps for Android with Firebase or Supabase backends." },
  { icon: <Code className="h-5 w-5" />, title: "Web Apps", text: "Next.js dashboards and platforms with Python services." },
  { icon: <Layers className="h-5 w-5" />, title: "ERP Systems", text: "Campus and manufacturing ERP, ready to roll out." },
];

/* ------------------------------------------------------------------ */
/*  Shared bits                                                        */
/* ------------------------------------------------------------------ */

const container = "mx-auto w-full max-w-6xl px-5 sm:px-8";

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="mb-12 max-w-2xl">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-400">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
        {title}
      </h2>
      {text && <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">{text}</p>}
    </div>
  );
}

const placeholder = (name: string) =>
  `https://via.placeholder.com/800x500/18181b/ffffff?text=${encodeURIComponent(name)}`;

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function Portfolio() {
  const [darkMode, setDarkMode] = useState(false);

  // Initial theme: saved choice, else system preference
  useEffect(() => {
    try {
      const saved = localStorage.getItem("theme");
      if (saved) setDarkMode(saved === "dark");
      else setDarkMode(window.matchMedia("(prefers-color-scheme: dark)").matches);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    try {
      localStorage.setItem("theme", darkMode ? "dark" : "light");
    } catch {
      /* ignore */
    }
  }, [darkMode]);

  const handleWhatsAppContact = (type: string, total?: number, selectedItems?: string[]) => {
    let message = "";
    switch (type) {
      case "wordpress":
        if (total && selectedItems && selectedItems.length > 0) {
          const itemsList = selectedItems.map((i) => `• ${i}`).join("\n");
          message = `Hi! I'm interested in the WordPress Web Development package.\n\n*Selected options:*\n${itemsList}\n\n*Total: ₹${total.toLocaleString()}*\n\nI'd like to discuss my requirements.`;
        } else {
          message = `Hi! I'm interested in the WordPress Web Development package. I'd like to discuss my requirements.`;
        }
        break;
      case "android":
        message = `Hi! I'm interested in Android App Development (₹2,000/screen). I have a project in mind.`;
        break;
      case "nextjs":
        message = `Hi! I'm interested in Next.js WebApp Development (₹2,000/screen). Let's discuss my project.`;
        break;
      case "campus-erp":
        message = `Hi! I'm interested in the Campus ERP solution (₹${ERP_PRICE}/month). I'd like to know more about the features.`;
        break;
      case "manufacturing-erp":
        message = `Hi! I'm interested in the Manufacturing ERP solution (₹${ERP_PRICE}/month). Can we discuss implementation details?`;
        break;
      case "general":
        message = `Hi! I came across your portfolio and would like to discuss a project.`;
        break;
      default:
        message = `Hi! I'm interested in your development services.`;
    }
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank");
  };

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="min-h-screen bg-white text-zinc-900 antialiased transition-colors duration-300 dark:bg-zinc-950 dark:text-zinc-100">
      <Navbar
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode((d) => !d)}
        onContact={() => handleWhatsAppContact("general")}
        onNavigate={scrollTo}
      />

      <main>
        <Hero onNavigate={scrollTo} onContact={() => handleWhatsAppContact("general")} />
        <Services />
        <WorkSection />
        <PricingSection onContact={handleWhatsAppContact} />
        <ERPSection onContact={handleWhatsAppContact} />
        <ClientShowcase sites={CLIENT_SITES} />
        <CTA onContact={() => handleWhatsAppContact("general")} />
      </main>

      <Footer onContact={() => handleWhatsAppContact("general")} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Navbar                                                             */
/* ------------------------------------------------------------------ */

function Navbar({
  darkMode, onToggleTheme, onContact, onNavigate,
}: {
  darkMode: boolean;
  onToggleTheme: () => void;
  onContact: () => void;
  onNavigate: (id: string) => void;
}) {
  const links = [
    { id: "work", label: "Work" },
    { id: "pricing", label: "Pricing" },
    { id: "erp", label: "ERP" },
    { id: "clients", label: "Clients" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/70 bg-white/75 backdrop-blur-xl dark:border-zinc-800/70 dark:bg-zinc-950/75">
      <div className={`${container} flex h-16 items-center justify-between`}>
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 text-sm font-bold text-white dark:bg-white dark:text-zinc-900">
            Xi
          </span>
          <span className="text-[15px] font-semibold tracking-tight">Dev OptionXi</span>
        </button>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => onNavigate(l.id)}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white"
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900"
          >
            {darkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            onClick={onContact}
            className="flex h-9 items-center gap-2 rounded-lg bg-zinc-900 px-4 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            <MessageCircle size={15} />
            <span className="hidden sm:inline">Let&apos;s talk</span>
          </button>
        </div>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/*  Hero                                                               */
/* ------------------------------------------------------------------ */

function Hero({ onNavigate, onContact }: { onNavigate: (id: string) => void; onContact: () => void }) {
  return (
    <section className="relative overflow-hidden">
      {/* Background: soft grid + glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.5] dark:opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgb(161 161 170 / 0.18) 1px, transparent 1px), linear-gradient(to bottom, rgb(161 161 170 / 0.18) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse 70% 60% at 50% 0%, black 40%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 0%, black 40%, transparent 100%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[-12rem] h-[28rem] w-[44rem] -translate-x-1/2 rounded-full bg-indigo-500/20 blur-[120px] dark:bg-indigo-500/15"
      />

      <div className={`${container} relative pb-20 pt-20 sm:pb-28 sm:pt-28`}>
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/70 px-3.5 py-1.5 text-xs font-medium text-zinc-600 backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-400">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Available for new projects
          </div>

          <h1 className="text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl">
            Websites, apps and ERP systems{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-violet-500 bg-clip-text text-transparent dark:from-indigo-400 dark:to-violet-400">
              built to scale.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            Full-stack development with Flutter, Next.js, Python and WordPress. Clear pricing,
            quick delivery and products already used by tens of thousands of people.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              onClick={() => onNavigate("work")}
              className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-zinc-900 px-7 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200 sm:w-auto"
            >
              View projects
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </button>
            <button
              onClick={onContact}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-zinc-300 px-7 text-sm font-medium transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900 sm:w-auto"
            >
              <MessageCircle size={16} />
              Chat on WhatsApp
            </button>
          </div>
        </div>

        {/* Stats */}
        <dl className="mx-auto mt-20 grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-200 dark:border-zinc-800 dark:bg-zinc-800 sm:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="bg-white px-6 py-6 text-center dark:bg-zinc-950">
              <dt className="order-2 mt-1 text-xs text-zinc-500 dark:text-zinc-400">{s.label}</dt>
              <dd className="text-3xl font-semibold tracking-tight">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Services                                                           */
/* ------------------------------------------------------------------ */

function Services() {
  return (
    <section className="border-y border-zinc-200 bg-zinc-50 py-20 dark:border-zinc-900 dark:bg-zinc-900/30">
      <div className={container}>
        <SectionHeading
          eyebrow="What I build"
          title="One developer, the whole stack"
          text="From a simple business website to a production trading app, everything is designed, built and deployed end to end."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s) => (
            <div
              key={s.title}
              className="rounded-2xl border border-zinc-200 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-lg hover:shadow-zinc-900/5 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700"
            >
              <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                {s.icon}
              </div>
              <h3 className="font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Work                                                               */
/* ------------------------------------------------------------------ */

function WorkSection() {
  const [filter, setFilter] = useState<"all" | ProjectKind>("all");

  const tabs: { id: "all" | ProjectKind; label: string }[] = [
    { id: "all", label: "All" },
    { id: "wordpress", label: "Websites" },
    { id: "mobile", label: "Mobile apps" },
  ];

  const visible = PROJECTS.filter((p) => filter === "all" || p.kind === filter);

  return (
    <section id="work" className="py-24">
      <div className={container}>
        <SectionHeading
          eyebrow="Selected work"
          title="Real products with real users"
          text="A mix of client websites and apps I've shipped, several of them live on the Play Store."
        />

        <WebAppShowcase webapp={FEATURED_WEBAPP} />

        <div className="mb-8 mt-16 flex flex-wrap items-center gap-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setFilter(t.id)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                filter === t.id
                  ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
                  : "border border-zinc-200 text-zinc-600 hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900"
              }`}
            >
              {t.label}
            </button>
          ))}
          <span className="ml-auto text-sm text-zinc-500">{visible.length} projects</span>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <ProjectCard key={p.name} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const isMobile = project.kind === "mobile";
  return (
    <a
      href={project.weblink}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-all hover:-translate-y-1 hover:border-zinc-300 hover:shadow-xl hover:shadow-zinc-900/5 dark:border-zinc-800 dark:bg-zinc-900/40 dark:hover:border-zinc-700"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-zinc-100 dark:bg-zinc-900">
        <img
          src={project.image}
          alt={project.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          onError={(e) => {
            (e.target as HTMLImageElement).src = placeholder(project.name);
          }}
        />
        {isMobile && project.installs && (
          <div className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-zinc-900 shadow-sm backdrop-blur dark:bg-zinc-950/90 dark:text-white">
            <Download size={12} className="text-emerald-600" />
            {project.installs}
          </div>
        )}
        <div className="absolute inset-0 flex items-end justify-end bg-gradient-to-t from-black/50 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-zinc-900">
            <ArrowUpRight size={16} />
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate font-semibold">{project.name}</h3>
            <p className="mt-0.5 truncate text-sm text-zinc-500 dark:text-zinc-400">
              {project.domain ?? "Google Play"}
            </p>
          </div>
          <span className="shrink-0 rounded-md bg-zinc-100 px-2 py-1 text-[11px] font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
            {project.category}
          </span>
        </div>
        <p className="mt-4 border-t border-zinc-100 pt-3 text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
          {project.tech}
        </p>
      </div>
    </a>
  );
}

function WebAppShowcase({ webapp }: { webapp: FeaturedWebApp }) {
  const [current, setCurrent] = useState(0);

  return (
    <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/40">
      <div className="grid lg:grid-cols-5">
        <div className="flex flex-col justify-center p-8 sm:p-10 lg:col-span-2">
          <span className="mb-5 inline-flex w-fit items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">
            <Sparkles size={12} /> Featured · {webapp.tech}
          </span>
          <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">{webapp.name}</h3>
          <p className="mt-1 text-sm text-zinc-500">{webapp.domain}</p>
          <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            A full {webapp.category.toLowerCase()} with a Next.js frontend and a Python backend,
            built for real-time data processing and advanced analytics.
          </p>

          <ul className="mt-6 space-y-3 text-sm">
            {[
              { i: <Zap size={16} />, t: "Real-time data updates" },
              { i: <Server size={16} />, t: "Python backend integration" },
              { i: <Users size={16} />, t: "User authentication & management" },
            ].map((f) => (
              <li key={f.t} className="flex items-center gap-3 text-zinc-700 dark:text-zinc-300">
                <span className="text-indigo-600 dark:text-indigo-400">{f.i}</span>
                {f.t}
              </li>
            ))}
          </ul>

          <a
            href={webapp.weblink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex h-11 w-fit items-center gap-2 rounded-xl bg-zinc-900 px-5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Open project <ExternalLink size={15} />
          </a>
        </div>

        <div className="border-t border-zinc-200 bg-zinc-100 p-5 dark:border-zinc-800 dark:bg-zinc-900 sm:p-8 lg:col-span-3 lg:border-l lg:border-t-0">
          <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-xl shadow-zinc-900/10 dark:border-zinc-700 dark:bg-zinc-950">
            <div className="flex items-center gap-1.5 border-b border-zinc-200 px-3.5 py-2.5 dark:border-zinc-800">
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
              <span className="ml-3 truncate rounded-md bg-zinc-100 px-3 py-0.5 text-[11px] text-zinc-500 dark:bg-zinc-900">
                {webapp.domain}
              </span>
            </div>
            <div className="aspect-video">
              <img
                src={webapp.screenshots[current] || webapp.image}
                alt={`${webapp.name} screenshot ${current + 1}`}
                className="h-full w-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = placeholder(webapp.name);
                }}
              />
            </div>
          </div>

          {webapp.screenshots.length > 1 && (
            <div className="mt-5 flex justify-center gap-2">
              {webapp.screenshots.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  aria-label={`View screenshot ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    current === i ? "w-8 bg-indigo-600" : "w-3 bg-zinc-300 dark:bg-zinc-700"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Pricing                                                            */
/* ------------------------------------------------------------------ */

function PricingSection({
  onContact,
}: {
  onContact: (type: string, total?: number, selectedItems?: string[]) => void;
}) {
  return (
    <section id="pricing" className="border-y border-zinc-200 bg-zinc-50 py-24 dark:border-zinc-900 dark:bg-zinc-900/30">
      <div className={container}>
        <SectionHeading
          eyebrow="Pricing"
          title="Simple, transparent pricing"
          text="Pick exactly what you need. No hidden fees, no surprise add-ons."
        />
        <div className="grid gap-6 lg:grid-cols-5">
          <WordPressPricing onContact={onContact} />
          <AppDevelopmentPricing onContact={onContact} />
        </div>
      </div>
    </section>
  );
}

function WordPressPricing({
  onContact,
}: {
  onContact: (type: string, total?: number, selectedItems?: string[]) => void;
}) {
  const [selected, setSelected] = useState<string[]>(["hosting", "pages"]);

  const options: PricingOption[] = [
    { id: "hosting", icon: <Server size={16} />, label: "Initial Setup + Hosting", detail: "Domain, SSL, Cloudflare, 1st year", price: 5000, required: true },
    { id: "pages", icon: <Layout size={16} />, label: "Web Design (8 Pages)", detail: "Home, About, Services, etc.", price: 8000, required: true },
    { id: "blog", icon: <FileText size={16} />, label: "Blog Design", detail: "Custom blog layout", price: 3000 },
    { id: "email", icon: <Mail size={16} />, label: "Professional Email", detail: "Zoho Workspace (India)", price: 3000 },
    { id: "seo", icon: <Search size={16} />, label: "SEO and Analytics", detail: "Google Analytics", price: 5000 },
    { id: "payment", icon: <CreditCard size={16} />, label: "Payment Gateway", detail: "Razorpay or Stripe", price: 7000 },
    { id: "theme", icon: <PenTool size={16} />, label: "Custom Theme", detail: "Fully customized design", price: 10000 },
  ];

  const toggle = (id: string) => {
    if (options.find((o) => o.id === id)?.required) return;
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const total = options.filter((o) => selected.includes(o.id)).reduce((s, o) => s + o.price, 0);

  return (
    <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 sm:p-8 lg:col-span-3">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
            <Globe size={20} />
          </div>
          <div>
            <h3 className="text-lg font-semibold">WordPress Website</h3>
            <p className="text-sm text-zinc-500">Built with Elementor</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs text-zinc-500">Starting at</p>
          <p className="text-2xl font-semibold tracking-tight">₹13,000</p>
        </div>
      </div>

      <div className="space-y-2">
        {options.map((o) => {
          const on = selected.includes(o.id);
          return (
            <button
              key={o.id}
              onClick={() => toggle(o.id)}
              disabled={o.required}
              className={`flex w-full items-center gap-3 rounded-xl border p-3.5 text-left transition-all ${
                on
                  ? "border-indigo-500/60 bg-indigo-50/60 dark:bg-indigo-500/10"
                  : "border-zinc-200 hover:border-zinc-300 dark:border-zinc-800 dark:hover:border-zinc-700"
              } ${o.required ? "cursor-default" : "cursor-pointer"}`}
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                  on
                    ? "bg-indigo-600 text-white"
                    : "bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400"
                }`}
              >
                {o.icon}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2">
                  <span className="truncate text-sm font-medium">{o.label}</span>
                  {o.required && (
                    <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                      Included
                    </span>
                  )}
                </span>
                <span className="block truncate text-xs text-zinc-500 dark:text-zinc-400">{o.detail}</span>
              </span>
              <span className="shrink-0 text-sm font-semibold tabular-nums">₹{o.price.toLocaleString()}</span>
              {on ? (
                <CheckCircle2 size={20} className="shrink-0 text-indigo-600" />
              ) : (
                <Circle size={20} className="shrink-0 text-zinc-300 dark:text-zinc-700" />
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-6 space-y-3 border-t border-zinc-200 pt-6 dark:border-zinc-800">
        <div className="flex items-baseline justify-between">
          <span className="font-medium">Total</span>
          <span className="text-3xl font-semibold tracking-tight tabular-nums">₹{total.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-sm text-zinc-600 dark:text-zinc-400">
          <span>Additional pages</span>
          <span className="font-medium text-zinc-900 dark:text-zinc-100">₹1,000 / page</span>
        </div>
        <div className="flex items-center justify-between rounded-xl bg-emerald-50 px-4 py-3 dark:bg-emerald-500/10">
          <div className="flex items-center gap-2.5">
            <Wrench size={16} className="text-emerald-600 dark:text-emerald-400" />
            <div>
              <p className="text-sm font-medium">Hosting AMC</p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">Annual maintenance</p>
            </div>
          </div>
          <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">₹3,000 / yr</span>
        </div>
      </div>

      <button
        onClick={() => {
          const labels = options
            .filter((o) => selected.includes(o.id))
            .map((o) => `${o.label} — ₹${o.price.toLocaleString()}`);
          onContact("wordpress", total, labels);
        }}
        className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-zinc-900 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
      >
        <MessageCircle size={16} />
        Get started · ₹{total.toLocaleString()}
      </button>
    </div>
  );
}

function AppDevelopmentPricing({ onContact }: { onContact: (type: string) => void }) {
  const plans = [
    {
      id: "android",
      icon: <Smartphone size={18} />,
      title: "Android App",
      stack: "Flutter + Firebase",
      points: ["Cross-platform ready", "Backend integration", "Push notifications"],
      cta: "Build my app",
    },
    {
      id: "nextjs",
      icon: <Code size={18} />,
      title: "Next.js WebApp",
      stack: "Next.js",
      points: ["Modern React framework", "SEO optimized", "API integration"],
      cta: "Start project",
    },
  ];

  return (
    <div className="flex flex-col gap-6 lg:col-span-2">
      {plans.map((p) => (
        <div
          key={p.id}
          className="flex flex-1 flex-col rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950"
        >
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
                {p.icon}
              </span>
              <h3 className="font-semibold">{p.title}</h3>
            </div>
            <span className="rounded-md bg-zinc-100 px-2 py-1 text-[11px] font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
              {p.stack}
            </span>
          </div>

          <p className="text-3xl font-semibold tracking-tight">
            ₹2,000 <span className="text-sm font-normal text-zinc-500">/ screen</span>
          </p>
          <p className="mt-1 text-xs text-zinc-500">+ functionality charges</p>

          <ul className="my-5 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
            {p.points.map((pt) => (
              <li key={pt} className="flex items-center gap-2.5">
                <Check size={15} className="shrink-0 text-emerald-600" />
                {pt}
              </li>
            ))}
          </ul>

          <button
            onClick={() => onContact(p.id)}
            className="mt-auto flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-zinc-300 text-sm font-medium transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900"
          >
            <MessageCircle size={15} />
            {p.cta}
          </button>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  ERP                                                                */
/* ------------------------------------------------------------------ */

function ERPSection({ onContact }: { onContact: (type: string) => void }) {
  return (
    <section id="erp" className="py-24">
      <div className={container}>
        <SectionHeading
          eyebrow="ERP solutions"
          title={`Business software from ₹${ERP_PRICE}/month`}
          text="Ready-to-deploy systems, customised to your workflow. One flat monthly price for either product."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {ERP_SOLUTIONS.map((erp) => (
            <ERPCard key={erp.title} erp={erp} onContact={onContact} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ERPCard({ erp, onContact }: { erp: ERPProject; onContact: (t: string) => void }) {
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white p-8 transition-all hover:border-zinc-300 hover:shadow-xl hover:shadow-zinc-900/5 dark:border-zinc-800 dark:bg-zinc-900/40 dark:hover:border-zinc-700">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-indigo-500/10 blur-3xl transition-transform duration-700 group-hover:scale-150"
      />
      <div className="relative flex flex-1 flex-col">
        <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
          {erp.icon}
        </div>
        <h3 className="text-xl font-semibold tracking-tight">{erp.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{erp.description}</p>

        <ul className="my-6 grid gap-2.5 text-sm sm:grid-cols-2">
          {erp.features.map((f) => (
            <li key={f} className="flex items-center gap-2.5 text-zinc-700 dark:text-zinc-300">
              <Check size={15} className="shrink-0 text-emerald-600" />
              {f}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-end justify-between gap-4 border-t border-zinc-200 pt-6 dark:border-zinc-800">
          <div>
            <p className="text-xs uppercase tracking-wider text-zinc-500">Flat pricing</p>
            <p className="text-3xl font-semibold tracking-tight">
              ₹{erp.price}
              <span className="text-sm font-normal text-zinc-500"> / month</span>
            </p>
          </div>
          <button
            onClick={() => onContact(erp.title.toLowerCase().replace(" ", "-"))}
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-zinc-900 px-5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            <MessageCircle size={15} />
            Get started
          </button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Clients (CSS marquee)                                              */
/* ------------------------------------------------------------------ */

function ClientShowcase({ sites }: { sites: ClientSite[] }) {
  const doubled = [...sites, ...sites];

  const favicon = (url: string) => {
    try {
      return `https://www.google.com/s2/favicons?domain=${new URL(url).hostname}&sz=128`;
    } catch {
      return null;
    }
  };

  return (
    <section id="clients" className="overflow-hidden border-y border-zinc-200 bg-zinc-50 py-24 dark:border-zinc-900 dark:bg-zinc-900/30">
      <style>{`
        @keyframes client-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .client-track { animation: client-marquee 55s linear infinite; }
        .client-track:hover { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) { .client-track { animation: none; } }
      `}</style>

      <div className={container}>
        <SectionHeading eyebrow="Clients" title="Trusted by businesses and institutions" />
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-zinc-50 to-transparent dark:from-zinc-950 sm:w-40" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-zinc-50 to-transparent dark:from-zinc-950 sm:w-40" />

        <div className="client-track flex w-max gap-4 py-2">
          {doubled.map((site, i) => {
            const icon = favicon(site.url);
            return (
              <a
                key={i}
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-xl border border-zinc-200 bg-white py-3 pl-3 pr-5 transition-colors hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-indigo-500"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-100 dark:bg-zinc-900">
                  {icon ? (
                    <img
                      src={icon}
                      alt=""
                      className="h-5 w-5 object-contain"
                      onError={(e) => {
                        const img = e.target as HTMLImageElement;
                        img.style.display = "none";
                        const fb = document.createElement("span");
                        fb.className = "text-sm font-bold text-indigo-600";
                        fb.textContent = site.name.charAt(0).toUpperCase();
                        img.parentElement?.appendChild(fb);
                      }}
                    />
                  ) : (
                    <span className="text-sm font-bold text-indigo-600">{site.name.charAt(0).toUpperCase()}</span>
                  )}
                </span>
                <span className="whitespace-nowrap text-sm font-medium text-zinc-700 transition-colors group-hover:text-indigo-600 dark:text-zinc-300 dark:group-hover:text-indigo-400">
                  {site.name}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  CTA                                                                */
/* ------------------------------------------------------------------ */

function CTA({ onContact }: { onContact: () => void }) {
  return (
    <section className="py-24">
      <div className={container}>
        <div className="relative overflow-hidden rounded-3xl bg-zinc-900 px-8 py-16 text-center dark:border dark:border-zinc-800 dark:bg-zinc-900 sm:px-16">
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-0 h-64 w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/30 blur-[100px]"
          />
          <div className="relative">
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Have a project in mind?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-zinc-400">
              Tell me what you need on WhatsApp. You&apos;ll get a clear scope and quote, usually the same day.
            </p>
            <button
              onClick={onContact}
              className="mt-8 inline-flex h-12 items-center gap-2 rounded-xl bg-white px-7 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-200"
            >
              <MessageCircle size={16} />
              Start a conversation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Footer                                                             */
/* ------------------------------------------------------------------ */

function Footer({ onContact }: { onContact: () => void }) {
  const socials = [
    { href: "https://github.com/katmakhan", icon: <Github size={18} />, label: "GitHub" },
    { href: "https://linkedin.com/in/jibin-victor-john-73a330114", icon: <Linkedin size={18} />, label: "LinkedIn" },
    { href: "https://twitter.com/jibinvictorjohn", icon: <Twitter size={18} />, label: "Twitter" },
    { href: "https://instagram.com/hi_functioning_sociopath", icon: <Instagram size={18} />, label: "Instagram" },
  ];

  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-900">
      <div className={`${container} py-14`}>
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 text-sm font-bold text-white dark:bg-white dark:text-zinc-900">
                Xi
              </span>
              <span className="font-semibold tracking-tight">Dev OptionXi</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Full-stack development for web and mobile, crafted with modern technology.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold">Creator</h4>
            <div className="flex items-center gap-3">
              <img
                src="/assets/jibin.jpeg"
                alt="Jibin"
                className="h-12 w-12 rounded-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
              <div>
                <p className="text-sm font-medium">Jibin Victor John</p>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">Full-Stack Developer</p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold">Connect</h4>
            <div className="flex flex-wrap gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white"
                >
                  {s.icon}
                </a>
              ))}
              <button
                onClick={onContact}
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-600 text-white transition-colors hover:bg-emerald-700"
              >
                <MessageCircle size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-zinc-200 pt-6 text-center text-sm text-zinc-500 dark:border-zinc-900">
          © {new Date().getFullYear()} Jibin Victor John. All rights reserved. Built with Next.js & Tailwind CSS.
        </div>
      </div>
    </footer>
  );
}