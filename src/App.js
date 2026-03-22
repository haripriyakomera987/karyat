
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  CircleDot,
  Clock3,
  Menu,
  Orbit,
  ShieldCheck,
  Sparkles,
  Star,
  X,
} from "lucide-react";

/**
 * Production-ready React page
 *
 * Recommended file path:
 * src/App.jsx
 *
 * Move image assets into:
 * public/assets/
 *
 * Example asset names:
 * public/assets/karyat-logo.png
 * public/assets/hero-pattern.png
 * public/assets/platform-dashboard.png
 * public/assets/candidate-photo.png
 * public/assets/enterprise-icon.png
 * public/assets/recruiter-icon.png
 * public/assets/candidate-icon.png
 * public/assets/platform-icon.png
 * public/assets/accent-circle.png
 *
 * Required packages:
 * npm install framer-motion lucide-react
 */

const assets = {
  logo: "/assets/karyat-logo.png",
  heroPattern: "/assets/hero-pattern.png",
  platformDashboard: "/assets/platform-dashboard.png",
  candidatePhoto: "/assets/candidate-photo.png",
  enterpriseIcon: "/assets/enterprise-icon.png",
  recruiterIcon: "/assets/recruiter-icon.png",
  candidateIcon: "/assets/candidate-icon.png",
  platformIcon: "/assets/platform-icon.png",
  accentCircle: "/assets/accent-circle.png",
};

const navItems = [
  {
    label: "Platform",
    href: "#platform",
    items: ["AI matching", "Interview coordination", "Hiring analytics"],
  },
  {
    label: "Enterprise",
    href: "#enterprise",
    items: ["Hire faster", "Verified recruiter network", "Outcome-based hiring"],
  },
  {
    label: "Recruiter Network",
    href: "#network",
    items: ["Access enterprise demand", "Collaborative workflows", "Transparent payouts"],
  },
  {
    label: "Candidates",
    href: "#candidates",
    items: ["Verified profile", "AI matching", "Faster interviews"],
  },
];

const heroSlides = [
  {
    eyebrow: "For enterprises",
    title: "Hire talent faster with a verified global recruiter network.",
    description:
      "Karyat combines AI, verified recruiters, and outcome-based delivery to help hiring teams source, screen, and close the right talent with speed.",
    cta: "Hire Talent",
    secondary: "See Platform",
    badge: "24–48hr shortlist delivery",
    accent: "Enterprise",
  },
  {
    eyebrow: "For recruiter network",
    title: "The Platform for Modern Staffing Agencies.",
    description:
      "Build,manage and grow your staffing business.",
    cta: "Join Recruiter Network",
    secondary: "Explore Workflows",
    badge: "10K+ active recruiters",
    accent: "Recruiters",
  },
  {
    eyebrow: "For candidates",
    title: "Get Matched to the Right Roles, Faster",
    description:
      "Let AI and verified recruiters bring the right opportunities to you - faster and more relevant.",
    cta: "Find Jobs",
    secondary: "Browse Roles",
    badge: "500K+ candidate reach",
    accent: "Candidates",
  },
];

const stats = [
  { value: "24–48Hr", label: "Shortlist delivery", sub: "From role post to first shortlist" },
  { value: "10K+", label: "Active recruiters", sub: "Verified recruiter network" },
  { value: "500K+", label: "Candidates", sub: "Across core functions" },
  { value: "95%", label: "Placement success", sub: "Higher quality outcomes" },
  { value: "₹0", label: "Until you hire", sub: "Pay on success only" },
];

const audienceCards = [
  {
    id: "enterprise",
    image: assets.enterpriseIcon,
    title: "Enterprises",
    text: "Hire through a verified recruiter network with AI-assisted shortlisting and connected hiring workflows.",
    bullets: [
      "Post roles and activate the network",
      "Receive curated shortlists faster",
      "Track interviews, offers, and progress",
    ],
    cta: "Hire Talent",
  },
  {
    id: "network",
    image: assets.recruiterIcon,
    title: "Recruiter Network",
    text: "Access enterprise demand, collaborate in real time, and improve throughput with structured tools and AI support.",
    bullets: [
      "Live enterprise demand",
      "Submit and manage candidates",
      "Track payouts and placement performance",
    ],
    cta: "Join Network",
  },
  {
    id: "candidates",
    image: assets.candidateIcon,
    title: "Candidates",
    text: "Get matched to relevant roles, get discovered through trusted recruiters, and move faster to interviews.",
    bullets: ["Create a verified profile", "Get AI + recruiter matching", "Interview faster"],
    cta: "Find Jobs",
  },
];

const features = [
  { title: "AI Matching", icon: Sparkles },
  { title: "Verified Recruiter Network", icon: ShieldCheck },
  { title: "Interview Coordination", icon: Clock3 },
  { title: "Outcome-Based Delivery", icon: CheckCircle2 },
  { title: "Hiring Analytics", icon: CircleDot },
  { title: "Verified Candidate Flow", icon: ShieldCheck },
  { title: "AI + Human Screening", icon: Sparkles },
  { title: "Integrations", icon: CheckCircle2 },
  { title: "Faster Hiring Outcomes", icon: ArrowRight },
];

const wheelSteps = [
  {
    no: "01",
    title: "Platform intelligence",
    desc: "The platform captures role, recruiter, candidate, and outcome signals in one system.",
  },
  {
    no: "02",
    title: "Enterprise demand",
    desc: "Roles activate the network and start the hiring cycle.",
  },
  {
    no: "03",
    title: "Recruiters execute",
    desc: "Verified recruiters source and submit candidates quickly.",
  },
  {
    no: "04",
    title: "Candidates engage",
    desc: "Profiles, screening, and interviews move in one connected flow.",
  },
  {
    no: "05",
    title: "AI learns from outcomes",
    desc: "Signals from activity, fit, and placements improve the system.",
  },
  {
    no: "06",
    title: "Matching compounds",
    desc: "Every successful hire strengthens the marketplace for the next one.",
  },
];

const openRoles = [
  { company: "Google Pay", title: "Senior Product Designer", meta: "Bangalore · Hybrid · ₹30–50L", match: "98%" },
  { company: "CRED", title: "Data Analyst", meta: "Bangalore · Hybrid · ₹32–45L", match: "92%" },
  { company: "Infosys", title: "Fullstack Developer", meta: "Bangalore · Hybrid · ₹21–38L", match: "95%" },
  { company: "Wipro", title: "Oracle Engineer", meta: "Bangalore · Hybrid · ₹20–25L", match: "91%" },
  { company: "Capgemini", title: "AI / ML Engineer", meta: "Bangalore · Hybrid · ₹30–40L", match: "97%" },
];

const stories = [
  {
    quote:
      "Karyat didn’t just find us a developer. They found us the person who built our entire product. That is not hiring — that is leverage.",
    name: "Rahul Sharma",
    role: "Founder",
    type: "Enterprise",
  },
  {
    quote:
      "The transparency and quality of mandates is incomparable. I place faster, earn better, and enjoy recruiting again.",
    name: "V Vijay Nair",
    role: "Independent Recruiter",
    type: "Recruiter",
  },
  {
    quote:
      "Karyat found my dream role in days. For the first time, the process felt relevant, fast, and personal.",
    name: "Ananya Krishnan",
    role: "Senior Analyst",
    type: "Candidate",
  },
];

function Container({ children, className = "" }) {
  return <div className={` ${className}`}>{children}</div>;
}

function PrimaryButton({ children, className = "", href }) {
  const classes = `inline-flex items-center justify-center rounded-2xl bg-[#155c5d] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_18px_50px_rgba(21,92,93,0.24)] ring-1 ring-white/10 transition duration-300 hover:-translate-y-0.5 hover:bg-[#1e3a3a] hover:shadow-[0_24px_60px_rgba(30,58,58,0.28)] ${className}`;

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return <button className={classes}>{children}</button>;
}

function SecondaryButton({ children, className = "", href }) {
  const classes = `inline-flex items-center justify-center rounded-2xl border border-black/10 bg-white/80 px-6 py-3.5 text-sm font-semibold text-[#111] backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-[#155c5d]/20 hover:bg-white ${className}`;

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return <button className={classes}>{children}</button>;
}

function SiteLogo({ className = "h-12 w-auto lg:h-14" }) {
  return <img src={assets.logo} alt="Karyat logo" className={className} />;
}

function DropdownNav() {
  const [open, setOpen] = useState(null);

  return (
    <nav className="hidden items-center gap-2 lg:flex">
      {navItems.map((item) => (
        <div
          key={item.label}
          className="relative"
          onMouseEnter={() => setOpen(item.label)}
          onMouseLeave={() => setOpen(null)}
        >
          <a
            href={item.href}
            className="flex items-center gap-1 rounded-xl px-4 py-2 text-[15px] font-medium text-black/75 transition hover:bg-black/[0.04] hover:text-black"
          >
            {item.label}
            {/* <ChevronDown className="h-4 w-4" /> */}
             <img src={assets.heroPattern} alt="Candidate icon" className="h-3 w-3 rounded-full object-cover" />
          </a>
          <AnimatePresence>
            {open === item.label && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.16 }}
                className="absolute left-0 top-full z-50 mt-2 w-72 rounded-2xl border border-black/5 bg-white p-3 shadow-[0_20px_40px_rgba(0,0,0,0.08)]"
              >
                {item.items.map((sub) => (
                  <a
                    key={sub}
                    href={item.href}
                    className="block rounded-xl px-3 py-3 text-sm text-black/70 transition hover:bg-[#f5f7f6] hover:text-black"
                  >
                    {sub}
                  </a>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </nav>
  );
}

function HeroVisual({ accent }) {
  return (
    <div className="relative min-h-[620px] overflow-hidden ">
      {/* <img
        src={assets.heroPattern}
        alt="Background pattern"
        className="absolute left-1/2 top-1/2 w-[92%] max-w-[920px] -translate-x-1/2 -translate-y-1/2 opacity-90"
      /> */}
      <div className="absolute inset-0 " />
      {/* <div className="absolute inset-x-10 top-10 h-24 rounded-full bg-white/35 blur-3xl" /> */}

      {/* <div className="absolute left-8 top-8 rounded-full border border-[#155c5d]/15 bg-white/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#155c5d] shadow-sm backdrop-blur">
        {accent}
      </div> */}

      {/* <div className="absolute right-6 top-8 w-[260px] rounded-[28px] bg-white/95 p-5 shadow-[0_18px_40px_rgba(0,0,0,0.10)] ring-1 ring-black/5 backdrop-blur">
        <div className="flex items-start gap-4">
          <img src={assets.candidateIcon} alt="Candidate icon" className="h-14 w-14 rounded-full object-cover" />
          <div>
            <div className="text-base font-bold">Kavya Suresh</div>
            <div className="mt-1 text-sm leading-6 text-black/65">
              Data Scientist · 6 years · verified profile · ready for interview
            </div>
          </div>
        </div>
      </div> */}
{/* 
      <div className="absolute bottom-10 left-8 rounded-[28px] bg-white/95 px-6 py-5 shadow-[0_18px_40px_rgba(0,0,0,0.10)] ring-1 ring-black/5">
        <div className="flex items-center gap-3 text-[#d8a300]">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-5 w-5 fill-current" />
          ))}
        </div>
        <div className="mt-2 text-sm font-medium text-black/65">Rated by recruiters and hiring teams</div>
      </div> */}

      {/* <div className="absolute bottom-0 left-1/2 flex h-[520px] w-[370px] -translate-x-1/2 items-end justify-center overflow-hidden rounded-t-[42px] bg-[linear-gradient(180deg,rgba(255,255,255,0.50),rgba(219,233,229,0.25))] shadow-[0_20px_60px_rgba(0,0,0,0.08)] ring-1 ring-white/60">
        <img src={assets.candidatePhoto} alt="Candidate" className="h-[505px] w-auto object-contain drop-shadow-[0_28px_50px_rgba(0,0,0,0.14)]" />
      </div> */}

<div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex h-[520px] w-[370px] items-end justify-start overflow-visible rounded-t-[42px] ">

  {/* IMAGE */}
  <img
    src={assets.candidatePhoto}
    alt="Candidate"
    className="h-[505px] w-auto object-contain"
  />

  {/* ⭐ STARS (NOW ON IMAGE) */}
  <div className="absolute bottom-20 left-[-40px] z-20 rounded-[20px] bg-white/95 px-4 py-2 shadow-lg">
    <div className="flex items-center gap-2 text-[#d8a300]">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-current" />
      ))}
    </div>
  </div>
<div className="absolute right-[-40px] bottom-[220px] w-[260px] rounded-[28px] bg-white/95 p-3 shadow-lg">
  
  {/* ROW 1: Image + Name */}
  <div className="flex items-center gap-3">
    <img
      src={assets.candidateIcon}
      className="h-12 w-12 rounded-full"
    />
    <div className="font-bold">
      Kavya Suresh
    </div>
  </div>

  {/* ROW 2: Description */}
  <div className="text-sm text-black/65 mt-2">
    Data Scientist · 6 years · verified profile · ready for interview
  </div>

</div>

</div>
      <img src={assets.accentCircle} alt="Accent circle" className="absolute bottom-20 right-12 h-20 w-20 opacity-90" />
    </div>
  );
}

function HiringWheel() {
  const wheelItems = [
    { label: "Platform", x: "50%", y: "8%", icon: assets.platformIcon },
    { label: "Enterprise", x: "82%", y: "28%", icon: assets.enterpriseIcon },
    { label: "Recruiters", x: "82%", y: "72%", icon: assets.recruiterIcon },
    { label: "Candidates", x: "50%", y: "92%", icon: assets.candidateIcon },
    { label: "AI Learning", x: "18%", y: "72%", icon: assets.platformIcon },
    { label: "Outcomes", x: "18%", y: "28%", icon: assets.enterpriseIcon },
  ];

  return (
    <div className="relative mx-auto h-[420px] w-[420px] max-w-full">
      {/* <img
        src={assets.heroPattern}
        alt="Wheel pattern"
        className="absolute left-1/2 top-1/2 w-full -translate-x-1/2 -translate-y-1/2 opacity-70"
      /> */}

      <div className="absolute left-1/2 top-1/2 flex h-40 w-40 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#155c5d] text-center text-white shadow-[0_18px_45px_rgba(11,111,103,0.30)]">
        <div>
          <Orbit className="mx-auto h-7 w-7" />
          <div className="mt-3 text-lg font-bold leading-tight">Hiring Wheel</div>
          <div className="mt-1 text-xs uppercase tracking-[0.2em] text-white/80">Karyat</div>
        </div>
      </div>

      {wheelItems.map((item, index) => (
        <div
          key={item.label}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: item.x, top: item.y }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.06 }}
            className="min-w-[118px] rounded-2xl border border-[#155c5d]/10 bg-white px-4 py-3 text-center shadow-[0_14px_35px_rgba(0,0,0,0.08)]"
          >
            <img src={item.icon} alt={item.label} className="mx-auto h-10 w-10 object-contain" />
            <div className="mt-2 text-[11px] font-bold tracking-[0.2em] text-[#155c5d]">0{index + 1}</div>
            <div className="mt-1 text-sm font-semibold text-black/80">{item.label}</div>
          </motion.div>
        </div>
      ))}
    </div>
  );
}

function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button onClick={() => setOpen(true)} className="rounded-xl border border-black/10 bg-white p-2.5" aria-label="Open menu">
        <Menu className="h-5 w-5" />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-black/30 backdrop-blur-sm"
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 340, damping: 34 }}
              className="absolute right-0 top-0 h-full w-[88%] max-w-sm bg-white p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4">
                <SiteLogo className="h-10 w-auto" />
                <button onClick={() => setOpen(false)} className="rounded-xl border border-black/10 p-2.5" aria-label="Close menu">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-8 space-y-5">
                {navItems.map((item) => (
                  <div key={item.label} className="rounded-2xl border border-black/6 bg-[#f7f8f8] p-4">
                    <a href={item.href} onClick={() => setOpen(false)} className="text-base font-semibold text-black">
                      {item.label}
                    </a>
                    <div className="mt-3 space-y-2 text-sm text-black/65">
                      {item.items.map((sub) => (
                        <div key={sub}>{sub}</div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <PrimaryButton className="mt-8 w-full" href="#enterprise">
                Hire Talent
              </PrimaryButton>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  const [activeSlide, setActiveSlide] = useState(0);
  const currentSlide = useMemo(() => heroSlides[activeSlide], [activeSlide]);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <main className="min-h-screen bg-[#f7f5f3] text-[#0f1111] bg-[radial-gradient(circle_at_top_left,rgba(73,125,127,0.12),transparent_26%),radial-gradient(circle_at_top_right,rgba(21,92,93,0.08),transparent_24%),linear-gradient(180deg,#f7f5f3_0%,#ffffff_42%,#f7f5f3_100%)]">
      <header className="sticky top-0 z-[70] ">
        <Container className=" flex h-20 items-center justify-between  border border-white bg-white px-5 shadow-[0_18px_60px_rgba(0,0,0,0.06)] backdrop-blur-xl">
          <a href="#top" className="flex items-center">
            <SiteLogo />
          </a>

          <DropdownNav />

          <div className="hidden items-center gap-3 lg:flex">
            <button className="rounded-xl border border-black/10 bg-white px-4 py-2 text-sm font-medium text-black/75">
              India
            </button>
            <PrimaryButton href="#enterprise">Login</PrimaryButton>
          </div>

          <MobileNav />
        </Container>
      </header>

      <section id="top" className="relative overflow-hidden px-4 lg:px-8">
        <Container className="grid gap-14 py-12 lg:grid-cols-[1.02fr_0.98fr] lg:py-20">
          <div className="flex flex-col justify-center">
            <motion.div
              key={currentSlide.eyebrow}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="mb-6 inline-flex w-fit items-center gap-2 rounded-full bg-[#155c5d] px-5 py-2.5 text-sm font-medium text-white shadow-sm"
            >
              <span className="h-2 w-2 rounded-full bg-white" />
              Infrastructure for the future of work(er)
            </motion.div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
              >
                {/* <div className="text-sm font-semibold uppercase tracking-[0.24em] text-[#155c5d]">
                  {currentSlide.eyebrow}
                </div> */}
                <h1 className="mt-4 max-w-3xl text-5xl font-semibold leading-[0.98] tracking-[-0.04em] lg:text-[84px]">
                  {currentSlide.title}
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-8 text-black/68">{currentSlide.description}</p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <PrimaryButton href="#enterprise">{currentSlide.cta}</PrimaryButton>
                  {/* <SecondaryButton href="#platform">{currentSlide.secondary}</SecondaryButton> */}
                </div>
                <div className="mt-8 inline-flex rounded-full  px-4 py-2 text-sm font-semibold text-[#155c5d] shadow-sm">
                  {/* {currentSlide.badge} */}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-10 flex items-center gap-3">
              {heroSlides.map((slide, idx) => (
                <button
                  key={slide.eyebrow}
                  onClick={() => setActiveSlide(idx)}
                  className={`h-2.5 rounded-full transition ${idx === activeSlide ? "w-12 bg-[#155c5d]" : "w-6 bg-black/15 hover:bg-black/25"}`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>

          <HeroVisual accent={currentSlide.accent} />
        </Container>
      </section>

      <section className="py-8 lg:py-10">
        <Container className=" grid grid-cols-2 gap-y-8 lg:gap-x-8 bg-[#155c5d] px-3 py-5 text-white shadow-[0_20px_60px_rgba(21,92,93,0.18)] lg:grid-cols-5 lg:px-8">
          {stats.map((item, index) => (
            <div
              key={item.label}
              className={`${index < stats.length - 1 ? "lg:border-r lg:border-white/35" : ""}`}
            >
              <div className="text-2xl font-semibold tracking-tight">{item.value}</div>
              <div className="mt-1 text-sm font-bold uppercase tracking-[0.14em] text-white/95">{item.label}</div>
              <div className="mt-1 text-sm text-white/72">{item.sub}</div>
            </div>
          ))}
        </Container>
      </section>

      <section id="platform" className="bg-white/70 py-16 lg:py-24 lg:px-8">
        <Container>
          <div className="text-sm font-semibold uppercase tracking-[0.24em] text-[#155c5d]">Platform first</div>
          <h2 className="mt-3 max-w-3xl text-2xl font-semibold tracking-tight lg:text-5xl">
            The connected platform behind the hiring wheel.
          </h2>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-black/68">
            Karyat sits at the center of enterprise demand, recruiter execution, candidate engagement, and AI learning — turning every hiring cycle into a smarter next one.
          </p>
          <div className="mt-10 grid gap-8 lg:mt-14 lg:gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
            <HiringWheel />
            <div className="grid gap-6 md:grid-cols-2">
              {wheelSteps.map((item) => (
                <motion.div
                  whileHover={{ y: -4 }}
                  key={item.no}
                  className="rounded-[28px] border border-black/8 bg-[#f2f8f9] p-7 shadow-sm"
                >
                  <div className="text-sm font-bold tracking-[0.22em] text-[#155c5d]">{item.no}</div>
                  <div className="mt-3 text-2xl font-bold leading-tight">{item.title}</div>
                  <div className="mt-3 text-black/66">{item.desc}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20 lg:py-24 lg:px-8">
        <Container>
          <div className="text-sm font-semibold uppercase tracking-[0.24em] text-[#155c5d]">Multiple participants. One hiring outcome.</div>
          <h2 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight lg:text-5xl">
            One premium system for enterprises, recruiters, and candidates.
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {audienceCards.map((card) => (
              <motion.div
                whileHover={{ y: -6 }}
                id={card.id}
                key={card.title}
                className="group rounded-[32px] border border-white/80 bg-[linear-gradient(180deg,#ffffff_0%,#f2f8f9_100%)] p-8 shadow-[0_20px_55px_rgba(15,23,42,0.06)]"
              >
                <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl bg-[#497d7f]/14 ring-1 ring-[#497d7f]/20">
                  <img src={card.image} alt={card.title} className="h-9 w-9 object-contain" />
                </div>
                <div className="mt-6 text-2xl font-bold tracking-tight">{card.title}</div>
                <p className="mt-4 text-base leading-7 text-black/68">{card.text}</p>
                <div className="mt-6 space-y-3">
                  {card.bullets.map((bullet) => (
                    <div key={bullet} className="flex gap-3 text-sm text-black/72">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#155c5d]" />
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>
                <PrimaryButton className="mt-8" href={`#${card.id}`}>
                  {card.cta}
                </PrimaryButton>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 lg:py-24 lg:px-8">
        <Container>
          <div className="text-sm font-semibold uppercase tracking-[0.24em] text-[#155c5d]">Platform features</div>
          <h2 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight lg:text-5xl">
            Beyond job boards and agencies.
          </h2>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-black/68">
            Karyat combines AI-powered tools, a curated recruiter network, and outcome-based delivery so hiring teams move faster with more control.
          </p>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="group rounded-[26px] border border-white/80 bg-[linear-gradient(180deg,#ffffff_0%,#f2f8f9_100%)] p-5 transition duration-300 hover:-translate-y-1.5 hover:border-[#155c5d]/20 hover:bg-white hover:shadow-[0_20px_55px_rgba(15,23,42,0.08)]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#497d7f]/14 text-[#155c5d] ring-1 ring-[#497d7f]/20">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="mt-4 text-lg font-semibold">{feature.title}</div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>



      {/* <section className="bg-white py-20">
        <Container className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="flex flex-col justify-center">
            <div className="text-sm font-semibold uppercase tracking-[0.24em] text-[#155c5d]">See Karyat in action</div>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight lg:text-5xl">
              From job creation to hiring closure in one connected workflow.
            </h2>
            <p className="mt-5 text-lg leading-8 text-black/68">
              Activate the recruiter network, review AI-ranked candidates, coordinate interviews, and move from shortlist to hire without fragmented tools.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <PrimaryButton href="#platform">See the Platform</PrimaryButton>
              <SecondaryButton href="#enterprise">Book a Demo</SecondaryButton>
            </div>
          </div>

          <div className="rounded-[36px] border border-white/80 bg-[linear-gradient(180deg,#ffffff_0%,#f2f8f9_100%)] p-5 shadow-[0_24px_70px_rgba(15,23,42,0.08)]">
            <img src={assets.platformDashboard} alt="Platform dashboard" className="w-full rounded-[26px] object-cover shadow-sm" />
          </div>
        </Container>
      </section> */}

      <section id="candidates" className="py-20 lg:px-8">
        <Container>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="text-sm font-semibold uppercase tracking-[0.24em] text-[#155c5d]">Open roles</div>
              <h2 className="mt-3 text-4xl font-semibold tracking-tight lg:text-5xl">Roles live on the platform.</h2>
            </div>
            <a href="#candidates" className="text-base font-semibold text-[#155c5d]">
              Browse all jobs
            </a>
          </div>

          <div className="mt-10 space-y-4">
            {openRoles.map((role) => (
              <div
                key={role.title}
                className="flex flex-col gap-5 rounded-[30px] border border-white/80 bg-[linear-gradient(180deg,#ffffff_0%,#f9fbfb_100%)] p-6 shadow-[0_18px_50px_rgba(15,23,42,0.05)] md:flex-row md:items-center md:justify-between"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-[#f2f8f9]">
                    <img src={assets.candidateIcon} alt="Candidate" className="h-8 w-8 object-contain" />
                  </div>
                  <div>
                    <div className="text-sm text-black/50">Posted recently</div>
                    <div className="mt-1 text-2xl font-semibold">{role.title}</div>
                    <div className="mt-1 font-medium text-black/72">{role.company}</div>
                    <div className="mt-2 text-sm text-black/55">{role.meta}</div>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <div className="rounded-full bg-[#497d7f] px-4 py-2 text-sm font-bold text-[#155c5d]">
                    {role.match} Match
                  </div>
                  <PrimaryButton href="#candidates" className="px-5">
                    Apply
                  </PrimaryButton>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 lg:px-8">
        <Container>
          <div className="text-sm font-semibold uppercase tracking-[0.24em] text-[#155c5d]">Participant stories</div>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight lg:text-5xl">Real people. Real results.</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {stories.map((story) => (
              <div
                key={story.name}
                className="rounded-[32px] border border-white/80 bg-[linear-gradient(180deg,#ffffff_0%,#f9fbfb_100%)] p-8 shadow-[0_18px_55px_rgba(15,23,42,0.06)]"
              >
                <p className="text-lg leading-8 text-black/78">“{story.quote}”</p>
                <div className="mt-8 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-[#f2f8f9]">
                    <img src={assets.candidateIcon} alt={story.name} className="h-8 w-8 object-contain" />
                  </div>
                  <div>
                    <div className="font-bold">{story.name}</div>
                    <div className="text-sm text-black/58">{story.role}</div>
                  </div>
                </div>
                <div className="mt-5 inline-flex rounded-full bg-[#497d7f] px-4 py-2 text-sm font-semibold text-[#155c5d]">
                  {story.type}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 lg:px-8">
        <Container>
          <div className="relative overflow-hidden rounded-[40px] bg-[linear-gradient(135deg,#151516_0%,#1e3a3a_100%)] px-8 py-12 text-white shadow-[0_30px_90px_rgba(0,0,0,0.18)] lg:px-12">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#497d7f]/20 blur-3xl" />
            <div className="absolute -bottom-24 left-10 h-56 w-56 rounded-full bg-white/5 blur-3xl" />
            <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <div className="text-sm font-semibold uppercase tracking-[0.24em] text-[#82d1c6]">
                  Ready to build with Karyat?
                </div>
                <h2 className="mt-4 max-w-2xl text-4xl font-semibold leading-tight tracking-tight lg:text-5xl">
                  Recruitment reimagined — where AI, data, and human expertise converge.
                </h2>
                <p className="mt-5 max-w-xl text-lg leading-8 text-white/72">
                  Work without the right talent is just effort. Talent without the right work is just potential. Karyat connects both.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 lg:justify-end">
                <PrimaryButton href="#enterprise">Hire Talent</PrimaryButton>
                <SecondaryButton
                  href="#network"
                  className="border-white/15 bg-white/10 text-white hover:border-white/25 hover:bg-white/15"
                >
                  Join Network
                </SecondaryButton>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <footer className="bg-[#151516] text-white">
        <Container className="grid gap-10 py-16 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1fr]">
          <div>
            <SiteLogo className="h-12 w-auto" />
            <p className="mt-5 max-w-md text-white/68">
              Infrastructure for the future of work(er). A hiring platform connecting enterprises, recruiter networks, and candidates through AI and outcomes.
            </p>
          </div>
          <div>
            <div className="text-sm font-semibold uppercase tracking-[0.18em] text-white/62">Platform</div>
            <div className="mt-4 space-y-3 text-white/84">
              <div>AI Recruiting</div>
              <div>Talent Sourcing</div>
              <div>Interview Coordination</div>
              <div>Candidate Experience</div>
            </div>
          </div>
          <div>
            <div className="text-sm font-semibold uppercase tracking-[0.18em] text-white/62">Solutions</div>
            <div className="mt-4 space-y-3 text-white/84">
              <div>Enterprise</div>
              <div>Recruiters</div>
              <div>Candidates</div>
              <div>Hiring Marketplace</div>
            </div>
          </div>
          <div>
            <div className="text-sm font-semibold uppercase tracking-[0.18em] text-white/62">Contact</div>
            <div className="mt-4 space-y-3 text-white/84">
              <div>info@karyat.in</div>
              <div>+91 78997 93657</div>
              <div>Book a demo</div>
              <div>Join recruiter network</div>
            </div>
          </div>
        </Container>
        <div className="border-t border-white/10 py-5 text-center text-sm text-white/54">
          © 2026 Karyat. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
