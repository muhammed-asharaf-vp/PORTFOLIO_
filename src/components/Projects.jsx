"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FiArrowUpRight, FiX } from "react-icons/fi";
import { gsap, ScrollTrigger, useGSAP, whenIdle } from "@/lib/gsap";
import SplitReveal from "@/components/text/SplitReveal";
import ScrambleIn from "@/components/text/ScrambleIn";
import CountUp from "@/components/text/CountUp";
import RollText from "@/components/text/RollText";

/* Screenshots live in /public/projects/<img>.jpg (img: null -> CSS mock) */
const PROJECTS = [
  {
    title: "Orbit — Team Workspace",
    category: "Agency Project Management & Real-Time Chat Platform",
    pitch: "Full-stack agency workspace with task workflows, calendar, time logs, and a knowledge base, a real-time chat delivered over SSE with push notifications, and a Gemini-powered AI assistant that answers questions and acts on the team's work.",
    stack: ["React", "Node.js", "Express", "PostgreSQL", "Gemini AI", "Docker"],
    link: "https://orbit.toruss.agency/",
    kind: "Full Stack · SaaS",
    img: null,
    mock: "orbit",
    url: "orbit.toruss.agency",
    desc: "Built a full-stack project and task management platform for a creative agency using React, Vite, Node.js, Express, and PostgreSQL, covering projects, task clusters, a review workflow, task requests, a shared calendar, time logs, leave tracking, follow-ups, and a knowledge base. Added a Gemini-powered AI assistant that uses function calling to search tasks, projects, and uploaded documents, and to create tasks, log time, and schedule events. Implemented a real-time chat with manager-to-member and member-to-member messaging over Server-Sent Events, web push notifications, read receipts, typing indicators, online presence, reactions, and reply, forward, edit, and delete. File sharing supports images, PDFs, SVG, AI, PSD, and ZIP files through signed Cloudinary uploads straight from the browser. Secured with JWT and refresh-token rotation, CSRF protection, role-based access, AES-256-GCM encrypted credential storage, Helmet, and rate limiting, with automated reminders running on cron jobs. Shipped as an installable PWA and deployed with Docker, Nginx, and GitHub Actions CI/CD.",
    tags: ["React", "Node.js", "Express", "PostgreSQL", "Gemini AI", "SSE", "Cloudinary", "PWA", "Docker"],
  },
  {
    title: "Toruss Studio Website",
    category: "Branding Studio Website & Case-Study Archive",
    pitch: "Ongoing build of the Toruss studio website: an image- and video-heavy site with a studio story, careers, and a case-study archive where each project gets its own bespoke, scroll-animated layout, backed by a build-time media pipeline.",
    stack: ["Next.js", "TypeScript", "React", "Tailwind CSS", "GSAP", "Docker"],
    link: "https://toruss.studio/",
    kind: "Studio Website · Ongoing",
    img: "toruss",
    url: "toruss.studio",
    desc: "Building the website for Toruss, a multidimensional branding and design studio, with Next.js 16 (App Router, Turbopack), React 19, TypeScript, and Tailwind CSS 4. The site covers a home page, studio story and culture, careers, contact, and a case-study archive where each client project (TSA, Oceanus, Ikon, Medtech, Exult, Hangul and more) has its own custom sections such as identity systems, packaging, collateral carousels, flipbooks, and brand films. Motion is built with GSAP ScrollTrigger and Lenis smooth scrolling, with a preloader and lazy-loaded video. A build-time media pipeline converts images to AVIF with responsive variants using sharp and re-encodes videos with ffmpeg, served through a custom next/image loader. Deployed as a Docker container on a VPS behind Nginx Proxy Manager and Cloudflare, with a GitHub Actions workflow that deploys on push and purges the Cloudflare cache. The site is still in active development, with more case studies being added.",
    tags: ["Next.js", "TypeScript", "GSAP", "Lenis", "Tailwind CSS", "Cloudflare", "Docker"],
  },
  {
    title: "The Spanish Alchemist",
    category: "D2C Skincare E-commerce Store",
    pitch: "Conversion-focused Shopify storefront for a Spanish skincare brand, with routine bundles, shop-by-skin-type discovery, quick add-to-cart, customer reviews, and a redesigned product listing experience.",
    stack: ["Shopify", "Liquid", "JavaScript", "CSS", "Klaviyo"],
    link: "https://thespanishalchemist.com/",
    kind: "E-commerce · Shopify",
    img: "tsa-v3",
    url: "thespanishalchemist.com",
    desc: "Developed and redesigned a Shopify e-commerce storefront for a Spanish D2C skincare brand. Built custom Liquid theme sections for product routines and bundles with discount pricing, shop-by-skin-type filtering, quick add-to-cart, ratings and reviews, clinical results, and press highlights. Integrated Klaviyo email capture, Junip reviews, Shop Pay, and analytics tracking, and optimised the product listing page (PLP) layout and mobile experience for higher conversions.",
    tags: ["Shopify", "Liquid", "JavaScript", "CSS", "E-commerce"],
  },
  {
    title: "Paperpoet",
    category: "Original Art & Archival Prints E-commerce Store",
    pitch: "WooCommerce store for original paintings, drawings, and signed archival prints, built on a custom block theme with shop-by-medium browsing, print size variations, and Cashfree payments for collectors in India and worldwide.",
    stack: ["WordPress", "WooCommerce", "PHP", "Cashfree", "CSS"],
    link: "https://paperpoet.store/",
    kind: "E-commerce · WordPress",
    img: "paperpoet",
    url: "paperpoet.store",
    desc: "Built an e-commerce store for an original art and archival print brand on WordPress and WooCommerce, with a custom block theme designed from scratch. Created an editorial storefront with a mega menu for shopping originals by medium (paintings, drawings, mixed media, photography), category pages, new arrivals, and variable giclée print products with A2, A3, and A4 sizes and price ranges. Integrated the Cashfree payment gateway for checkout in USD, along with a block-based mini cart, customer accounts, a Contact Form 7 enquiry form, and shipping, returns, and privacy policy pages. Kept the design light with self-hosted fonts and a calm, gallery-style layout.",
    tags: ["WordPress", "WooCommerce", "Block Theme", "Cashfree", "E-commerce"],
  },
  {
    title: "TSA Lot Label Printer",
    category: "Bluetooth Label Printing & Batch Traceability System",
    pitch: "Production web app for a skincare brand that prints lot, expiry, EAN-13 barcode, and skin-type labels straight to a NIIMBOT thermal printer over Web Bluetooth, with one shared lot per product per day, raw-material batch tracing, and print reports.",
    stack: ["Next.js", "TypeScript", "React", "Tailwind CSS", "PostgreSQL", "Web Bluetooth"],
    link: null,
    kind: "Full Stack · Manufacturing Tool",
    img: null,
    mock: "labels",
    url: "internal tool",
    desc: "Built a label printing and traceability web app for The Spanish Alchemist's production line using Next.js, TypeScript, and PostgreSQL (Supabase). The browser connects to a NIIMBOT B1 thermal printer over Web Bluetooth and renders each 40×30 mm label on an HTML canvas at 203 dpi, with the made date, expiry calculated from each product's shelf life, and a lot code. The first print of a product each day creates a random lot code that every device reuses that day in Spain's time zone. Added EAN-13 barcode stickers that turn Spanish pharmacy C.N. codes into barcodes with check-digit validation, and skin-type stickers. Every print is saved as a job that counts only once printed. Lot search covers lot codes and raw-material supplier batches, and reports show weekly, monthly, and yearly totals per product with charts and CSV export. A template editor and printer alignment tool are saved to the database, so every device prints the same label.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Supabase", "Web Bluetooth", "Canvas API"],
  },
  {
    title: "Sitefolio",
    category: "Encrypted Client Project & Credentials Workspace",
    pitch: "Internal workspace for a web agency that organises every client project with its encrypted credentials vault, documents, work items, threaded comments, and activity feed, with invite-and-approve team access and a full audit log.",
    stack: ["Next.js", "TypeScript", "React", "Tailwind CSS", "Vercel Blob"],
    link: "https://sitefolioo.vercel.app/",
    kind: "Full Stack · Internal Tool",
    img: null,
    mock: "sitefolio",
    url: "sitefolioo.vercel.app",
    desc: "Built an internal agency workspace with Next.js, React, and TypeScript that organises client work by project, with an encrypted credentials vault, documents with attachments, work items, updates, threaded comments, future plans, a clients directory, and a per-project activity feed. Designed the whole workspace to be encrypted at rest: data is gzip-compressed and encrypted with AES-256-GCM before every write to a private Vercel Blob store, each attachment is stored as its own encrypted file, and ETag-conditional writes with revision checks prevent lost updates. Built access-key sign-in with an invite and one-time approval-code flow for developers, hashed keys and session tokens, HTTP-only cookies with idle timeout, role-based permissions, login throttling, a Content Security Policy, and an admin audit log with filters and CSV export. Added Trash with restore, an encrypted backup and verify CLI, automated tests, and a GitHub Actions pipeline that typechecks, tests, and deploys to Vercel.",
    tags: ["Next.js", "TypeScript", "AES-256-GCM", "Vercel", "GitHub Actions"],
  },
  {
    title: "Oceanus Grandeur",
    category: "Real Estate Lead Generation Platform",
    pitch: "High-converting landing site for Palakkad's largest residential township, with apartment configurators, a refundable booking offer, live project updates, and site-visit forms that capture leads straight into a Supabase backend, tracked across Google Ads and Meta.",
    stack: ["HTML", "CSS", "JavaScript", "Supabase", "PostgreSQL"],
    link: "https://oceanusgrandeurpalakkad.com/",
    kind: "Lead Generation · Real Estate",
    img: "oceanus-v2",
    url: "oceanusgrandeurpalakkad.com",
    desc: "Built a conversion-focused lead generation website for Palakkad's largest residential township (195 luxury apartments). Developed sections for 2, 3 and 4 BHK apartment selection with specs and brochure downloads, a refundable booking offer, RERA-verified project updates, a filterable photo gallery, and amenity and location highlights. Built site-visit and enquiry forms that save leads to a Supabase (PostgreSQL) backend through its REST API, and set up conversion tracking with GTM, GA4, Google Ads, and Meta Pixel for ad campaign performance.",
    tags: ["JavaScript", "Supabase", "PostgreSQL", "GTM", "Meta Pixel"],
  },
  {
    title: "Eram Education",
    category: "Multi-Institution Education Management Platform",
    pitch: "Multi-institution website and custom admin CMS for an education group, letting staff manage hero slides, events, gallery, downloads, and academics for every school, with changes appearing on the live site without a refresh.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    link: "https://eram.edu.in/",
    kind: "Education · Platform",
    img: "eram-v3",
    url: "eram.edu.in",
    desc: "Engineered a responsive multi-institution website using Next.js, TypeScript, and Tailwind CSS, with dedicated pages for each school, the trust, a sports arena, admissions, events, gallery, downloads, and a student-parent portal with fee portal access. Built a custom admin CMS backed by a Node.js, Express, and MongoDB API to manage hero slides, gallery, events, downloads, and per-school academics, with live updates so the public site refreshes content without a reload. Media and documents upload to Cloudinary, and the Sports Arena 'Host an Event' booking form and contact form send email notifications through Nodemailer. Secured with JWT in httpOnly cookies, Next.js middleware route protection, bcrypt, Helmet, rate limiting, and strict upload validation. Optimised with AVIF images, Next.js image optimisation, per-page SEO metadata, and GSAP and Lenis animations, and deployed with Docker and GitHub Actions CI/CD with automatic rollback.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Express", "MongoDB", "Cloudinary", "GSAP", "Docker"],
  },
  {
    title: "Best Mountain",
    category: "Building Materials Business & Catalog Platform",
    pitch: "Business website for a building materials supplier, showcasing products and services with inquiry-driven lead generation and a scalable, self-hosted architecture.",
    stack: ["React", "Tailwind CSS", "Node.js", "MongoDB"],
    link: "https://www.bm-materials.com/",
    kind: "B2B · Product Catalog",
    img: "bestmountain",
    url: "bm-materials.com",
    desc: "Built a modern B2B website using Next.js, TypeScript, React.js, and Tailwind CSS, featuring responsive product and content sections for sustainable raw materials and industrial applications. Integrated dynamic content and downloadable resources to enhance product discovery, along with interactive UI elements and smooth animations for an engaging user experience. Optimized image loading and frontend performance for seamless cross-device compatibility in production.",
    tags: ["React", "GSAP", "Tailwind CSS", "Node.js", "MongoDB", "Cloudinary", "Docker"],
  },
  {
    title: "Carton Bear",
    category: "Packaging Brand Marketing Website",
    pitch: "Bold, motion-heavy marketing site for a packaging brand serving D2C and e-commerce businesses, with a branded preloader, CRT-style screen effects, scroll-driven GSAP animations, and video sections, from dieline to doorstep.",
    stack: ["Next.js", "React", "GSAP", "Lenis", "Tailwind CSS"],
    link: "https://carton-bear-v1.vercel.app/",
    kind: "Marketing · Creative Frontend",
    img: "cartonbear",
    url: "carton-bear-v1.vercel.app",
    desc: "Built a marketing website for Carton Bear, a packaging brand for D2C brands, e-commerce businesses, and agencies, using Next.js 16 (App Router), React 19, and Tailwind CSS v4. Designed an animated branded preloader and a retro CRT look built from an SVG displacement-map barrel bulge, scanlines, film grain drawn on canvas, and an RGB-split text effect that reacts to scroll speed. Drove section reveals, text splits, and marquees with GSAP ScrollTrigger and SplitText synced to Lenis smooth scrolling. Kept it fast by rendering static sections as Server Components, serving a lighter hero video on mobile, self-hosting fonts with next/font, and optimising images with next/image, with Open Graph metadata for sharing.",
    tags: ["Next.js", "GSAP", "ScrollTrigger", "Lenis", "Tailwind CSS", "Canvas"],
  },
  {
    title: "Pulse Pariraksha",
    category: "Healthcare Diagnostics & Appointment Booking Platform",
    pitch: "Preventive healthcare platform for booking health check-up packages, featuring package discovery, slot reservation, and WhatsApp-integrated confirmation workflows.",
    stack: ["React", "Tailwind CSS", "Node.js", "PostgreSQL"],
    link: "https://pariraksha.pulsepkd.com/",
    kind: "Healthcare · Booking",
    img: "pulse",
    url: "pariraksha.pulsepkd.com",
    desc: "Developed a preventive healthcare booking platform featuring 30+ health check-up packages with slot reservation, WhatsApp confirmation, and dynamic package filtering. Built responsive sections for testimonials, FAQs, and the booking journey to improve user engagement. Integrated form-based lead capture and optimized performance across devices for a smooth user experience.",
    tags: ["React", "GSAP", "Tailwind CSS", "Node.js", "PostgreSQL"],
  },
  {
    title: "Veloce Watch Store",
    category: "Premium Watch Showcase Website",
    pitch: "Interactive premium watch showcase website with a fully responsive layout, modular UI components, and smooth modern UI interactions.",
    stack: ["React", "JavaScript", "Tailwind CSS", "HTML", "CSS"],
    link: "https://vel0ce.vercel.app",
    kind: "Showcase · Frontend",
    img: "veloce",
    url: "vel0ce.vercel.app",
    desc: "Designed and engineered an interactive premium watch showcase website with a fully responsive layout. Built modular UI components and added smooth UI interactions for a premium user experience.",
    tags: ["React", "GSAP", "Tailwind CSS"],
  },
  {
    title: "Chatloop Social",
    category: "Secure Social Networking Platform",
    pitch: "Secure social networking platform supporting real-time messaging and content sharing with authentication, profile management, and safety-focused workflows.",
    stack: ["Flutter", "Dart", "Python", "SQL", "Bootstrap"],
    link: null,
    kind: "Social · Mobile",
    img: null,
    mock: "chat",
    url: "mobile app",
    desc: "Developed secure social networking features with auth and profile workflows.",
    tags: ["Flutter", "Python"],
  },
];

const allTags = (p) => [...new Set([...p.tags, ...p.stack])];
const N = PROJECTS.length;
const TECH_COUNT = new Set(PROJECTS.flatMap((p) => allTags(p))).size;
const pad = (n) => String(n).padStart(2, "0");
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* ---- scroll progress (0..1) -> project position (0..N-1) with dwell zones ---- */
// Each project owns an equal slice; the middle 55% of the slice "dwells" on it.
function mapProgress(q) {
  const x = clamp(q, 0, 1) * (N - 1);
  const i = Math.floor(x);
  const f = x - i;
  const DW = 0.28;
  let e;
  if (f < DW) e = 0;
  else if (f > 1 - DW) e = 1;
  else {
    const t = (f - DW) / (1 - 2 * DW);
    e = t * t * (3 - 2 * t);
  }
  return Math.min(N - 1, i + e);
}

/* ---------------- CSS mock screens for sites without a public page ---------------- */
function Mock({ type }) {
  if (type === "orbit") {
    return (
      <div className="absolute inset-0 bg-[var(--card-bg)] flex">
        <div className="w-[18%] border-r border-[var(--border-color)] p-4 flex flex-col gap-3">
          <div className="font-mono text-xs tracking-[0.3em] text-[var(--accent)]">⬡ ORBIT</div>
          {["Projects", "Tasks", "Calendar", "Chat", "Time logs", "Knowledge"].map((t, i) => (
            <div
              key={t}
              className={`h-6 rounded-md px-2 flex items-center font-mono text-[10px] uppercase tracking-widest ${
                i === 0
                  ? "bg-[var(--accent)] text-[var(--background)]"
                  : "opacity-50"
              }`}
            >
              {t}
            </div>
          ))}
        </div>
        <div className="flex-1 p-5 grid grid-cols-3 gap-3 content-start">
          {["Backlog", "In progress", "Review"].map((col, c) => (
            <div key={col} className="rounded-lg border border-[var(--border-color)] p-2 flex flex-col gap-2">
              <div className="font-mono text-[9px] uppercase tracking-widest opacity-50">{col}</div>
              {Array.from({ length: 3 - (c === 2 ? 1 : 0) }).map((_, k) => (
                <div key={k} className="rounded-md border border-[var(--border-color)] bg-[var(--background)] p-2">
                  <div className="h-1.5 w-4/5 rounded bg-[var(--foreground)] opacity-30" />
                  <div className="mt-2 h-1.5 w-2/5 rounded bg-[var(--accent)] opacity-70" />
                </div>
              ))}
            </div>
          ))}
          <div className="col-span-3 rounded-lg border border-[var(--border-color)] p-3 flex flex-col gap-2">
            <div className="font-mono text-[9px] uppercase tracking-widest opacity-50">Live chat · SSE</div>
            <div className="h-2 w-1/2 rounded bg-[var(--foreground)] opacity-20" />
            <div className="h-2 w-2/5 rounded bg-[var(--accent)] opacity-60 self-end" />
          </div>
        </div>
      </div>
    );
  }
  if (type === "labels") {
    return (
      <div className="absolute inset-0 bg-[var(--card-bg)] flex">
        <div className="w-[30%] border-r border-[var(--border-color)] p-5 flex flex-col gap-3">
          <div className="font-mono text-xs tracking-[0.3em] text-[var(--accent)]">▤ LABELS</div>
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
            <span className="opacity-70">B1 · Bluetooth</span>
          </div>
          {["Product", "Quantity"].map((t) => (
            <div key={t} className="rounded-md border border-[var(--border-color)] p-2 flex flex-col gap-1.5">
              <div className="font-mono text-[9px] uppercase tracking-widest opacity-50">{t}</div>
              <div className="h-1.5 w-3/5 rounded bg-[var(--foreground)] opacity-30" />
            </div>
          ))}
          <div className="h-7 rounded-md bg-[var(--accent)] text-[var(--background)] flex items-center justify-center font-mono text-[10px] uppercase tracking-widest">
            Print
          </div>
          <div className="flex gap-2 font-mono text-[9px] uppercase tracking-widest opacity-50">
            <span>Lots</span><span>Reports</span><span>Barcode</span>
          </div>
        </div>
        <div className="flex-1 flex items-center justify-center">
          <div className="w-[62%] aspect-[4/3] rounded-md border-2 border-[var(--foreground)] bg-[var(--background)] grid grid-cols-[1fr_2fr] font-mono text-[var(--foreground)]">
            <div className="border-r-2 border-b-2 border-[var(--foreground)] flex items-center justify-center text-[10px] font-bold">HECHO EL:</div>
            <div className="border-b-2 border-[var(--foreground)] flex items-center justify-center text-base font-bold">22.08.26</div>
            <div className="border-r-2 border-[var(--foreground)] flex items-center justify-center text-2xl opacity-80">⧗</div>
            <div className="grid grid-cols-[auto_1fr] grid-rows-2">
              <div className="border-r-2 border-b-2 border-[var(--foreground)] px-2 flex items-center text-[10px] font-bold">EXP:</div>
              <div className="border-b-2 border-[var(--foreground)] flex items-center justify-center text-sm font-bold">22.08.27</div>
              <div className="border-r-2 border-[var(--foreground)] px-2 flex items-center text-[10px] font-bold">LOTE:</div>
              <div className="flex items-center justify-center text-xs font-bold tracking-wider">TSA26K7M2QX</div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (type === "sitefolio") {
    return (
      <div className="absolute inset-0 bg-[var(--card-bg)] flex">
        <div className="w-[18%] border-r border-[var(--border-color)] p-4 flex flex-col gap-3">
          <div className="font-mono text-xs tracking-[0.3em] text-[var(--accent)]">▣ SITEFOLIO</div>
          {["Projects", "Clients", "Team", "Activity logs", "Trash"].map((t, i) => (
            <div
              key={t}
              className={`h-6 rounded-md px-2 flex items-center font-mono text-[10px] uppercase tracking-widest ${
                i === 0
                  ? "bg-[var(--accent)] text-[var(--background)]"
                  : "opacity-50"
              }`}
            >
              {t}
            </div>
          ))}
        </div>
        <div className="flex-1 p-5 flex flex-col gap-3">
          <div className="grid grid-cols-3 gap-3">
            {["Vault", "Documents", "Work items"].map((t) => (
              <div key={t} className="rounded-lg border border-[var(--border-color)] p-3 flex flex-col gap-2">
                <div className="font-mono text-[9px] uppercase tracking-widest opacity-50">{t}</div>
                <div className="h-1.5 w-4/5 rounded bg-[var(--foreground)] opacity-30" />
                <div className="h-1.5 w-2/5 rounded bg-[var(--accent)] opacity-70" />
              </div>
            ))}
          </div>
          <div className="rounded-lg border border-[var(--border-color)] p-3 flex flex-col gap-2">
            <div className="font-mono text-[9px] uppercase tracking-widest opacity-50">Credentials · AES-256-GCM</div>
            {[0, 1, 2].map((k) => (
              <div key={k} className="flex items-center gap-3">
                <div className="h-2 w-1/4 rounded bg-[var(--foreground)] opacity-25" />
                <div className="font-mono text-[10px] tracking-[0.3em] opacity-40">••••••••••</div>
              </div>
            ))}
          </div>
          <div className="rounded-lg border border-[var(--border-color)] p-3 flex flex-col gap-2">
            <div className="font-mono text-[9px] uppercase tracking-widest opacity-50">Activity</div>
            <div className="h-2 w-1/2 rounded bg-[var(--foreground)] opacity-20" />
            <div className="h-2 w-2/5 rounded bg-[var(--accent)] opacity-60" />
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="absolute inset-0 bg-[var(--card-bg)] flex items-center justify-center gap-6">
      {[0, 1].map((k) => (
        <div
          key={k}
          className={`w-[22%] h-[84%] rounded-[1.6rem] border-2 border-[var(--border-color)] bg-[var(--background)] p-3 flex flex-col gap-2 ${
            k ? "mt-8" : "-mt-8"
          }`}
        >
          <div className="h-8 w-8 rounded-full bg-[var(--accent)]" />
          <div className="h-2 w-3/5 rounded bg-[var(--foreground)] opacity-40" />
          <div className="flex-1 rounded-xl border border-[var(--border-color)]" />
          <div className="h-2 w-4/5 rounded bg-[var(--foreground)] opacity-20" />
          <div className="h-2 w-2/5 rounded bg-[var(--accent)] opacity-70" />
        </div>
      ))}
    </div>
  );
}

function Shot({ p }) {
  return (
    <div className="relative w-full h-full overflow-hidden bg-[var(--card-bg)]">
      {p.img ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`/projects/${p.img}.jpg?v=3`}
          alt={`${p.title} website screenshot`}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="absolute inset-0 w-full h-full object-fill"
        />
      ) : (
        <Mock type={p.mock} />
      )}
    </div>
  );
}

function Frame({ p }) {
  return (
    <div className="relative w-full rounded-xl overflow-hidden border border-[var(--border-color)] bg-[var(--background)]">
      <div className="h-7 px-3 flex items-center gap-2 border-b border-[var(--border-color)] bg-[var(--card-bg)]">
        <span className="w-2 h-2 rounded-full bg-[var(--foreground)] opacity-25" />
        <span className="w-2 h-2 rounded-full bg-[var(--foreground)] opacity-25" />
        <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
        <span className="ml-3 font-mono text-[10px] tracking-widest opacity-50 truncate">{p.url}</span>
      </div>
      <div className="relative w-full aspect-[1903/978]">
        <Shot p={p} />
        {/* scanlines */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, var(--foreground) 0 1px, transparent 1px 3px)",
          }}
        />
      </div>
    </div>
  );
}

function Tags({ tags }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map((t) => (
        <li
          key={t}
          className="px-3 py-1 rounded-full border border-[var(--border-color)] font-mono text-[10px] uppercase tracking-widest opacity-70"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

function MobileCard({ p, i }) {
  const [more, setMore] = useState(false);
  const tagList = allTags(p);
  return (
    <article data-mcard className="will-change-transform">
      <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em]">
        <span className="opacity-50">
          {pad(i + 1)} / {pad(N)}
        </span>
        <span className="text-[var(--accent)]">{p.kind}</span>
      </div>
      <div data-mshot className="mt-3 w-full">
        <Frame p={p} />
      </div>
      <h3 className="mt-5 font-display font-black uppercase tracking-tighter text-2xl leading-[0.95]">
        {p.title}
      </h3>
      <p className="mt-2 font-mono text-[10px] uppercase tracking-widest opacity-50">{p.category}</p>
      <p className={`mt-3 text-sm leading-relaxed ${more ? "" : "line-clamp-3"}`}>{p.pitch}</p>

      {/* expandable: grid-rows 0fr -> 1fr animates height smoothly */}
      <div
        className="grid transition-[grid-template-rows] duration-500 ease-out"
        style={{ gridTemplateRows: more ? "1fr" : "0fr" }}
        onTransitionEnd={() => ScrollTrigger.refresh()}
      >
        <div className="overflow-hidden">
          {p.desc.length > 90 && (
            <p className="pt-3 text-sm opacity-60 leading-relaxed">{p.desc}</p>
          )}
        </div>
      </div>

      <div className="mt-4">
        <Tags tags={more ? tagList : tagList.slice(0, 3)} />
      </div>

      <div className="mt-5 flex items-center gap-3">
        {more && p.link && (
          <a
            href={p.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--accent)] text-[var(--background)] font-mono text-[11px] uppercase tracking-widest"
          >
            Visit site <FiArrowUpRight />
          </a>
        )}
        <button
          type="button"
          aria-expanded={more}
          onClick={() => setMore((v) => !v)}
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[var(--accent)] font-mono text-[11px] uppercase tracking-widest transition-colors ${
            more ? "text-[var(--accent)]" : "bg-[var(--accent)] text-[var(--background)]"
          }`}
        >
          {more ? "View less −" : "View more +"}
        </button>
      </div>
    </article>
  );
}

function Stat({ value, pad: padTo = 0, suffix = "", children }) {
  return (
    <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] px-4 py-3">
      <dt className="sr-only">{children}</dt>
      <dd className="font-display text-3xl font-black text-[var(--accent)] leading-none">
        <CountUp value={value} pad={padTo} suffix={suffix} />
      </dd>
      <dd className="mt-1 font-mono text-[10px] uppercase tracking-widest opacity-50">{children}</dd>
    </div>
  );
}

export default function Projects() {
  const container = useRef(null);
  const stageRef = useRef(null);
  const panelRefs = useRef([]);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(null); // project index with details drawer open
  const activeRef = useRef(0);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const closeDrawer = useCallback(() => setOpen(null), []);

  // Pause Lenis + close on Esc while the drawer is open
  useEffect(() => {
    if (open === null) return;
    window.lenis?.stop?.();
    const onKey = (e) => e.key === "Escape" && closeDrawer();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.lenis?.start?.();
    };
  }, [open, closeDrawer]);

  useGSAP(
    (_, contextSafe) => {
      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          let cleanup = () => {};
          const kill = whenIdle(
            contextSafe(() => {
              const stage = stageRef.current;
              if (!stage) return;

              const panels = panelRefs.current.filter(Boolean);
              const state = { target: 0, cur: 0 };

              const render = (p) => {
                // panels: z = distance ahead of camera
                panels.forEach((el, i) => {
                  const z = i - p;
                  const side = i % 2 === 0 ? 1 : -1;
                  let s, x, y, o, ry, split;
                  if (z >= 0) {
                    const d = 1 / (1 + z * 0.95);
                    s = d;
                    x = side * (1 - d) * 34; // vw drift toward corners
                    y = -side * (1 - d) * 9; // vh
                    ry = -side * Math.min(z, 1.2) * 9;
                    o = clamp(1.15 - z * 0.42, 0, 1);
                    split = clamp(z, 0, 1) * 6;
                  } else {
                    const k = -z;
                    s = 1 + k * 1.9;
                    x = -side * k * 40;
                    y = 0;
                    ry = side * k * 10;
                    o = clamp(1 - k * 2.2, 0, 1);
                    split = clamp(k, 0, 1) * 14;
                  }
                  gsap.set(el, {
                    xPercent: -50,
                    yPercent: -50,
                    x: `${x}vw`,
                    y: `${y}vh`,
                    scale: s,
                    rotationY: ry,
                    opacity: o,
                    zIndex: Math.round(1000 - z * 100),
                    visibility: o < 0.01 ? "hidden" : "visible",
                    filter:
                      split > 0.2
                        ? `drop-shadow(${split}px 0 0 color-mix(in srgb, var(--accent) 70%, transparent)) drop-shadow(${-split}px 0 0 color-mix(in srgb, var(--foreground) 45%, transparent))`
                        : "none",
                  });
                });

                const idx = Math.round(p);
                if (idx !== activeRef.current) {
                  activeRef.current = idx;
                  setActive(idx);
                }
              };

              render(0);

              const st = ScrollTrigger.create({
                trigger: stage,
                start: "top top",
                end: () => `+=${window.innerHeight * (N * 0.95)}`,
                pin: true,
                pinSpacing: true,
                anticipatePin: 1,
                invalidateOnRefresh: true,
                onUpdate: (self) => {
                  state.target = mapProgress(self.progress);
                },
              });

              // Smooth follow (lerp) so wheel jumps feel like a dolly
              const tick = () => {
                const diff = state.target - state.cur;
                if (Math.abs(diff) < 0.0004) {
                  if (state.cur !== state.target) {
                    state.cur = state.target;
                    render(state.cur);
                  }
                  return;
                }
                state.cur += diff * 0.12;
                render(state.cur);
              };
              gsap.ticker.add(tick);

              cleanup = () => {
                gsap.ticker.remove(tick);
                st.kill();
              };
            })
          );
          return () => {
            if (typeof kill === "function") kill();
            cleanup();
          };
        }
      );

      // Mobile: cards scale/fade in as they reach the centre, with a short RGB-split
      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray("[data-mcard]").forEach((card) => {
          const st = { trigger: card, start: "top 92%", end: "top 50%", scrub: true };
          gsap.fromTo(
            card,
            { scale: 0.92, opacity: 0.35 },
            { scale: 1, opacity: 1, ease: "none", scrollTrigger: st }
          );
          const shot = card.querySelector("[data-mshot]");
          const o = { v: 7 };
          gsap.to(o, {
            v: 0,
            ease: "none",
            scrollTrigger: st,
            onUpdate: () => {
              shot.style.filter =
                o.v > 0.3
                  ? `drop-shadow(${o.v}px 0 0 color-mix(in srgb, var(--accent) 70%, transparent)) drop-shadow(${-o.v}px 0 0 color-mix(in srgb, var(--foreground) 45%, transparent))`
                  : "none";
            },
          });
        });
      });

      // Header reveal (all sizes)
      mm.add("(min-width: 0px)", () => {
        gsap.from(".exp-head", {
          opacity: 0,
          y: 30,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: ".exp-head", start: "top 88%", once: true },
        });
      });

      return () => mm.revert();
    },
    { scope: container }
  );

  const cur = PROJECTS[active];

  return (
    <section
      id="projects"
      ref={container}
      className="relative border-b border-[var(--border-color)] scroll-mt-[120px]"
    >
      {/* ---------------- HEADER ---------------- */}
      <div className="max-w-[1800px] mx-auto px-5 sm:px-8 md:px-12 pt-20 md:pt-32 pb-10 md:pb-16">
        <div className="exp-head flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6">
          <div>
            <p className="text-[11px] md:text-sm font-mono text-[var(--accent)] uppercase tracking-[0.3em] mb-3 flex items-center gap-3">
              <span className="w-2 h-2 bg-[var(--accent)] rounded-full animate-pulse" />
              <ScrambleIn>( 03 ) — Work</ScrambleIn>
            </p>
            <SplitReveal
              as="h2"
              type="chars"
              effect="flip"
              stagger={0.05}
              duration={1.1}
              className="font-display text-[7vw] md:text-5xl lg:text-7xl xl:text-8xl font-black uppercase text-[var(--foreground)] tracking-tighter leading-[0.9]"
            >
              Projects
              <span className="text-[var(--accent)]">.</span>
            </SplitReveal>
          </div>
          <div className="md:max-w-md md:text-right">
            <p className="text-sm md:text-base opacity-60 leading-relaxed">
              Building responsive, high-performance frontends with React, Next.js, and modern UI
              systems.
            </p>
            <dl className="mt-5 grid grid-cols-2 gap-3 md:max-w-xs md:ml-auto">
              <Stat value={N} pad={2}>Projects shipped</Stat>
              <Stat value={TECH_COUNT} suffix="+">Technologies</Stat>
            </dl>
          </div>
        </div>
      </div>

      {/* ---------------- DESKTOP: pinned tunnel stage ---------------- */}
      <div
        ref={stageRef}
        className="hidden lg:block motion-reduce:!hidden relative h-screen w-full overflow-hidden bg-[var(--background)]"
      >
        {/* text layer */}
        <div className="absolute inset-0 pointer-events-none">
          {PROJECTS.map((p, i) => {
            const on = i === active;
            return (
              <div
                key={p.title}
                aria-hidden={!on}
                className={`absolute left-[4vw] bottom-[9vh] max-w-[34vw] transition-all duration-500 ease-out ${
                  on ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
                style={{ zIndex: 3000 }}
              >
                <h3 className="font-display font-black uppercase tracking-tighter leading-[0.95] text-[3vw] text-[var(--foreground)]">
                  {p.title}
                </h3>
                <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.25em] text-[var(--accent)]">
                  {p.kind}
                </p>
                <p className="mt-3 text-sm opacity-60 leading-relaxed line-clamp-3">{p.desc}</p>
                <div className="mt-4 pointer-events-auto">
                  <button
                    type="button"
                    tabIndex={on ? 0 : -1}
                    onClick={() => setOpen(i)}
                    className="cursor-dot-zone inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[var(--accent)] text-[var(--accent)] font-mono text-[11px] uppercase tracking-widest hover:bg-[var(--accent)] hover:text-[var(--background)] transition-colors"
                  >
                    View details <FiArrowUpRight />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* panels */}
        <div
          className="absolute inset-0"
          style={{ perspective: "1400px" }}
        >
          {PROJECTS.map((p, i) => (
            <div
              key={p.title}
              ref={(el) => (panelRefs.current[i] = el)}
              className="absolute left-1/2 top-1/2 w-[46vw] max-w-[860px] will-change-transform [backface-visibility:hidden]"
              style={{ left: "62%" }}
            >
              <Frame p={p} />
            </div>
          ))}
        </div>

        {/* HUD */}
        <div className="absolute top-6 left-[4vw] right-[4vw] flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] opacity-60 z-[4000] pointer-events-none">
          <span>Selected Work</span>
          <span>
            {pad(active + 1)} / {pad(N)}
          </span>
        </div>

        <span className="sr-only" aria-live="polite">
          {cur.title}
        </span>
      </div>

      {mounted &&
        createPortal(
          <>
        <div
          data-lenis-prevent
          className={`fixed top-0 right-0 h-full w-[min(560px,92vw)] z-[90001] bg-[var(--background)] border-l border-[var(--border-color)] p-10 overflow-y-auto transition-transform duration-500 ease-out ${
            open !== null ? "translate-x-0" : "translate-x-full"
          }`}
          aria-hidden={open === null}
        >
          {open !== null && (
            <>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close details"
                className="cursor-dot-zone absolute top-6 right-6 w-10 h-10 rounded-full border border-[var(--border-color)] flex items-center justify-center hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                <FiX />
              </button>
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-[var(--accent)]">
                {pad(open + 1)} — {PROJECTS[open].kind}
              </p>
              <h3 className="mt-3 font-display font-black uppercase tracking-tighter text-3xl leading-[0.95]">
                {PROJECTS[open].title}
              </h3>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-widest opacity-50">
                {PROJECTS[open].category}
              </p>
              <p className="mt-6 text-base leading-relaxed text-[var(--foreground)]">
                {PROJECTS[open].pitch}
              </p>
              {PROJECTS[open].desc.length > 90 && (
                <p className="mt-5 text-sm leading-relaxed opacity-70">{PROJECTS[open].desc}</p>
              )}
              <div className="mt-6">
                <Tags tags={allTags(PROJECTS[open])} />
              </div>
              {PROJECTS[open].link && (
                <a
                  href={PROJECTS[open].link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cursor-dot-zone mt-8 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--accent)] text-[var(--background)] font-mono text-[11px] uppercase tracking-widest hover:opacity-80 transition-opacity"
                >
                  Visit site <FiArrowUpRight />
                </a>
              )}
            </>
          )}
        </div>
        {open !== null && (
          <button
            type="button"
            aria-label="Close details"
            onClick={closeDrawer}
            className="fixed inset-0 z-[90000] bg-[var(--background)]/60 cursor-default"
          />
        )}

          </>,
          document.body
        )}

      {/* ---------------- MOBILE / REDUCED MOTION: stacked list ---------------- */}
      <ol className="lg:hidden motion-reduce:!block max-w-[1800px] mx-auto px-5 sm:px-8 md:px-12 pb-20 space-y-16">
        {PROJECTS.map((p, i) => (
          <li key={p.title}>
            <MobileCard p={p} i={i} />
          </li>
        ))}
      </ol>
      {/* ---------------- CTA ---------------- */}
      <div className="border-t border-[var(--border-color)] px-5 sm:px-8 md:px-12 py-16 md:py-24 flex flex-col items-center gap-6 md:gap-8 text-center">
        <p className="font-mono text-xs md:text-sm uppercase tracking-[0.2em] text-[var(--foreground)]">
          <ScrambleIn>Have a concept?</ScrambleIn>
        </p>
        <a
          href="mailto:mohamedasharafvpp@gmail.com"
          className="cursor-dot-zone group relative inline-block font-display text-3xl md:text-[4.5vw] font-black uppercase tracking-tight text-[var(--foreground)] transition-all duration-300 ease-out hover:text-[var(--accent)] hover:-translate-y-1"
        >
          <RollText>Hire Me</RollText>
          <span className="absolute left-0 -bottom-3 h-[4px] w-0 bg-[var(--accent)] rounded-full transition-all duration-300 ease-out group-hover:w-full" />
        </a>
      </div>
    </section>
  );
}
