"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import type { LucideIcon } from "lucide-react";
import { ArrowUp, ArrowUpRight, Check, ChevronRight, Github, Instagram, Linkedin, Mail, Menu, MessageCircle, Moon, Sun, Twitter, X } from "lucide-react";

const bodyFont = Instrument_Sans({ subsets: ["latin"] });
const displayFont = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display" });

const PHONE = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919496672190").replace(/\D/g, "");
const PHONE_LABEL = `+${PHONE.slice(0, 2)} ${PHONE.slice(2, 7)} ${PHONE.slice(7)}`;
const EMAIL = "support@optionxi.com";
const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
const wa = (text: string) => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
const HELLO = "Hi Jibin, I'd like to discuss a project.";

/* ---------- data ---------- */
const NAV = [["work", "Work"], ["stack", "Stack"], ["pricing", "Pricing"], ["clients", "Clients"], ["contact", "Contact"]] as const;

const APPS = [
  ["StockEx", "Stock trading", "50K+", "stockex", "com.btechtraders.btechtraders"],
  ["Benchmate", "Education", "10K+", "benchmateapp", "com.studentscafe.benchmate"],
  ["OptionXi", "Options analytics", "4K+", "optionxi", "com.optionxi.app"],
  ["KCYM App", "Community utility", "4K+", "kcymapp", "com.kcym.kcym"],
].map(([name, cat, installs, img, id]) => ({
  name, cat, badge: `${installs} installs`, image: `/assets/flutter-app/${img}.png`,
  url: `https://play.google.com/store/apps/details?id=${id}`,
}));

const SITES = [
  ["Circle Elevators", "Corporate", "circle-elevators", "circleelevators.com"],
  ["Paalana", "Hospital", "paalana", "paalana.in"],
  ["Tanva Ayurveda", "Ayurveda", "tanva-ayurveda", "tanvaayurveda.com"],
  ["Byts Interior", "Interior design", "byts-interiors", "bytsinterior.com"],
  ["Jimoffset Printers", "Printing press", "jimoffset", "jimoffsetprinters.in"],
  ["Deluxe Bifolds", "Bi-fold doors", "deluxe-bifolds", "deluxebifolds.co.uk"],
  ["Skepskew", "Digital marketing", "skepskew", "skepskew.com"],
  ["Campfinder", "Travel", "campfinder", "campfinder.in"],
].map(([name, cat, img, domain]) => ({
  name, cat, badge: domain, image: `/assets/website/${img}.png`, url: `https://${domain}`,
}));

const CLIENTS = [
  ...SITES.map((s) => [s.name, s.badge]),
  ["Dubai Docs", "dubaidocs.com"], ["Aloe International", "aloeinternational.com"], ["Migstaffing", "migstaffing.com"],
  ["KCYM Palakkad", "kcymdioceseofpalghat.in"], ["Heerachal", "heeraachal.in"], ["Sinai Renewal Centre", "sinairenewalcentre.org"],
  ["Sanjo College", "sanjocollegeofnursing.org"], ["Deivadan", "deivadan.org"], ["Home for Aged", "homefortheaged.org"],
];

const STACK: [string, [string, string][]][] = [
  ["Mobile", [["Flutter", "flutter/flutter-original"], ["Dart", "dart/dart-original"], ["Firebase", "firebase/firebase-plain"]]],
  ["Web", [["Next.js", "nextjs/nextjs-original"], ["React", "react/react-original"], ["TypeScript", "typescript/typescript-original"], ["Tailwind", "tailwindcss/tailwindcss-original"], ["WordPress", "wordpress/wordpress-plain"], ["WooCommerce", "woocommerce/woocommerce-original"]]],
  ["Backend and ops", [["Python", "python/python-original"], ["FastAPI", "fastapi/fastapi-original"], ["PostgreSQL", "postgresql/postgresql-original"], ["Supabase", "supabase/supabase-original"], ["Docker", "docker/docker-original"], ["Oracle Cloud", "oracle/oracle-original"]]],
];

const WP: [string, number, boolean?][] = [
  ["Setup and 1st year hosting (domain, SSL, Cloudflare)", 5000, true],
  ["Web design, 8 pages", 8000, true],
  ["Blog design", 3000], ["Professional email (Zoho)", 3000], ["SEO and Google Analytics", 5000],
  ["Payment gateway (Razorpay or Stripe)", 7000], ["Custom theme", 10000],
];
const WP_BASE = WP.filter((w) => w[2]).reduce((s, w) => s + w[1], 0);

type Plan = { name: string; price: string; note: string; points: string[]; watch?: string };

const APP_PLANS: Plan[] = [
  { name: "Android app", price: "₹2,000 / screen", note: "Plus functionality charges", points: ["Flutter and Firebase", "Cross-platform ready", "Backend integration", "Push notifications"] },
  { name: "Next.js web app", price: "₹2,000 / screen", note: "Plus functionality charges", points: ["Modern React framework", "SEO optimised", "API integration", "Dashboards and admin panels"] },
];

const STORE: Plan[] = [
  { name: "Store with WhatsApp and GPay", price: "₹400 / month", note: "No cut from payments. Best for a few orders a day.", points: ["Brand homepage and product pages", "Admin panel for products", "Orders on a separate WhatsApp number", "Automatic replies, payment details and order status"], watch: "You verify every payment by hand. No cart or checkout." },
  { name: "Store with payment gateway", price: "₹800 / month", note: "Plus 2.36% per payment (Razorpay). Best for steady sales.", points: ["Everything in the GPay store", "Cart, checkout, UPI, cards, netbanking", "Automatic orders, stock and customer records", "Discount codes and sales reports", "Order tracking and updates on WhatsApp"], watch: "Gateway fee on each sale. Monthly fee continues in slow months." },
  { name: "WordPress online store", price: "₹25,000 once", note: "Typically ₹20–30k. Best for large catalogues.", points: ["WooCommerce with thousands of plugins", "Marketplace, subscriptions, multi-currency", "Blog and SEO tools built in", "Edit pages yourself, easy developer handover"], watch: "Hosting and updates are extra. Gateway fee still applies." },
];

const ERP: Plan[] = [
  { name: "Campus ERP", price: "₹4,000 / month", note: "For schools and colleges, admissions to fees", points: ["Student management", "Attendance tracking", "Fee collection", "Reports and analytics"] },
  { name: "Manufacturing ERP", price: "₹4,000 / month", note: "Real-time dashboard and notifications", points: ["Inventory control", "Production planning", "Supply chain", "Quality management"] },
];

const WA_SETUPS = [
  { name: "Evolution API", price: "₹0 per message", text: "Takes orders and sends confirmations and updates. Not for promotions. It is unofficial, so Meta can block the number." },
  { name: "WhatsApp Business API", price: "Paid to Meta", text: "Official, allows promotions. Marketing ₹0.86, order updates ₹0.115. First 1,000 replies a month free, then ₹0.115. GST and provider fees extra." },
];

const TABS = ["Websites", "Apps", "Online store", "ERP"];

/* rate card shown in the hero: [label, pricing tab, price] */
const RATES: [string, string, string][] = [
  ["Website", "Websites", `From ${inr(WP_BASE)}`],
  ["Mobile app", "Apps", "₹2,000 per screen"],
  ["Online store", "Online store", "From ₹400 a month"],
  ["School or factory ERP", "ERP", "₹4,000 a month"],
];

const STEPS = [
  ["Tell me what you need", "Pick a plan or describe your idea. The enquiry opens straight in WhatsApp."],
  ["Get a clear quote", "Scope, price and timeline agreed before any work begins."],
  ["Build and review", "You see progress as it happens and can steer along the way."],
  ["Launch and support", "Live on your domain or the Play Store, with help after go-live."],
];

const SOCIALS: [string, string, LucideIcon][] = [
  ["GitHub", "https://github.com/katmakhan", Github],
  ["LinkedIn", "https://linkedin.com/in/jibin-victor-john-73a330114", Linkedin],
  ["Twitter", "https://twitter.com/jibinvictorjohn", Twitter],
  ["Instagram", "https://instagram.com/hi_functioning_sociopath", Instagram],
];

/* ---------- shared ui ---------- */
const wrap = "mx-auto w-full max-w-6xl px-5 sm:px-8";
const card = "rounded-2xl border border-(--line) bg-(--card)";
const btn = "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors";
const solid = `${btn} bg-(--accent) text-(--on-accent) hover:brightness-110`;
const ghost = `${btn} border border-(--line) bg-(--card) hover:border-(--ink)`;
const iconBtn = "inline-flex h-11 w-11 items-center justify-center rounded-full border border-(--line) bg-(--card) transition-colors hover:border-(--ink)";
const mute = "text-(--mute)";
const chip = (on: boolean) =>
  `min-h-10 rounded-full px-4 text-sm font-semibold transition-colors ${on ? "bg-(--ink) text-(--bg)" : `${mute} hover:text-(--ink)`}`;
const field = "min-h-11 w-full rounded-lg border border-(--line) bg-(--card) px-3 py-2.5 text-sm";

function Section({ id, title, sub, tone = "bg", children }: { id: string; title: string; sub: string; tone?: "bg" | "soft" | "dark"; children: ReactNode }) {
  const bg = tone === "dark" ? "band" : tone === "soft" ? "bg-(--soft)" : "";
  return (
    <section id={id} className={`scroll-mt-16 py-16 sm:py-24 ${bg}`}>
      <div className={wrap}>
        <h2 className="display max-w-2xl text-3xl font-semibold tracking-tight sm:text-5xl">{title}</h2>
        <p className={`mb-10 mt-3 max-w-xl ${mute}`}>{sub}</p>
        {children}
      </div>
    </section>
  );
}

function Shot({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return <img src={src} alt={alt} loading="lazy" className={`w-full bg-(--soft) object-cover object-top ${className}`} />;
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
      {children}
    </label>
  );
}

function PlanCard({ p, onPick }: { p: Plan; onPick: (v: string) => void }) {
  return (
    <div className={`${card} flex flex-col p-6`}>
      <h3 className="font-semibold">{p.name}</h3>
      <p className="display mt-3 text-3xl font-semibold tracking-tight">{p.price}</p>
      <p className={`mt-1 text-sm ${mute}`}>{p.note}</p>
      <ul className="my-5 space-y-2.5 text-sm">
        {p.points.map((x) => (
          <li key={x} className="flex gap-2.5"><Check size={16} className="mt-0.5 shrink-0 text-(--accent)" />{x}</li>
        ))}
      </ul>
      {p.watch && <p className={`mb-5 rounded-lg bg-(--soft) p-3 text-sm ${mute}`}><b className="text-(--ink)">Keep in mind:</b> {p.watch}</p>}
      <button onClick={() => onPick(`${p.name} (${p.price})`)} className={`${ghost} mt-auto`}>Get a quote</button>
    </div>
  );
}

/* ---------- website builder ---------- */
function WebsiteBuilder({ onPick }: { onPick: (v: string) => void }) {
  const [on, setOn] = useState<number[]>([0, 1]);
  const total = on.reduce((s, i) => s + WP[i][1], 0);
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      <div className={`${card} lg:col-span-2`}>
        <p className={`border-b border-(--line) px-5 py-4 text-sm ${mute}`}>Tick what you want included. The total updates as you go.</p>
        <div className="divide-y divide-(--line) px-5">
          {WP.map(([label, price, locked], i) => (
            <label key={label} className={`flex items-center gap-3 py-4 text-sm ${locked ? "" : "cursor-pointer"}`}>
              <input type="checkbox" checked={on.includes(i)} disabled={locked} className="h-4 w-4 shrink-0 accent-(--accent)"
                onChange={() => setOn((v) => (v.includes(i) ? v.filter((x) => x !== i) : [...v, i]))} />
              <span className="flex-1 font-medium">{label}</span>
              {locked && <span className={`hidden rounded-md bg-(--soft) px-2 py-0.5 text-xs sm:inline ${mute}`}>Included</span>}
              <span className="tabular-nums">{inr(price)}</span>
            </label>
          ))}
        </div>
      </div>
      <div className={`${card} h-fit p-6 lg:sticky lg:top-24`}>
        <p className={`text-sm ${mute}`}>Your WordPress website</p>
        <p className="display my-2 text-4xl font-semibold tabular-nums">{inr(total)}</p>
        <p className={`mb-6 text-sm ${mute}`}>Extra pages ₹1,000 each. Hosting maintenance ₹3,000 a year.</p>
        <button className={`${solid} w-full`}
          onClick={() => onPick(`WordPress website, ${inr(total)}: ${on.map((i) => WP[i][0]).join("; ")}`)}>
          Get this quote
        </button>
      </div>
    </div>
  );
}

/* ---------- store calculator ---------- */
function StoreCalculator() {
  const [sales, setSales] = useState(300000);
  const gateway = sales * 12 * 0.0236;
  const rows: [string, number][] = [
    ["GPay store", 4800],
    ["Gateway store", 9600 + gateway],
    ["WordPress, year 1", 25000 + gateway],
    ["Shopify, for comparison", 1499 * 12 + sales * 12 * 0.02 + gateway],
  ];
  const max = Math.max(...rows.map((r) => r[1]));
  const min = Math.min(...rows.map((r) => r[1]));
  return (
    <div className={`${card} mt-5 p-6`}>
      <h3 className="font-semibold">What would a year cost you?</h3>
      <label className="mt-4 block text-sm">
        <span className="flex justify-between">
          <span className={mute}>Average monthly sales</span>
          <b className="tabular-nums">{inr(sales)}</b>
        </span>
        <input type="range" min={10000} max={1000000} step={10000} value={sales}
          onChange={(e) => setSales(+e.target.value)} className="mt-3 w-full accent-(--accent)" />
      </label>
      <div className="mt-6 space-y-4">
        {rows.map(([label, cost]) => (
          <div key={label} className="text-sm">
            <div className="mb-1.5 flex items-center justify-between gap-3">
              <span className="flex items-center gap-2">
                {label}
                {cost === min && <span className="rounded-md bg-(--accent) px-1.5 py-0.5 text-xs font-semibold text-(--on-accent)">Lowest</span>}
              </span>
              <b className="tabular-nums">{inr(cost)}</b>
            </div>
            <div className="h-2 rounded-full bg-(--soft)">
              <div className={`h-2 rounded-full transition-all ${cost === min ? "bg-(--accent)" : "bg-(--mute)"}`} style={{ width: `${(cost / max) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>
      <p className={`mt-6 text-sm ${mute}`}>
        Includes Razorpay at 2% plus GST. Shopify is taken at ₹1,499 a month (billed yearly) plus its 2% outside-gateway fee.
        Excludes domain, WordPress hosting, shipping, WhatsApp charges and your time.
      </p>
      <p className="mt-3 text-sm font-medium">Not sure? Start with GPay, add checkout when manual orders eat your day, choose WordPress for very large catalogues.</p>
    </div>
  );
}

/* ---------- footer ---------- */
function Footer({ onPlan }: { onPlan: (tab: string) => void }) {
  const dkBtn = `${btn} bg-white text-[#0d1526] hover:bg-white/90`;
  const dkGhost = `${btn} border border-white/25 hover:border-white/70`;
  const link = "inline-flex min-h-9 items-center text-sm text-(--foot-mute) transition-colors hover:text-white";
  return (
    <footer className="bg-(--foot) text-(--foot-ink)">
      <div className={`${wrap} pt-16 sm:pt-20`}>
        <div className="flex flex-col gap-8 border-b border-white/10 pb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="display max-w-xl text-3xl font-semibold tracking-tight sm:text-5xl">Have a project in mind? Let’s talk.</h2>
            <p className="mt-4 max-w-md text-(--foot-mute)">Send a message with what you need. You get a clear quote before any work starts.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={wa(HELLO)} target="_blank" rel="noopener noreferrer" className={dkBtn}><MessageCircle size={17} />Chat on WhatsApp</a>
            <a href={`mailto:${EMAIL}?subject=Project%20enquiry`} className={dkGhost}><Mail size={17} />Email me</a>
          </div>
        </div>

        <div className="grid gap-12 py-14 sm:grid-cols-2 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <img src="/assets/jibin.jpeg" alt="Jibin Victor John" className="h-12 w-12 rounded-full object-cover" />
              <p><b className="display block text-lg">Jibin Victor John</b><span className="text-sm text-(--foot-mute)">Full-stack developer</span></p>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-(--foot-mute)">
              Websites, online stores, mobile apps and ERP for businesses, hospitals, colleges and community groups.
            </p>
            <div className="mt-6 flex gap-2">
              {SOCIALS.map(([label, href, Icon]) => (
                <a key={label} href={href} aria-label={label} target="_blank" rel="noopener noreferrer"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 transition-colors hover:border-white/60 hover:bg-white/10">
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Services" className="md:col-span-2">
            <h3 className="mb-3 text-sm font-semibold">Services</h3>
            <ul>
              {TABS.map((t) => (
                <li key={t}><button onClick={() => onPlan(t)} className={link}>{t === "Apps" ? "Mobile apps" : t}</button></li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Explore" className="md:col-span-2">
            <h3 className="mb-3 text-sm font-semibold">Explore</h3>
            <ul>
              {NAV.map(([id, label]) => (
                <li key={id}><a href={`#${id}`} className={link}>{label}</a></li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <h3 className="mb-3 text-sm font-semibold">Contact</h3>
            <ul className="space-y-1">
              <li><a href={`mailto:${EMAIL}`} className={link}>{EMAIL}</a></li>
              <li><a href={wa(HELLO)} target="_blank" rel="noopener noreferrer" className={link}>WhatsApp {PHONE_LABEL}</a></li>
              <li><a href="https://app.optionxi.com" target="_blank" rel="noopener noreferrer" className={`${link} gap-1`}>app.optionxi.com<ArrowUpRight size={14} /></a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-6 pb-24 text-sm text-(--foot-mute) sm:flex-row sm:items-center sm:justify-between sm:pb-6">
          <p>© {new Date().getFullYear()} Jibin Victor John. All rights reserved.</p>
          <a href="#top" className="inline-flex min-h-11 items-center gap-2 self-start font-medium text-(--foot-ink) hover:text-white sm:self-auto">
            Back to top <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}

/* ---------- page ---------- */
export default function Portfolio() {
  const [dark, setDark] = useState<boolean | null>(null);
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("");
  const [work, setWork] = useState<"apps" | "sites">("apps");
  const [tab, setTab] = useState(TABS[0]);
  const [need, setNeed] = useState("");
  const [setup, setSetup] = useState(0);
  const [form, setForm] = useState({ name: "", business: "", details: "" });

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    setDark(saved ? saved === "dark" : matchMedia("(prefers-color-scheme: dark)").matches);
  }, []);
  useEffect(() => {
    if (dark === null) return;
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  // highlight the nav link of the section in view
  useEffect(() => {
    const els = NAV.map(([id]) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const goTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const openPlan = (t: string) => { setTab(t); goTo("pricing"); };
  const pick = (v: string) => { setNeed(v); goTo("contact"); };

  const isBotStore = STORE.slice(0, 2).some((p) => need.startsWith(p.name));
  const message = [
    HELLO,
    need && `Need: ${need}`,
    isBotStore && `WhatsApp setup: ${WA_SETUPS[setup].name}`,
    form.name && `Name: ${form.name}`,
    form.business && `Business: ${form.business}`,
    form.details,
  ].filter(Boolean).join("\n");

  const choices = [
    ...(need.startsWith("WordPress website") ? [need] : ["WordPress website"]),
    ...[...APP_PLANS, ...STORE, ...ERP].map((p) => `${p.name} (${p.price})`),
  ];

  return (
    <div className={`${bodyFont.className} ${displayFont.variable} min-h-screen bg-(--bg) text-(--ink) antialiased`}>
      <style>{`
        :root{--bg:#f7f8fb;--soft:#eceff5;--card:#fff;--ink:#0d1526;--mute:#556178;--line:#dde2ec;--accent:#2447e6;--on-accent:#fff;--foot:#0d1526;--foot-ink:#e9eef8;--foot-mute:#9aa7bf;color-scheme:light}
        .dark{--bg:#0a0f19;--soft:#0f1624;--card:#131c2d;--ink:#edf1f8;--mute:#97a4b9;--line:#25314a;--accent:#6c8fff;--on-accent:#0a0f19;--foot:#060a12;--foot-ink:#e9eef8;--foot-mute:#8a97ae;color-scheme:dark}
        .band{--bg:#0d1526;--soft:#131d33;--card:#121c31;--ink:#e9eef8;--mute:#9aa7bf;--line:rgba(255,255,255,.13);--accent:#fff;--on-accent:#0d1526;background:var(--bg);color:var(--ink);color-scheme:dark}
        .dark .band{--bg:#101a2e;--soft:#16213a;--card:#15203a}
        html{scroll-behavior:smooth}
        .display{font-family:var(--font-display),system-ui,sans-serif}
        .glass{background:color-mix(in srgb,var(--bg) 82%,transparent);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}
        .rise{animation:rise .7s cubic-bezier(.2,.7,.2,1) both}
        .rise-2{animation-delay:.12s}
        @keyframes rise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
        :focus-visible{outline:2px solid var(--accent);outline-offset:2px}
        @media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}.rise{animation:none}}
      `}</style>

      <header className="glass sticky top-0 z-40 border-b border-(--line)">
        <div className={`${wrap} flex h-14 items-center justify-between gap-3 sm:h-16`}>
          <a href="#top" className="display min-w-0 truncate text-base font-semibold tracking-tight sm:text-lg">
            Dev OptionXi
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {NAV.map(([id, label]) => (
              <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined}
                className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors hover:text-(--ink) ${active === id ? "bg-(--soft) text-(--ink)" : mute}`}>
                {label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <a href="#contact" className={`${solid} hidden md:inline-flex`}>Get a quote</a>
            <button aria-label="Toggle theme" onClick={() => setDark(!dark)} className={iconBtn}>
              {dark ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <button aria-label="Menu" aria-expanded={menu} aria-controls="mobile-nav"
              onClick={() => setMenu(!menu)} className={`${iconBtn} md:hidden`}>
              {menu ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>

        {menu && (
          <div id="mobile-nav"
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-3.5rem)] overflow-y-auto border-b border-(--line) bg-(--bg) px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-2 shadow-xl md:hidden">
            <nav aria-label="Mobile" className="flex flex-col divide-y divide-(--line)">
              {NAV.map(([id, label]) => (
                <a key={id} href={`#${id}`} onClick={() => setMenu(false)}
                  aria-current={active === id ? "true" : undefined}
                  className={`flex min-h-12 items-center justify-between px-2 text-base font-medium ${active === id ? "text-(--ink)" : mute}`}>
                  {label}
                  <ChevronRight size={18} className={mute} />
                </a>
              ))}
            </nav>
            <a href="#contact" onClick={() => setMenu(false)} className={`${solid} mt-4 w-full`}>Get a quote</a>
          </div>
        )}
      </header>

      <main id="top">
        {/* hero */}
        <section className="relative isolate overflow-hidden">
        {/* background: soft glow + faded grid */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-40 left-1/2 h-[32rem] w-[52rem] -translate-x-1/2 rounded-full bg-(--accent)/15 blur-3xl" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--line)_1px,transparent_1px),linear-gradient(to_bottom,var(--line)_1px,transparent_1px)] bg-[size:56px_56px] opacity-40 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_72%)]" />
        </div>

        <div className={`${wrap} grid items-center gap-16 pb-20 pt-12 sm:pt-16 lg:grid-cols-[1.05fr_1fr] lg:pb-36 lg:pt-28`}>
          <div className="rise">
            <p className="mb-7 inline-flex items-center gap-3 rounded-full border border-(--line) bg-(--card)/70 py-1.5 pl-1.5 pr-4 text-sm backdrop-blur">
              <img src="/assets/jibin.jpeg" alt="" className="h-7 w-7 rounded-full object-cover ring-2 ring-(--card)" />
              <span className="font-medium">Jibin Victor John</span>
              <span className="h-4 w-px bg-(--line)" />
              <span className="flex items-center gap-1.5 text-(--mute)">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Taking projects
              </span>
            </p>

            <h1 className="display text-balance text-5xl font-semibold leading-[1.02] tracking-tighter sm:text-6xl lg:text-7xl">
              I build the software{" "}
              <span className="bg-gradient-to-r from-(--accent) to-(--accent)/50 bg-clip-text text-transparent">
                your business runs on.
              </span>
            </h1>

            <p className={`mt-6 max-w-lg text-pretty text-lg leading-relaxed ${mute}`}>
              Websites, online stores, mobile apps and ERP, with prices you can see before we talk.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#pricing" className={`${solid} group inline-flex items-center gap-2`}>
                See pricing
                <ChevronRight size={16} className="transition-transform group-hover:translate-x-0.5" />
              </a>
              <a href="#work" className={ghost}>View work</a>
            </div>

            <dl className="mt-12 grid max-w-sm grid-cols-2 gap-3">
              {[
                ["60K+", "Play Store installs"],
                ["15+", "Client sites live"],
              ].map(([n, l]) => (
                <div key={l} className="rounded-2xl border border-(--line) bg-(--card)/60 p-4 backdrop-blur">
                  <dt className="display text-3xl font-semibold tracking-tight">{n}</dt>
                  <dd className={`mt-1 text-sm ${mute}`}>{l}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="rise rise-2 relative">
            {/* glow behind mockup */}
            <div aria-hidden className="absolute -inset-6 -z-10 rounded-[2rem] bg-(--accent)/10 blur-2xl" />

            <a
              href="https://app.optionxi.com"
              target="_blank"
              rel="noopener noreferrer"
              className={`${card} group block overflow-hidden rounded-2xl shadow-2xl shadow-black/10 ring-1 ring-black/5 transition duration-500 hover:-translate-y-1 hover:border-(--accent) lg:[transform:perspective(1400px)_rotateY(-4deg)] lg:hover:[transform:perspective(1400px)_rotateY(0deg)_translateY(-4px)]`}
            >
              <div className="flex items-center gap-3 border-b border-(--line) bg-(--soft)/50 px-4 py-3">
                <span className="flex gap-1.5" aria-hidden="true">
                  <i className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                  <i className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                  <i className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                </span>
                <span className={`mx-auto rounded-md bg-(--card) px-4 py-0.5 text-xs ${mute}`}>app.optionxi.com</span>
                <ArrowUpRight size={16} className={`${mute} transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5`} />
              </div>
              <Shot src="/assets/web-app/webapp-optionxi-ss1.png" alt="OptionXi analytics dashboard" className="aspect-video" />
              <div className="flex items-center justify-between p-4 text-sm">
                <span><b>OptionXi dashboard</b> <span className={mute}>· Next.js + Python</span></span>
              </div>
            </a>

            {/* rate card */}
            <div className={`${card} mt-4 rounded-2xl border-(--line) bg-(--card)/80 p-2 shadow-xl shadow-black/10 backdrop-blur-xl lg:absolute lg:-bottom-14 lg:-left-16 lg:mt-0 lg:w-80`}>
              <p className="flex items-center justify-between px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-wider text-(--mute)">
                Rate card <span className="rounded-full bg-(--soft) px-2 py-0.5 normal-case tracking-normal">from</span>
              </p>
              <ul>
                {RATES.map(([label, t, price]) => (
                  <li key={label}>
                    <button
                      onClick={() => openPlan(t)}
                      className="group/r flex min-h-12 w-full items-center justify-between gap-3 rounded-xl px-3 text-left text-sm transition-colors hover:bg-(--soft)"
                    >
                      <span className="font-medium">{label}</span>
                      <span className="flex items-center gap-1.5 tabular-nums">
                        {price}
                        <ChevronRight size={15} className={`${mute} transition-transform group-hover/r:translate-x-0.5`} />
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

        {/* work */}
        <Section id="work" tone="soft" title="Work that’s live today" sub="Open any project and try it yourself.">
          <div className="mb-8 inline-flex gap-1 rounded-full border border-(--line) bg-(--card) p-1">
            <button className={chip(work === "apps")} aria-pressed={work === "apps"} onClick={() => setWork("apps")}>Mobile apps</button>
            <button className={chip(work === "sites")} aria-pressed={work === "sites"} onClick={() => setWork("sites")}>Websites</button>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {(work === "apps" ? APPS : SITES).map((p) => (
              <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer"
                className={`${card} group flex flex-col overflow-hidden transition-colors hover:border-(--accent)`}>
                <Shot src={p.image} alt={`${p.name} screenshot`} className="aspect-[4/3]" />
                <div className="flex flex-1 flex-col gap-1 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold">{p.name}</h3>
                    <ArrowUpRight size={17} className={`${mute} shrink-0 transition-colors group-hover:text-(--accent)`} />
                  </div>
                  <p className={`text-sm ${mute}`}>{p.cat}</p>
                  <p className="mt-2 break-all text-xs font-medium text-(--accent)">{p.badge}</p>
                </div>
              </a>
            ))}
          </div>
        </Section>

        {/* stack */}
        <Section id="stack" title="Tools I work with" sub="One developer from the screen to the server.">
          <div className="divide-y divide-(--line) border-y border-(--line)">
            {STACK.map(([group, items]) => (
              <div key={group} className="grid gap-4 py-6 md:grid-cols-4">
                <h3 className="font-semibold">{group}</h3>
                <ul className="flex flex-wrap gap-2.5 md:col-span-3">
                  {items.map(([name, path]) => (
                    <li key={name} className={`${card} flex items-center gap-2.5 rounded-xl py-1.5 pl-1.5 pr-4 text-sm font-medium`}>
                      <span className="rounded-lg bg-white p-1.5">
                        <img src={`https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/${path}.svg`} alt="" className="h-6 w-6" />
                      </span>
                      {name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        {/* pricing */}
        <Section id="pricing" tone="soft" title="Pricing" sub="Choose what you need. Your selection carries into the enquiry below.">
          <div className="-mx-5 mb-8 overflow-x-auto px-5 sm:mx-0 sm:px-0">
            <div className={`${card} inline-flex gap-1 rounded-full p-1`} role="tablist" aria-label="Service type">
              {TABS.map((t) => (
                <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`${chip(tab === t)} whitespace-nowrap`}>{t}</button>
              ))}
            </div>
          </div>
          {/* hidden, not unmounted, so selections survive tab switches */}
          <div hidden={tab !== "Websites"}><WebsiteBuilder onPick={pick} /></div>
          {tab === "Apps" && <div className="grid gap-5 md:grid-cols-2">{APP_PLANS.map((p) => <PlanCard key={p.name} p={p} onPick={pick} />)}</div>}
          {tab === "ERP" && <div className="grid gap-5 md:grid-cols-2">{ERP.map((p) => <PlanCard key={p.name} p={p} onPick={pick} />)}</div>}
          <div hidden={tab !== "Online store"}>
            <div className="grid gap-5 lg:grid-cols-3">{STORE.map((p) => <PlanCard key={p.name} p={p} onPick={pick} />)}</div>
            <StoreCalculator />
          </div>
        </Section>

        {/* process: a real sequence, so numbered */}
        <Section id="process" title="How a project runs" sub="Four steps, no surprises.">
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map(([title, text], i) => (
              <li key={title} className="border-t-2 border-(--ink) pt-5">
                <span className={`text-sm font-semibold tabular-nums ${mute}`}>Step {i + 1}</span>
                <h3 className="display mt-2 text-xl font-semibold tracking-tight">{title}</h3>
                <p className={`mt-2 text-sm leading-relaxed ${mute}`}>{text}</p>
              </li>
            ))}
          </ol>
        </Section>

        {/* clients */}
        <Section id="clients" tone="soft" title="Clients" sub="Businesses, hospitals, colleges and community organisations.">
          <ul className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {CLIENTS.map(([name, domain]) => (
              <li key={domain}>
                <a href={`https://${domain}`} target="_blank" rel="noopener noreferrer"
                  className={`${card} flex h-full min-h-14 items-center gap-3 rounded-xl p-3 text-sm font-medium transition-colors hover:border-(--accent)`}>
                  <img src={`https://www.google.com/s2/favicons?domain=${domain}&sz=64`} alt="" loading="lazy" className="h-6 w-6 shrink-0 rounded" />
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </Section>

        {/* contact */}
        <Section id="contact" title="Tell me what you need" sub="Fill what you like. The message opens in WhatsApp, ready to send.">
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="space-y-4">
              <Field label="Service">
                <select value={need} onChange={(e) => setNeed(e.target.value)} className={field}>
                  <option value="">Not sure yet, help me choose</option>
                  {choices.map((c) => <option key={c} value={c}>{c.split(":")[0]}</option>)}
                </select>
              </Field>
              {isBotStore && (
                <fieldset className="space-y-2">
                  <legend className="mb-1.5 text-sm font-medium">WhatsApp setup</legend>
                  {WA_SETUPS.map((w, i) => (
                    <label key={w.name} className={`${card} flex cursor-pointer gap-3 p-4 text-sm ${setup === i ? "border-(--accent)" : ""}`}>
                      <input type="radio" name="wa" checked={setup === i} onChange={() => setSetup(i)} className="mt-1 accent-(--accent)" />
                      <span><b>{w.name}, {w.price}</b><span className={`block ${mute}`}>{w.text}</span></span>
                    </label>
                  ))}
                </fieldset>
              )}
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Your name">
                  <input autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={field} />
                </Field>
                <Field label="Your business">
                  <input autoComplete="organization" value={form.business} onChange={(e) => setForm({ ...form, business: e.target.value })} className={field} />
                </Field>
              </div>
              <Field label="Details">
                <textarea rows={4} placeholder="Timeline, features, questions" value={form.details}
                  onChange={(e) => setForm({ ...form, details: e.target.value })} className={field} />
              </Field>
            </div>

            <div className={`${card} flex flex-col p-6`}>
              <p className="font-semibold">Message preview</p>
              <p className="my-4 flex-1 whitespace-pre-wrap break-words rounded-xl bg-(--soft) p-4 text-sm leading-relaxed">{message}</p>
              <a href={wa(message)} target="_blank" rel="noopener noreferrer" className={solid}><MessageCircle size={17} />Send on WhatsApp</a>
              <a href={`mailto:${EMAIL}?subject=Project%20enquiry&body=${encodeURIComponent(message)}`} className={`${ghost} mt-3`}><Mail size={17} />Send by email</a>
            </div>
          </div>
        </Section>
      </main>

      <Footer onPlan={openPlan} />

      <a href={wa(message)} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
        className="fixed bottom-4 right-4 z-30 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-3.5 text-sm font-semibold text-white shadow-lg sm:hidden">
        <MessageCircle size={20} />Chat
      </a>
    </div>
  );
}