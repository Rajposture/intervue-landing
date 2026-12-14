import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";

import RoleSelectionModal from "./components/RoleSelectionModal";
import BlurText from "./components/ui/BlurText";
import CountUp from "./components/ui/CountUp";
import ShinyText from "./components/ui/ShinyText";
import SpotlightCard from "./components/ui/SpotlightCard";
import ScrollProgress from "./components/ui/ScrollProgress";
import FaqAccordion from "./components/ui/FaqAccordion";
import InteractiveBackground from "./components/ui/InteractiveBackground";
import TiltCard from "./components/ui/TiltCard";
import { SIGN_IN_URL, SIGN_UP_URL, BOT_URL, CONTACT_EMAIL, GITHUB_URL, asset } from "./config";
import { BRAND_PATHS } from "./brandIcons";


/* ─── INLINE SVG ICONS ─── */
const Icon = {
  ArrowRight: () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
  ),
  CheckCircle: () => (
    <svg width="11" height="11" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="#2563EB" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
  ),
  Play: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="#2563eb"><polygon points="5 3 19 12 5 21 5 3"/></svg>
  ),
  Board: () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
  ),
  Code: () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
  ),
  Video: () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>
  ),
  Bar: () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
  ),
  ChevronRight: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
  ),
  Google: () => (
    <svg width="16" height="16" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
  ),
  ChevronDown: () => (
    <svg className="chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
  ),
  Menu: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
  ),
  Close: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
  ),
  Github: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
  ),
};

/* ─── BRAND LOGOS for marquee ─── */
const BRAND_LOGOS = [
  { name: "Stripe", svg: <svg height="20" viewBox="0 0 60 25" fill="none"><path d="M27.16 10.07c0-1.1.9-1.52 2.39-1.52 2.14 0 4.84.65 6.98 1.8V4.28C34.28 3.4 32.1 3 29.55 3c-5.37 0-8.95 2.8-8.95 7.47 0 7.28 10.04 6.12 10.04 9.26 0 1.3-1.13 1.72-2.71 1.72-2.35 0-5.35-.97-7.72-2.28v6.18C22.73 26.24 25.2 27 27.84 27c5.51 0 9.3-2.72 9.3-7.47-.02-7.87-10.08-6.46-9.98-9.46zM0 27.58l6.97-1.5V3.95L0 5.45v22.13zM47.64 3.93l-4.42 1-.02 17.67c0 3.27 2.45 5.4 5.72 5.4 1.81 0 3.13-.33 3.86-.72v-5.18c-.7.28-4.16.65-4.16-1.97V10.4h4.16V4.95h-4.16l.02-1.02zM56 9.43v18.15H63V3.95L56 5.63V9.43z" fill="#635BFF"/></svg> },
  { name: "Figma", svg: <svg height="20" viewBox="0 0 38 56" fill="none"><path d="M19 28a9 9 0 1 1 18 0 9 9 0 0 1-18 0z" fill="#1ABCFE"/><path d="M1 46a9 9 0 0 1 9-9h9v9a9 9 0 0 1-18 0z" fill="#0ACF83"/><path d="M19 1v18h9a9 9 0 0 0 0-18h-9z" fill="#FF7262"/><path d="M1 10a9 9 0 0 0 9 9h9V1H10A9 9 0 0 0 1 10z" fill="#F24E1E"/><path d="M1 28a9 9 0 0 0 9 9h9V19H10a9 9 0 0 0-9 9z" fill="#A259FF"/></svg> },
  { name: "Vercel", svg: <svg height="18" viewBox="0 0 1155 1000" fill="none"><path d="M577.344 0L1154.69 1000H0L577.344 0Z" fill="#000"/></svg> },
  { name: "Notion", svg: <svg height="20" viewBox="0 0 100 100" fill="none"><rect width="100" height="100" rx="18" fill="#fff"/><path d="M23 22c3.2 2.5 4.4 2.3 10.4 1.9l56.5-3.4c1.2 0 .1-1.2-.4-1.4l-9.4-6.8c-1.8-1.3-4.2-2.8-8.8-2.4L17 13.7c-2 .2-2.4 1.2-1.6 2L23 22z" fill="#000"/><path d="M25.9 33.2V87c0 3 1.5 4.1 4.9 3.9l62.3-3.6c3.4-.2 4.2-2.3 4.2-4.8V28.8c0-2.5-1-3.8-3.2-3.6L30 28.7c-2.4.2-4.1 1.5-4.1 4.5z" fill="#000"/><path d="M76 35.4L56.6 36.7V31L76 29.7v5.7z" fill="#fff"/><rect x="40" y="45" width="20" height="3" rx="1.5" fill="#fff"/><rect x="40" y="55" width="30" height="3" rx="1.5" fill="#fff"/><rect x="40" y="65" width="25" height="3" rx="1.5" fill="#fff"/></svg> },
  { name: "Linear", svg: <svg height="20" viewBox="0 0 100 100" fill="none"><defs><linearGradient id="lg1" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#5E6AD2"/><stop offset="1" stopColor="#7C83F7"/></linearGradient></defs><rect width="100" height="100" rx="22" fill="url(#lg1)"/><path d="M16 71.3L28.7 84l56.3-56.3L72.3 16 16 71.3z" fill="white"/><path d="M16 56.8L43.2 84l-27.2-.1V56.8z" fill="white"/><path d="M43.2 16L16 43.2V16h27.2z" fill="white"/></svg> },
  { name: "Supabase", svg: <svg height="20" viewBox="0 0 109 113" fill="none"><path d="M63.708 110.284c-2.86 3.601-8.655 1.628-8.755-2.97l-1.358-57.897h38.887c7.061 0 10.989 8.06 6.578 13.537L63.708 110.284z" fill="url(#sb_a)"/><path d="M63.708 110.284c-2.86 3.601-8.655 1.628-8.755-2.97l-1.358-57.897h38.887c7.061 0 10.989 8.06 6.578 13.537L63.708 110.284z" fill="url(#sb_b)" fillOpacity=".2"/><path d="M45.317 2.071C48.177-1.53 53.972.443 54.072 5.041l.922 57.897H16.107c-7.061 0-10.989-8.06-6.578-13.537L45.317 2.071z" fill="#3ECF8E"/><defs><linearGradient id="sb_a" x1="53.974" y1="54.974" x2="94.163" y2="71.829" gradientUnits="userSpaceOnUse"><stop stopColor="#249361"/><stop offset="1" stopColor="#3ECF8E"/></linearGradient><linearGradient id="sb_b" x1="36.156" y1="30.578" x2="54.484" y2="65.081" gradientUnits="userSpaceOnUse"><stop/><stop offset="1" stopOpacity="0"/></linearGradient></defs></svg> },
  { name: "GitHub", svg: <svg height="20" viewBox="0 0 24 24" fill="#24292e"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg> },
  { name: "Shopify", svg: <svg height="20" viewBox="0 0 256 292"><path d="M223.773 55.2c-.22-1.626-1.626-2.494-2.713-2.604-1.087-.11-23.745-1.737-23.745-1.737s-15.819-15.6-17.556-17.337c-1.737-1.737-5.1-1.196-6.407-.768-.11 0-3.473 1.087-9.1 2.823-5.427-15.71-14.97-30.14-31.878-30.14-.437 0-.987 0-1.426.11C126.167 1.737 121.507 0 117.497 0 85.84 0 70.67 40.12 65.903 60.518c-12.924 3.912-22.138 6.846-23.225 7.166-7.274 2.274-7.494 2.494-8.471 9.33C33.55 82.23 8 280.592 8 280.592L190.407 292l69.916-14.97S223.993 56.826 223.773 55.2z" fill="#95BF47"/><path d="M221.06 52.597c-1.087-.11-23.745-1.737-23.745-1.737s-15.819-15.6-17.556-17.337c-.66-.66-1.537-.987-2.494-.987l-13.004 265.464 69.916-14.97S223.993 56.826 223.773 55.2c-.22-1.626-1.626-2.494-2.713-2.604z" fill="#5E8E3E"/><path d="M128.78 105.015l-8.581 25.59s-7.494-3.912-16.677-3.912c-13.443 0-14.09 8.471-14.09 10.567 0 11.614 30.25 16.017 30.25 43.145 0 21.34-13.553 35.1-31.878 35.1-21.9 0-33.074-13.663-33.074-13.663l5.866-19.496s11.504 9.88 21.23 9.88c6.297 0 8.9-4.999 8.9-8.58 0-15.052-24.823-15.71-24.823-40.643 0-20.923 14.97-41.187 45.11-41.187 11.614-.11 17.777 3.2 17.777 3.2z" fill="#FFF"/></svg> },
];

const FEATURES = [
  {
    tag: "LIVE COLLABORATION",
    title: "Code together, hire faster",
    body: "A shared environment that mirrors the real engineering experience. Candidates and interviewers work in the same editor, with real-time execution, cursors, and voice — no context switching.",
    bullets: ["Shared cursor awareness across participants", "Run code in 12+ languages with instant output", "Persistent session history for async review"],
    visual: "code",
  },
  {
    tag: "INTERVIEW INTELLIGENCE",
    title: "AI Face detection, in every session",
    body: "InterVue's inference layer watches the session and provides structured scoring rubrics, live suggestions, and post-session reports that reduce interviewer bias and improve signal.",
    bullets: ["Automated rubric scoring per competency", "Bias detection flags on subjective language", "Candidate report exportable to ATS"],
    visual: "video",
  },
  {
    tag: "HIRING ANALYTICS",
    title: "Turn pipeline data into decisions",
    body: "Aggregate interview data across your entire organization. Identify patterns in hiring velocity, score distributions, and funnel health — before the headcount misses.",
    bullets: ["Cohort comparison by role, team, level", "Funnel conversion with time-to-hire metrics", "HRIS integrations via REST and webhooks"],
    visual: "analytics",
  },
];

const COMPARISON = [
  { label: "Setup time", old: "2–3 days", next: "5 minutes" },
  { label: "AI scoring", old: "Manual", next: "Automated" },
  { label: "Proctoring", old: "None", next: "Built-in AI" },
  { label: "Candidate report", old: "Hours later", next: "Instant" },
  { label: "Bias detection", old: "No", next: "Yes" },
  { label: "Code execution", old: "Screen share only", next: "Real-time sandbox" },
];

const SlackLogo = () => (
  <svg viewBox="0 0 127 127" width="22" height="22" aria-hidden="true">
    <path d="M27.2 80c0 7.3-5.9 13.2-13.2 13.2C6.7 93.2.8 87.3.8 80c0-7.3 5.9-13.2 13.2-13.2h13.2V80zm6.6 0c0-7.3 5.9-13.2 13.2-13.2 7.3 0 13.2 5.9 13.2 13.2v33c0 7.3-5.9 13.2-13.2 13.2-7.3 0-13.2-5.9-13.2-13.2V80z" fill="#E01E5A"/>
    <path d="M47 27c-7.3 0-13.2-5.9-13.2-13.2C33.8 6.5 39.7.6 47 .6c7.3 0 13.2 5.9 13.2 13.2V27H47zm0 6.7c7.3 0 13.2 5.9 13.2 13.2 0 7.3-5.9 13.2-13.2 13.2H13.9C6.6 60.1.7 54.2.7 46.9c0-7.3 5.9-13.2 13.2-13.2H47z" fill="#36C5F0"/>
    <path d="M99.9 46.9c0-7.3 5.9-13.2 13.2-13.2 7.3 0 13.2 5.9 13.2 13.2 0 7.3-5.9 13.2-13.2 13.2H99.9V46.9zm-6.6 0c0 7.3-5.9 13.2-13.2 13.2-7.3 0-13.2-5.9-13.2-13.2V13.8C66.9 6.5 72.8.6 80.1.6c7.3 0 13.2 5.9 13.2 13.2v33.1z" fill="#2EB67D"/>
    <path d="M80.1 99.8c7.3 0 13.2 5.9 13.2 13.2 0 7.3-5.9 13.2-13.2 13.2-7.3 0-13.2-5.9-13.2-13.2V99.8h13.2zm0-6.6c-7.3 0-13.2-5.9-13.2-13.2 0-7.3 5.9-13.2 13.2-13.2h33.1c7.3 0 13.2 5.9 13.2 13.2 0 7.3-5.9 13.2-13.2 13.2H80.1z" fill="#ECB22E"/>
  </svg>
);

const ZapierLogo = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
    <g stroke="#FF4F00" strokeWidth="3.6" strokeLinecap="round">
      <path d="M12 2.8v18.4M2.8 12h18.4M5.5 5.5l13 13M18.5 5.5l-13 13" />
    </g>
    <circle cx="12" cy="12" r="2.6" fill="#fff" />
  </svg>
);

const BrandMark = ({ id }) => {
  if (id === "slack") return <SlackLogo />;
  if (id === "zapier") return <ZapierLogo />;
  const b = BRAND_PATHS[id];
  const big = id === "greenhouse";
  return <svg viewBox="0 0 24 24" width={big ? 26 : 22} height={big ? 26 : 22} fill={big ? "#1b8a68" : b.hex} aria-hidden="true"><path d={b.d} /></svg>;
};

const INTEGRATIONS = [
  { id: "github", name: "GitHub", category: "Code", sub: "Sync repos and pull requests straight into live sessions." },
  { id: "slack", name: "Slack", category: "Messaging", sub: "Post interview summaries and scorecards to any channel." },
  { id: "googleMeet", name: "Google Meet", category: "Video", sub: "Fallback video for external candidates, one click away." },
  { id: "greenhouse", name: "Greenhouse", category: "ATS", sub: "Auto-push structured scorecards to candidate profiles." },
  { id: "calendly", name: "Calendly", category: "Scheduling", sub: "Let candidates self-book slots across your panel." },
  { id: "notion", name: "Notion", category: "Docs", sub: "Export session notes and rubrics as shareable pages." },
  { id: "linear", name: "Linear", category: "Workflow", sub: "Turn interviewer feedback into follow-up issues." },
  { id: "zapier", name: "Zapier", category: "Automation", sub: "Build custom automations across 5,000+ apps." },
];

const SERVICES = [
  { label: "Live Code Editor", sub: "Shared editor with real-time execution", href: "#feat-code" },
  { label: "AI Face Detection", sub: "Session monitoring and structured scoring", href: "#feat-video" },
  { label: "Hiring Analytics", sub: "Funnel, score and velocity insights", href: "#feat-analytics" },
  { label: "Integrations", sub: "ATS, Slack, GitHub and more", href: "#integrations" },
];

const HERO_STATS = [
  { to: 4200, suffix: "+", label: "Engineering teams" },
  { to: 98, suffix: "k", label: "Interviews run" },
  { to: 2.1, decimals: 1, suffix: "×", label: "Faster hiring cycle" },
];

const FAQ_ITEMS = [
  { q: "How long does setup take?", a: "About five minutes. Create a session, share the link, and the editor, video and scoring are ready. Traditional setups usually take two to three days." },
  { q: "What does the free plan include?", a: "Five sessions a month with the full editor and video, up to two participants per session, and seven days of session history. The Team plan is $49 a month for up to 10 seats and adds unlimited sessions, AI scoring rubrics, ATS integrations and the analytics dashboard." },
  { q: "Which languages can candidates run code in?", a: "More than 12. Code runs in a real-time sandbox that both the candidate and the interviewer see, with output shown instantly." },
  { q: "How does the AI scoring work?", a: "InterVue scores each competency against a rubric, flags subjective language in feedback, and produces a report after the session. Interviewers still make the call; the rubric gives them structured evidence to base it on." },
  { q: "Does it work with our ATS and other tools?", a: "Scorecards can be pushed to Greenhouse, and candidate reports export to your ATS. Slack, GitHub, Calendly, Notion, Linear and Zapier are also supported, and anything else can connect through the REST API and webhooks." },
];

const FOOTER_TARGETS = { Features: "#features", Pricing: "#pricing" };

const TABS = [
  { id: "board", label: "Board View", Icon: Icon.Board },
  { id: "code", label: "Code Editor", Icon: Icon.Code },
  { id: "video", label: "Video Panel", Icon: Icon.Video },
  { id: "analytics", label: "Analytics", Icon: Icon.Bar },
];

const FOOTER_COLS = [
  { heading: "Product", links: ["Features", "Pricing", "Changelog", "Roadmap", "Status"] },
  { heading: "Solutions", links: ["Startups", "Enterprise", "Agencies", "Open Source", "Educators"] },
  { heading: "Resources", links: ["Documentation", "API Reference", "Blog", "Community", "Support"] },
  { heading: "Company", links: ["About", "Careers", "Press Kit", "Legal", "Privacy"] },
];

/* ─── SUB-COMPONENTS ─── */
function KanbanBoard() {
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
      }}
    >
      <div className="glow"></div>

      <div className="browser-frame">
        <div className="browser-header">
          <div className="dots">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <div className="url-bar">
            app.intervue.io/dashboard
          </div>
        </div>

        <img
          src={asset("dashboard-preview.png")}
          alt="Dashboard"
          style={{
            width: "100%",
            display: "block",
            borderBottomLeftRadius: "24px",
            borderBottomRightRadius: "24px",
          }}
        />
      </div>
    </div>
  );
}

function CodeEditorMock() {
  return (
    <div
      style={{
        position: "relative",
        borderRadius: 24,
        overflow: "hidden",
        background: "rgba(255,255,255,0.55)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        border: "1px solid rgba(255,255,255,0.4)",
        boxShadow:
          "0 30px 80px rgba(37,99,235,0.15), 0 8px 32px rgba(15,23,42,0.08)",
      }}
    >
      {/* Browser Header */}
      <div
        style={{
          height: 58,
          display: "flex",
          alignItems: "center",
          gap: 16,
          padding: "0 20px",
          background: "rgba(255,255,255,0.45)",
          borderBottom: "1px solid rgba(255,255,255,0.4)",
        }}
      >
        <div style={{ display: "flex", gap: 8 }}>
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              background: "#ff5f57",
            }}
          />
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              background: "#ffbd2e",
            }}
          />
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              background: "#28c840",
            }}
          />
        </div>

        <div
          style={{
            flex: 1,
            height: 38,
            borderRadius: 10,
            border: "1px solid #dbe4f0",
            background: "rgba(255,255,255,0.75)",
            display: "flex",
            alignItems: "center",
            paddingLeft: 16,
            color: "#94a3b8",
            fontSize: 14,
          }}
        >
          app.intervue.io/session/IV-12345
        </div>
      </div>

      {/* Dashboard Screenshot */}
      <img
        src={asset("code-editor.png")}
        alt="Code Editor Preview"
        style={{
          width: "100%",
          display: "block",
        }}
      />
    </div>
  );
}

function VideoMock() {
  return (
    <div
      style={{
        borderRadius: 24,
        overflow: "hidden",
        background: "#ffffff",
        border: "1px solid #e2e8f0",
        boxShadow: "0 20px 60px rgba(0,0,0,0.08)",
      }}
    >
      {/* Browser Header */}
      <div
        style={{
          height: 56,
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "0 18px",
          background: "#f8fafc",
          borderBottom: "1px solid #e2e8f0",
        }}
      >
        <div style={{ display: "flex", gap: 8 }}>
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              background: "#ff5f57",
            }}
          />
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              background: "#ffbd2e",
            }}
          />
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              background: "#28c840",
            }}
          />
        </div>

        <span
          style={{
            color: "#64748b",
            fontSize: 14,
          }}
        >
          AI Face Detection System
        </span>
      </div>

 <video
  autoPlay
  loop
  muted
  playsInline
  style={{
    width: "100%",
    aspectRatio: "16/9",
    objectFit: "cover",
    display: "block",
  }}
>
        <source src={asset("face-detection-demo.mp4")} type="video/mp4" />
      </video>
    </div>
  );
}

function Sparkline({ data, color }) {
  const w = 64, h = 24, max = Math.max(...data), min = Math.min(...data);
  const pts = data.map((v, i) => [(i / (data.length - 1)) * w, h - 2 - ((v - min) / (max - min || 1)) * (h - 4)]);
  const line = pts.map((p) => p.join(",")).join(" ");
  const id = `spk-${color.replace("#", "")}`;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity="0.22" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={`0,${h} ${line} ${w},${h}`} fill={`url(#${id})`} />
      <polyline points={line} fill="none" stroke={color} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

function AnalyticsMock() {
  const bars = [62, 74, 58, 80, 71, 95, 77, 66, 84, 73, 88, 81];
  const peak = 5;
  const kpis = [
    { label: "Sessions completed", value: "1,284", delta: "12%", up: true, spark: [8, 10, 9, 12, 11, 14, 13, 16] },
    { label: "Avg. score", value: "78.4", delta: "4.2", up: true, spark: [70, 72, 71, 74, 73, 76, 77, 78] },
    { label: "Hire rate", value: "34%", delta: "2%", up: false, spark: [38, 37, 39, 36, 37, 35, 35, 34] },
  ];
  return (
    <div className="an-card">
      <div className="an-head">
        <div>
          <div className="an-title">Hiring overview</div>
          <div className="an-sub">All teams · Last 12 weeks</div>
        </div>
        <div className="an-seg" role="group" aria-label="Range">
          {["4W", "12W", "1Y"].map((r) => <span key={r} className={r === "12W" ? "is-active" : ""}>{r}</span>)}
        </div>
      </div>

      <div className="mock-stats an-kpis">
        {kpis.map((k) => (
          <div key={k.label} className="an-kpi">
            <div className="an-kpi-label">{k.label}</div>
            <div className="an-kpi-row">
              <div className="an-kpi-value">{k.value}</div>
              <Sparkline data={k.spark} color={k.up ? "#10b981" : "#ef4444"} />
            </div>
            <div className="an-kpi-foot">
              <span className={`an-delta ${k.up ? "up" : "down"}`}>
                <svg width="8" height="8" viewBox="0 0 10 10" aria-hidden="true"><path d={k.up ? "M5 1l4 6H1z" : "M5 9L1 3h8z"} fill="currentColor" /></svg>
                {k.delta}
              </span>
              <span>vs last period</span>
            </div>
          </div>
        ))}
      </div>

      <div className="an-chart-card">
        <div className="an-chart-head">
          <span className="an-chart-title">Interview performance</span>
          <span className="an-legend"><i /> Avg. score</span>
        </div>
        <div className="an-chart">
          <div className="an-grid" aria-hidden="true">
            {[100, 75, 50, 25, 0].map((g) => <div key={g}><span>{g}</span></div>)}
          </div>
          <div className="an-bars">
            {bars.map((h, i) => (
              <div key={i} className="an-bar-col">
                <motion.div
                  className={`an-bar${i === peak ? " is-peak" : ""}`}
                  initial={{ height: 0 }} whileInView={{ height: `${h}%` }} viewport={{ once: true }}
                  transition={{ delay: i * 0.04, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
                  {i === peak && (
                    <div className="an-tip">
                      <b>95</b> avg · W6
                    </div>
                  )}
                </motion.div>
              </div>
            ))}
          </div>
        </div>
        <div className="an-x">
          {bars.map((_, i) => <span key={i} className={i === peak ? "is-peak" : ""}>W{i + 1}</span>)}
        </div>
      </div>
    </div>
  );
}

const tabContent = { board: <KanbanBoard />, code: <CodeEditorMock />, video: <VideoMock />, analytics: <AnalyticsMock /> };

function Marquee() {
  return (
    <div className="marquee-fade" style={{ overflow: "hidden", padding: "24px 0" }}>
      <div className="marquee-track">
        {[...BRAND_LOGOS, ...BRAND_LOGOS].map((b, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, opacity: 0.7, transition: "opacity 0.2s", cursor: "default" }}
            onMouseEnter={e => e.currentTarget.style.opacity = "1"}
            onMouseLeave={e => e.currentTarget.style.opacity = "0.7"}>
            {b.svg}
            <span style={{ fontSize: 15, fontWeight: 700, color: "#0f172a", letterSpacing: "-0.3px", whiteSpace: "nowrap" }}>{b.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] } }),
};

/* ─── MAIN LANDING PAGE ─── */
export default function InterVueLanding() {
  const [activeTab, setActiveTab] = useState("board");
  const [showRoleModal, setShowRoleModal] = useState(false);
  const [selectedRole, setSelectedRole] = useState("");
  const [scrollY, setScrollY] = useState(0);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onPointer = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setServicesOpen(false);
        setMenuOpen(false);
      }
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        setMenuOpen(false);
      }
    };
    const onResize = () => {
      if (window.innerWidth > 1100) setMenuOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const closeMenus = () => {
    setServicesOpen(false);
    setMenuOpen(false);
  };

  const openRoleModal = () => {
    closeMenus();
    setSelectedRole("");
    setShowRoleModal(true);
  };

  const watchDemo = () => {
    setActiveTab("video");
    document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div style={{
  fontFamily: "'DM Sans', system-ui, -apple-system, sans-serif",
  backgroundColor: "#efefe8",
  backgroundImage:
    "radial-gradient(circle at center, #fafaf7 0%, #efefe8 40%, #d8d8d1 75%, #a6a69e 100%)",
  color: "#0f172a",
  overflowX: "hidden",
  minHeight: "100vh",
  position: "relative",
  isolation: "isolate",
}}>
      <InteractiveBackground />
      <ScrollProgress />

      {/* ── NAVBAR ── */}
      <nav
        ref={navRef}
        className="nav-shell"
        style={{
          position: "sticky",
          top: 12,
          zIndex: 100,
          width: "calc(100% - 32px)",
          maxWidth: 1320,
          margin: "12px auto 0",
          borderRadius: 18,
          backdropFilter: "blur(32px) saturate(200%)",
          WebkitBackdropFilter: "blur(32px) saturate(200%)",
          background: scrollY > 20 ? "rgba(255,255,255,0.62)" : "rgba(255,255,255,0.42)",
          border: "1px solid rgba(255,255,255,0.32)",
          boxShadow:
            scrollY > 20
              ? "0 10px 40px rgba(0,0,0,.08), inset 0 1px 0 rgba(255,255,255,.65)"
              : "0 6px 24px rgba(0,0,0,.05), inset 0 1px 0 rgba(255,255,255,.75)",
          transition: "all .35s cubic-bezier(.4,0,.2,1)",
        }}
      >
        <div className="nav-glass" aria-hidden="true" />

        <div className="nav-inner">
          <a href="#home" className="nav-brand" onClick={closeMenus}>
            <div className="nav-brand-mark">
              <img src={asset("logo.png")} alt="InterVue" width="38" height="38" />
            </div>
            <span className="nav-brand-name">InterVue</span>
          </a>

          <ul className="nav-links">
            <li><a className="nav-link" href="#home">Home</a></li>
            <li><a className="nav-link" href="#features">Features</a></li>
            <li
              className={`nav-dropdown${servicesOpen ? " is-open" : ""}`}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                className="nav-link"
                aria-haspopup="true"
                aria-expanded={servicesOpen}
                onClick={() => setServicesOpen((v) => !v)}
              >
                Services <Icon.ChevronDown />
              </button>
              <div className="nav-drop-panel" role="menu">
                {SERVICES.map((svc) => (
                  <a key={svc.label} role="menuitem" className="nav-drop-item" href={svc.href} onClick={closeMenus}>
                    <b>{svc.label}</b>
                    <span>{svc.sub}</span>
                  </a>
                ))}
              </div>
            </li>
            <li><a className="nav-link" href="#contact">Contact</a></li>
          </ul>

          <div className="nav-actions">
            <a className="nav-link nav-ghost" href={BOT_URL} target="_blank" rel="noopener noreferrer">
              Mock Interview Bot
            </a>
            <a className="nav-link nav-ghost" href={SIGN_IN_URL}>Sign in</a>
            <button type="button" className="btn-primary" onClick={openRoleModal}>
              Get started free <Icon.ArrowRight />
            </button>
          </div>

          <button
            type="button"
            className="nav-toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <Icon.Close /> : <Icon.Menu />}
          </button>
        </div>

        <div className={`nav-menu${menuOpen ? " is-open" : ""}`}>
          <a href="#home" onClick={closeMenus}>Home</a>
          <a href="#features" onClick={closeMenus}>Features</a>
          <button
            type="button"
            className="menu-row"
            aria-expanded={mobileServicesOpen}
            onClick={() => setMobileServicesOpen((v) => !v)}
          >
            Services
            <span style={{ display: "flex", transform: mobileServicesOpen ? "rotate(180deg)" : "none", transition: "transform .2s" }}>
              <Icon.ChevronDown />
            </span>
          </button>
          {mobileServicesOpen && (
            <div className="menu-sub">
              {SERVICES.map((svc) => (
                <a key={svc.label} href={svc.href} onClick={closeMenus}>{svc.label}</a>
              ))}
            </div>
          )}
          <a href="#contact" onClick={closeMenus}>Contact</a>
          <div className="menu-cta">
            <a className="btn-secondary" href={BOT_URL} target="_blank" rel="noopener noreferrer">Mock Interview Bot</a>
            <a className="btn-secondary" href={SIGN_IN_URL}>Sign in</a>
            <button type="button" className="btn-primary" onClick={openRoleModal}>
              Get started free <Icon.ArrowRight />
            </button>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section id="home" className="hero-section" style={{ maxWidth: 1280, margin: "0 auto", padding: "80px 32px 60px" }}>
        <div className="hero-grid" style={{ display: "grid", gridTemplateColumns: "0.95fr 1.25fr", gap: 64, alignItems: "start" }}>

          {/* LEFT */}
          <motion.div className="hero-copy" initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.07 } } }}>
            <motion.div variants={fadeUp}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 6, border: "1px solid #bfdbfe", background: "#eff6ff", borderRadius: 20, padding: "4px 12px 4px 6px", marginBottom: 24 }}>
                <span style={{ background: "#060607", color: "#fff", fontSize: 10, fontWeight: 700, padding: "2px 7px", borderRadius: 12, letterSpacing: "0.05em", textTransform: "uppercase" }}>New</span>
                <ShinyText>AI-powered Transparent Interviewing</ShinyText>
              </div>
            </motion.div>

            <motion.div variants={fadeUp}>
              <BlurText
                as="h1"
                className="hero-title"
                style={{ fontSize: 52, fontWeight: 800, lineHeight: 1.08, letterSpacing: "-1.5px", color: "#0f172a", marginBottom: 24 }}
                segments={[
                  { text: "Technical interviews" },
                  { br: true },
                  { text: "that actually" },
                  { text: "work.", style: { color: "#4b515f" } },
                ]}
              />
            </motion.div>

            <motion.p variants={fadeUp} style={{ fontSize: 17, lineHeight: 1.65, color: "#475569", marginBottom: 28, maxWidth: 460, fontWeight: 400 }}>
              InterVue gives engineering teams a collaborative code editor, live video, and AI-driven scoring in one platform — so every hire decision is backed by signal, not gut feeling.
            </motion.p>

            {/* Auth form area */}
            <motion.div variants={fadeUp} style={{ maxWidth: 420, marginBottom: 32 }}>
              
              <a className="btn-primary" href={SIGN_UP_URL} style={{ width: "100%", height: 48, justifyContent: "center", fontSize: 15, marginBottom: 10 }}>
                Start Interviewing <Icon.ArrowRight />
              </a>

              <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "14px 0" }}>
              <div style={{ flex: 1, height: 1, background: "#e2e8f0" }} />
                <span style={{ fontSize: 12, color: "#94a3b8" }}>Or continue with</span>
                <div style={{ flex: 1, height: 1, background: "#e2e8f0" }} />
              </div>

              <div className="hero-social" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <a className="social-btn" href={SIGN_UP_URL}><Icon.Google /> Google</a>
                <a className="social-btn" href={SIGN_UP_URL}><Icon.Github /> GitHub</a>
              </div>
            </motion.div>

            <motion.div className="hero-stats" variants={fadeUp} style={{ display: "flex", gap: 32, paddingTop: 20, borderTop: "1px solid #f1f5f9" }}>
              {HERO_STATS.map((stat) => (
                <div key={stat.label}>
                  <div style={{ fontSize: 24, fontWeight: 800, color: "#0f172a", letterSpacing: "-0.5px" }}><CountUp to={stat.to} decimals={stat.decimals || 0} suffix={stat.suffix} /></div>
                  <div style={{ fontSize: 13, color: "#64748b", fontWeight: 400, marginTop: 2 }}>{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* RIGHT — product preview */}
          <motion.div
  initial={{ opacity: 0, y: 32 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{
    duration: 0.6,
    delay: 0.2,
  }}
>
<TiltCard className="hero-preview">
  <div className="browser-frame">
      <div className="glow"></div>
    <div className="browser-header">
      <div className="dots">
        <span></span>
        <span></span>
        <span></span>
      </div>

      <div className="url-bar">
        app.intervue.io/dashboard
      </div>
    </div>

   <img
  src={asset("dashboard-preview.png")}
  alt="Dashboard Preview"
  style={{
    width: "100%",
    height: "auto",
    display: "block",
    borderBottomLeftRadius: "24px",
    borderBottomRightRadius: "24px",
  }}
/>
  </div>
</TiltCard>
</motion.div>
        </div>
      </section>

      {/* ── TRUSTED BY MARQUEE ── */}
      <div style={{ borderTop: "1px solid #f1f5f9", borderBottom: "1px solid #f1f5f9", background: "rgba(248,250,252,0.72)" }}>
        <div className="pad-x" style={{ maxWidth: 1280, margin: "0 auto", padding: "0 32px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 24, paddingTop: 20, marginBottom: 4 }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: "#94a3b8", letterSpacing: "0.08em", textTransform: "uppercase", whiteSpace: "nowrap" }}>Trusted by teams at</span>
            <div style={{ flex: 1, height: 1, background: "#e2e8f0" }} />
          </div>
        </div>
        <Marquee />
      </div>

      {/* ── TABBED FEATURE SHOWCASE ── */}
      <section id="features" className="pad-section" style={{ maxWidth: 1280, margin: "0 auto", padding: "80px 32px" }}>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={fadeUp} style={{ marginBottom: 48 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#2563eb", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>PLATFORM OVERVIEW</div>
          <div className="overview-head" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
            <h2 className="sec-title" style={{ fontSize: 38, fontWeight: 800, letterSpacing: "-1px", color: "#0f172a", lineHeight: 1.1, maxWidth: 480 }}>
              Every tool your team needs, in one session.
            </h2>
            <p style={{ fontSize: 15, color: "#64748b", maxWidth: 360, lineHeight: 1.65, fontWeight: 400 }}>
              No more tab-switching between a video call, a shared doc, and your IDE. InterVue unifies the interview experience.
            </p>
          </div>
        </motion.div>

        <div className="tabs-bar" role="tablist" style={{ display: "flex", gap: 2, marginBottom: 28, borderBottom: "1px solid #e2e8f0" }}>
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button key={tab.id} className="tab-btn" role="tab" aria-selected={active} onClick={() => setActiveTab(tab.id)} style={{ position: "relative", display: "flex", alignItems: "center", gap: 7, padding: "10px 18px", border: "none", background: "transparent", fontSize: 14, fontWeight: active ? 600 : 400, color: active ? "#2563eb" : "#64748b", cursor: "pointer", transition: "color 0.15s", marginBottom: -1, fontFamily: "inherit" }}>
                <tab.Icon />{tab.label}
                {active && <motion.span layoutId="tab-underline" className="tab-underline" transition={{ type: "spring", stiffness: 420, damping: 36 }} />}
              </button>
            );
          })}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.22, ease: "easeOut" }}>
            {tabContent[activeTab]}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* ── ALTERNATING FEATURE SECTIONS ── */}
      {FEATURES.map((feat, idx) => {
        const isEven = idx % 2 === 0;
        return (
          <section key={feat.tag} id={`feat-${feat.visual}`} style={{ background: idx % 2 === 1 ? "rgba(248,250,252,0.72)" : "rgba(255,255,255,0.72)", borderTop: "1px solid #f1f5f9" }}>
            <div className="pad-section feature-grid" style={{ maxWidth: 1280, margin: "0 auto", padding: "80px 32px", display: "grid", gridTemplateColumns: "0.95fr 1.25fr", gap: 80, alignItems: "center" }}>
              <motion.div className="feature-text" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }} variants={fadeUp} style={{ order: isEven ? 0 : 1 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#636b7d", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 14 }}>{feat.tag}</div>
                <h2 className="sec-title" style={{ fontSize: 34, fontWeight: 800, letterSpacing: "-0.8px", color: "#0f172a", lineHeight: 1.15, marginBottom: 16 }}>{feat.title}</h2>
                <p style={{ fontSize: 16, color: "#475569", lineHeight: 1.7, marginBottom: 28, fontWeight: 400 }}>{feat.body}</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {feat.bullets.map((b) => (
                    <div key={b} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                      <div style={{ width: 20, height: 20, background: "#eff6ff", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
                        <Icon.CheckCircle />
                      </div>
                      <span style={{ fontSize: 14, color: "#334155", lineHeight: 1.6, fontWeight: 400 }}>{b}</span>
                    </div>
                  ))}
                </div>
                <a href="#" style={{ fontSize: 14, fontWeight: 600, color: "#7382a0", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 4, marginTop: 28 }}>
                  Learn more <Icon.ChevronRight />
                </a>
              </motion.div>
              <motion.div className="feature-visual" initial={{ opacity: 0, x: isEven ? 32 : -32 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ scale: 1.02, boxShadow: "0 12px 32px rgba(0,0,0,0.09)" }}
                style={{ order: isEven ? 1 : 0, borderRadius: 12, overflow: "visible", transition: "box-shadow 0.2s" }}>
                {tabContent[feat.visual]}
              </motion.div>
            </div>
          </section>
        );
      })}

      {/* ── COMPARISON TABLE ── */}
      <section style={{ borderTop: "1px solid #f1f5f9" }}>
        <div className="pad-section" style={{ maxWidth: 1280, margin: "0 auto", padding: "80px 32px" }}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }} variants={fadeUp} style={{ textAlign: "center", marginBottom: 48 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#616d85", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>WHY INTERVUE</div>
            <h2 className="sec-title" style={{ fontSize: 34, fontWeight: 800, letterSpacing: "-0.8px", color: "#0f172a", marginBottom: 14 }}>Traditional process vs InterVue</h2>
            <p style={{ fontSize: 16, color: "#64748b", maxWidth: 480, margin: "0 auto", lineHeight: 1.65 }}>See why engineering teams are moving their hiring to InterVue.</p>
          </motion.div>
          <div className="compare-card" style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 12, overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
            <div className="compare-head" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", background: "#f8fafc", borderBottom: "1px solid #e2e8f0", padding: "14px 24px" }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: "#475569", letterSpacing: "0.06em", textTransform: "uppercase" }}>Feature</span>
              <span style={{ fontSize: 12, fontWeight: 700, color: "#94a3b8", letterSpacing: "0.06em", textTransform: "uppercase" }}>Traditional</span>
              <span style={{ fontSize: 12, fontWeight: 700, color: "#6e7a93", letterSpacing: "0.06em", textTransform: "uppercase" }}>InterVue</span>
            </div>
            {COMPARISON.map((row, i) => (
              <div key={row.label} className="comparison-row" style={{ borderBottom: i < COMPARISON.length - 1 ? "1px solid #f1f5f9" : "none" }}>
                <span style={{ fontSize: 14, fontWeight: 500, color: "#0f172a" }}>{row.label}</span>
                <span style={{ fontSize: 14, color: "#94a3b8", display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ color: "#ef4444", fontSize: 12 }}>✕</span> {row.old}
                </span>
                <span style={{ fontSize: 14, color: "#059669", fontWeight: 500, display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ fontSize: 12 }}>✓</span> {row.next}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── INTEGRATIONS ── */}
      <section id="integrations" style={{ borderTop: "1px solid #f1f5f9", background: "rgba(248,250,252,0.72)" }}>
        <div className="pad-section" style={{ maxWidth: 1280, margin: "0 auto", padding: "80px 32px" }}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }} variants={fadeUp} style={{ textAlign: "center", marginBottom: 56 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#707fa1", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>INTEGRATIONS</div>
            <h2 className="sec-title" style={{ fontSize: 36, fontWeight: 800, letterSpacing: "-0.8px", color: "#0f172a", marginBottom: 14 }}>Plugs into your existing stack</h2>
            <p style={{ fontSize: 16, color: "#475569", maxWidth: 520, margin: "0 auto", lineHeight: 1.65, fontWeight: 400 }}>Connect InterVue with the tools your team already uses. Setup takes minutes, not weeks.</p>
          </motion.div>
          <div className="intg-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
            {INTEGRATIONS.map((intg, i) => (
              <motion.div key={intg.name} style={{ display: "flex" }}
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: (i % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}>
              <SpotlightCard as="a" href="#" className="integration-card">
                <div className="intg-top">
                  <div className="intg-logo"><BrandMark id={intg.id} /></div>
                  <span className="intg-cat">{intg.category}</span>
                </div>
                <div className="intg-name">{intg.name} <span className="intg-arrow"><Icon.ArrowRight /></span></div>
                <p className="intg-sub">{intg.sub}</p>
              </SpotlightCard>
              </motion.div>
            ))}
          </div>
          <div className="intg-foot">
            <span>Don't see your tool? Build anything with our <b>REST API</b> and <b>webhooks</b>.</span>
            <a href="#" className="intg-foot-link">Browse all integrations <Icon.ArrowRight /></a>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{ borderTop: "1px solid #f1f5f9" }}>
        <div className="pad-section" style={{ maxWidth: 1280, margin: "0 auto", padding: "80px 32px" }}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }} variants={fadeUp} style={{ marginBottom: 48 }}>
            <h2 className="sec-title" style={{ fontSize: 34, fontWeight: 800, letterSpacing: "-0.8px", color: "#0f172a", marginBottom: 6 }}>What engineering leaders say</h2>
          </motion.div>
          <div className="testi-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
            {[
              { quote: "We cut our time-to-hire by 40% in the first quarter. The AI rubrics alone eliminated 80% of the post-interview debrief time.", name: "Priya Mehta", title: "VP Engineering, Stripe", initials: "PM", color: "#2563eb" },
              { quote: "InterVue is the first tool that actually mirrors what writing code is like on the job. Candidates tell us it's the most comfortable interview they've had.", name: "Marcus Johansson", title: "Head of Talent, Figma", initials: "MJ", color: "#7c3aed" },
              { quote: "The analytics surfaced bias patterns in our interview panel we didn't even know existed. That's the kind of insight that changes hiring culture.", name: "Anita Rowe", title: "Director of Engineering, Notion", initials: "AR", color: "#059669" },
            ].map((t, i) => (
              <SpotlightCard key={t.name} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }} custom={i} variants={fadeUp}
                whileHover={{ scale: 1.02, boxShadow: "0 8px 24px rgba(0,0,0,0.07)" }}
                style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 12, padding: "28px 24px", transition: "box-shadow 0.15s" }}>
                <div style={{ fontSize: 32, color: "#e2e8f0", fontWeight: 800, lineHeight: 1, marginBottom: 16 }}>"</div>
                <p style={{ fontSize: 15, color: "#334155", lineHeight: 1.7, marginBottom: 24, fontWeight: 400 }}>{t.quote}</p>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 38, height: 38, borderRadius: "50%", background: t.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: "#fff", flexShrink: 0 }}>{t.initials}</div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: "#0f172a" }}>{t.name}</div>
                    <div style={{ fontSize: 12, color: "#64748b", fontWeight: 400 }}>{t.title}</div>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" style={{ borderTop: "1px solid #f1f5f9", background: "rgba(248,250,252,0.72)" }}>
        <div className="pad-section" style={{ maxWidth: 1280, margin: "0 auto", padding: "80px 32px" }}>
          <div className="faq-grid">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }} variants={fadeUp}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#636b7d", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>FAQ</div>
              <h2 className="sec-title" style={{ fontSize: 34, fontWeight: 800, letterSpacing: "-0.8px", color: "#0f172a", lineHeight: 1.15, marginBottom: 14 }}>Questions teams ask before switching</h2>
              <p style={{ fontSize: 16, color: "#475569", lineHeight: 1.65, maxWidth: 380 }}>
                Something missing? Write to <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: "#5a678e", fontWeight: 600 }}>{CONTACT_EMAIL}</a>.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
              <FaqAccordion items={FAQ_ITEMS} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── PRICING CTA ── */}
      <section id="pricing" style={{ borderTop: "1px solid #f1f5f9" }}>
        <div className="pad-section" style={{ maxWidth: 1280, margin: "0 auto", padding: "80px 32px" }}>
          <div className="pricing-box" style={{ background: "#0f172a", borderRadius: 16, padding: "64px 56px", display: "grid", gridTemplateColumns: "0.95fr 1.25fr", gap: 64, alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#60a5fa", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 14 }}>PRICING</div>
              <h2 className="sec-title" style={{ fontSize: 38, fontWeight: 800, letterSpacing: "-1px", color: "#f8fafc", lineHeight: 1.1, marginBottom: 20 }}>Start free.<br />Scale with confidence.</h2>
              <p style={{ fontSize: 16, color: "#94a3b8", lineHeight: 1.7, fontWeight: 400, maxWidth: 380 }}>No per-seat minimums. No setup fees. InterVue grows with your hiring volume — from one engineer to an entire org.</p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                { plan: "Free", price: "$0", sub: "5 sessions / month", features: ["Full editor + video", "2 participants max", "7-day history"], cta: "Start free", highlight: false },
                { plan: "Team", price: "$49", sub: "per month, up to 10 seats", features: ["Unlimited sessions", "AI scoring rubrics", "ATS integrations", "Analytics dashboard"], cta: "Start trial", highlight: true },
              ].map((plan) => (
                <motion.div key={plan.plan} className="plan-card" whileHover={{ scale: 1.01 }}
                  style={{ background: plan.highlight ? "#fff" : "rgba(255,255,255,0.06)", border: `1px solid ${plan.highlight ? "#fff" : "rgba(255,255,255,0.1)"}`, borderRadius: 10, padding: "20px 22px", display: "flex", alignItems: "center", gap: 20 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: plan.highlight ? "#73809c" : "#64748b", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 4 }}>{plan.plan}</div>
                    <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 4 }}>
                      <span style={{ fontSize: 26, fontWeight: 800, color: plan.highlight ? "#0f172a" : "#e2e8f0", letterSpacing: "-0.5px" }}>{plan.price}</span>
                      <span style={{ fontSize: 12, color: plan.highlight ? "#64748b" : "#475569" }}>{plan.sub}</span>
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                      {plan.features.map((f) => (
                        <span key={f} style={{ fontSize: 11, color: plan.highlight ? "#334155" : "#64748b", display: "flex", alignItems: "center", gap: 3 }}>
                          <Icon.CheckCircle /> {f}
                        </span>
                      ))}
                    </div>
                  </div>
                  <a href={SIGN_UP_URL} style={{ background: plan.highlight ? "#67779b" : "rgba(255,255,255,0.1)", border: "none", fontSize: 13, fontWeight: 600, color: "#fff", cursor: "pointer", padding: "10px 18px", borderRadius: 7, whiteSpace: "nowrap", transition: "opacity 0.15s", fontFamily: "inherit", display: "inline-block", textAlign: "center" }}
                    onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
                    onMouseLeave={e => e.currentTarget.style.opacity = "1"}>
                    {plan.cta}
                  </a>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA BANNER ── */}
      <section style={{ borderTop: "1px solid #f1f5f9", background: "rgba(248,250,252,0.72)" }}>
        <div className="pad-section" style={{ maxWidth: 1280, margin: "0 auto", padding: "80px 32px", textAlign: "center" }}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="sec-title" style={{ fontSize: 40, fontWeight: 800, letterSpacing: "-1px", color: "#0f172a", marginBottom: 16, lineHeight: 1.1 }}>Transform Your Technical Hiring</h2>
            <p style={{ fontSize: 16, color: "#475569", marginBottom: 32, maxWidth: 460, margin: "0 auto 32px" }}>Join 4,200+ engineering teams using InterVue to hire better, faster, and fairer.</p>
            <div className="cta-actions" style={{ display: "flex", gap: 12, justifyContent: "center" }}>
              <a className="btn-primary" href={SIGN_UP_URL}>Get Started Today <Icon.ArrowRight /></a>
              <button type="button" className="btn-secondary" onClick={watchDemo}><Icon.Play /> Watch Demo</button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer id="contact" className="site-footer">
        <div className="footer-glow" aria-hidden="true" />
        <div className="footer-pad" style={{ position: "relative", maxWidth: 1280, margin: "0 auto", padding: "72px 32px 32px" }}>
          <div className="footer-grid" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr", gap: 48, marginBottom: 56 }}>
            <div className="footer-brand">
              <a href="#home" className="footer-logo">
                <span className="footer-logo-mark">
                  <img src={asset("logo.png")} alt="" width="40" height="40" />
                </span>
                <span className="footer-logo-name">InterVue</span>
              </a>
              <p className="footer-tagline">The collaborative technical interview platform for high-growth engineering teams.</p>
              <a href={`mailto:${CONTACT_EMAIL}`} className="footer-email">
                Get in touch <Icon.ArrowRight />
              </a>
              <div className="footer-socials">
                {[
                  { label: "X (Twitter)", href: "#", icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg> },
                  { label: "LinkedIn", href: "#", icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg> },
                  { label: "GitHub", href: GITHUB_URL, icon: <Icon.Github /> },
                ].map((s) => (
                  <a key={s.label} href={s.href} aria-label={s.label} className="footer-social" target={s.href === "#" ? undefined : "_blank"} rel="noreferrer">{s.icon}</a>
                ))}
              </div>
            </div>
            {FOOTER_COLS.map((col) => (
              <div key={col.heading}>
                <div className="footer-heading">{col.heading}</div>
                <ul className="footer-list">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href={FOOTER_TARGETS[link] || "#"} className="footer-link">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="footer-wordmark" aria-hidden="true">InterVue</div>

          <div className="footer-bottom">
            <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
              <span className="footer-copy">© 2026 InterVue. All rights reserved.</span>
              <span className="footer-status"><span className="footer-status-dot" />All systems operational</span>
            </div>
            <div className="footer-links">
              {["Privacy Policy", "Terms", "Cookies", "Security"].map((item) => (
                <a key={item} href="#" className="footer-link footer-link-sm">{item}</a>
              ))}
              <a href={`mailto:${CONTACT_EMAIL}`} className="footer-link footer-link-sm">Contact</a>
            </div>
          </div>
        </div>
      </footer>
      <RoleSelectionModal
  open={showRoleModal}
  selectedRole={selectedRole}
  setSelectedRole={setSelectedRole}
  onClose={() => setShowRoleModal(false)}
  onContinue={(role) => {
    localStorage.setItem("selectedRole", role);
    setShowRoleModal(false);
    window.location.href = `${SIGN_UP_URL}?role=${role}`;
  }}
/>
    </div>
  );
}