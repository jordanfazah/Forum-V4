"use client";

import {
  AlertTriangle,
  Bell,
  Bookmark,
  Bot,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Clock3,
  Database,
  FileArchive,
  FileText,
  Gauge,
  HardDriveDownload,
  Hash,
  Home as HomeIcon,
  LayoutDashboard,
  LifeBuoy,
  MessageSquare,
  MoreHorizontal,
  Paperclip,
  PenLine,
  Pin,
  Plus,
  Search,
  Send,
  Settings,
  ShieldCheck,
  Sparkles,
  Star,
  ThumbsUp,
  Timer,
  Upload,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useMemo, useState } from "react";

type ViewKey =
  | "dashboard"
  | "forum"
  | "knowledge"
  | "chat"
  | "escalation"
  | "ai"
  | "leaderboard"
  | "admin";

type RoleKey = "Technician" | "HQ Support" | "Product Engineer" | "Admin";
type Tone = "red" | "amber" | "green" | "teal" | "blue" | "zinc";

const navItems: Array<{ key: ViewKey; label: string; icon: LucideIcon }> = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { key: "forum", label: "Forum", icon: MessageSquare },
  { key: "knowledge", label: "Knowledge", icon: Database },
  { key: "chat", label: "Chat", icon: Hash },
  { key: "escalation", label: "Escalation", icon: LifeBuoy },
  { key: "ai", label: "AI Assistant", icon: Bot },
  { key: "leaderboard", label: "Leaderboard", icon: Star },
  { key: "admin", label: "User Approval", icon: ShieldCheck },
];

const roles: RoleKey[] = ["Technician", "HQ Support", "Product Engineer", "Admin"];

const kpis = [
  { label: "Active User Today", value: "1,284", delta: "+18%", icon: Users, tone: "teal" as Tone },
  { label: "Open Topics", value: "462", delta: "78 solved", icon: MessageSquare, tone: "blue" as Tone },
  { label: "Escalations", value: "39", delta: "11 urgent", icon: AlertTriangle, tone: "red" as Tone },
  { label: "First Response", value: "2h 14m", delta: "Target <4h", icon: Timer, tone: "green" as Tone },
];

const announcements = [
  { title: "BIOS Hype Series 2026.06 tersedia", meta: "Product Engineering - 42 menit lalu", tag: "BIOS" },
  { title: "SOP battery replacement Pongo direvisi", meta: "IT Clinic - 2 jam lalu", tag: "SOP" },
  { title: "Known issue: thermal spike MyBook Z8", meta: "Quality Control - Hari ini", tag: "Known Issue" },
];

const discussions = [
  {
    title: "Hype 10 tidak charging setelah battery replacement",
    category: "Technical Problem",
    branch: "Bandung Kosambi 930",
    status: "Investigating",
    replies: 18,
    views: 248,
    time: "12m",
  },
  {
    title: "Driver touchpad MyBook 14 tidak muncul di Windows 11 24H2",
    category: "Driver & BIOS",
    branch: "Cirebon 931",
    status: "Need Information",
    replies: 9,
    views: 131,
    time: "28m",
  },
  {
    title: "Flow reset EC untuk Pongo 725 setelah sleep",
    category: "Solution Article",
    branch: "HQ Technical Support",
    status: "Solved",
    replies: 34,
    views: 920,
    time: "1h",
  },
  {
    title: "Template cek log SSD untuk kasus intermittent boot",
    category: "Branch Sharing",
    branch: "Surabaya 910",
    status: "New",
    replies: 5,
    views: 87,
    time: "2h",
  },
];

const openCases = [
  {
    id: "ESC-2401",
    model: "Pongo 725",
    issue: "Fan spin full speed setelah BIOS flash",
    owner: "Engineering",
    sla: "1h 35m",
    status: "Assigned",
  },
  {
    id: "ESC-2398",
    model: "MyBook Z8",
    issue: "Panel flicker saat refresh rate 120 Hz",
    owner: "HQ Support",
    sla: "3h 10m",
    status: "Investigating",
  },
  {
    id: "ESC-2392",
    model: "Hype 10",
    issue: "Battery health tidak terbaca di diagnostic tool",
    owner: "Product Engineer",
    sla: "6h 42m",
    status: "Need Information",
  },
];

const aiRecommendations = [
  "Artikel: Root cause Hype 10 tidak charging",
  "SOP: Battery replacement checklist",
  "Diskusi serupa: Power rail BQ24780S",
];

const documents = [
  {
    title: "SOP Battery Replacement Hype Series",
    category: "SOP",
    version: "v3.2",
    owner: "IT Clinic",
    updated: "10 Jun 2026",
    downloads: "1,824",
    tone: "green" as Tone,
  },
  {
    title: "BIOS Pongo 725 Release 1.14",
    category: "BIOS",
    version: "v1.14",
    owner: "Product Engineering",
    updated: "9 Jun 2026",
    downloads: "642",
    tone: "red" as Tone,
  },
  {
    title: "Known Issue MyBook Z8 Thermal Spike",
    category: "Quality Alert",
    version: "v1.0",
    owner: "Quality Control",
    updated: "8 Jun 2026",
    downloads: "388",
    tone: "amber" as Tone,
  },
  {
    title: "Driver Pack Chromebook AIO Service Image",
    category: "Driver",
    version: "2026.06",
    owner: "R&D",
    updated: "7 Jun 2026",
    downloads: "934",
    tone: "blue" as Tone,
  },
];

const channels = ["general", "hardware", "bios", "driver", "service-center", "emergency-support"];

const messages = [
  {
    name: "Rafi Nugraha",
    branch: "Bandung 930",
    text: "Ada yang sudah coba BIOS 1.14 untuk Pongo 725? Saya lihat fan curve lebih stabil.",
    time: "14:18",
  },
  {
    name: "Maya Putri",
    branch: "HQ Support",
    text: "Sudah dipush ke Knowledge Center. Untuk unit customer, pastikan adapter 230W terdeteksi dulu.",
    time: "14:20",
  },
  {
    name: "Bima Setiawan",
    branch: "Semarang 950",
    text: "Saya pin checklist sebelum flash BIOS di channel ini.",
    time: "14:22",
  },
];

const branchRankings = [
  { name: "Bandung Kosambi", code: "930", score: 96, solved: 84 },
  { name: "Surabaya", code: "910", score: 92, solved: 79 },
  { name: "Yogyakarta", code: "960", score: 88, solved: 71 },
  { name: "Medan", code: "990", score: 84, solved: 63 },
];

const approvals = [
  {
    name: "Dimas Arya",
    email: "dimas.arya@axioo.id",
    nik: "TX-02194",
    branch: "Gold - Makassar",
    requested: "12 menit lalu",
  },
  {
    name: "Nadia Lestari",
    email: "nadia.lestari@axioo.id",
    nik: "TX-02195",
    branch: "Platinum - Cirebon 931",
    requested: "34 menit lalu",
  },
  {
    name: "Fajar Pratama",
    email: "fajar.pratama@axioo.id",
    nik: "TX-02196",
    branch: "Gold - Pekanbaru",
    requested: "1 jam lalu",
  },
];

const toneStyles: Record<Tone, string> = {
  red: "border-red-200 bg-red-50 text-red-700",
  amber: "border-amber-200 bg-amber-50 text-amber-800",
  green: "border-emerald-200 bg-emerald-50 text-emerald-700",
  teal: "border-teal-200 bg-teal-50 text-teal-700",
  blue: "border-sky-200 bg-sky-50 text-sky-700",
  zinc: "border-zinc-200 bg-zinc-50 text-zinc-700",
};

const statusStyles: Record<string, string> = {
  New: "border-sky-200 bg-sky-50 text-sky-700",
  Investigating: "border-amber-200 bg-amber-50 text-amber-800",
  "Need Information": "border-orange-200 bg-orange-50 text-orange-700",
  Solved: "border-emerald-200 bg-emerald-50 text-emerald-700",
  Assigned: "border-fuchsia-200 bg-fuchsia-50 text-fuchsia-700",
};

export default function Home() {
  const [activeView, setActiveView] = useState<ViewKey>("dashboard");
  const [activeRole, setActiveRole] = useState<RoleKey>("Technician");
  const [query, setQuery] = useState("");

  const title = useMemo(
    () => navItems.find((item) => item.key === activeView)?.label ?? "Dashboard",
    [activeView],
  );

  return (
    <div className="min-h-screen bg-[#f5f7f9] text-zinc-950">
      <div className="flex min-h-screen">
        <aside className="hidden w-[280px] shrink-0 border-r border-zinc-200 bg-white lg:flex lg:flex-col">
          <div className="border-b border-zinc-200 px-5 py-5">
            <div className="flex items-center gap-3">
              <div className="grid size-10 place-items-center rounded-lg bg-red-600 text-sm font-bold text-white">
                AX
              </div>
              <div>
                <p className="text-sm font-semibold leading-5">ATCP</p>
                <p className="text-xs text-zinc-500">Technical Community</p>
              </div>
            </div>
          </div>

          <nav className="flex-1 space-y-1 px-3 py-4">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeView === item.key;

              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setActiveView(item.key)}
                  className={`flex h-10 w-full items-center gap-3 rounded-lg px-3 text-left text-sm font-medium transition ${
                    active
                      ? "bg-zinc-950 text-white shadow-sm"
                      : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950"
                  }`}
                >
                  <Icon className="size-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="border-t border-zinc-200 p-4">
            <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-3">
              <div className="flex items-center gap-3">
                <div className="grid size-9 place-items-center rounded-lg bg-teal-600 text-xs font-bold text-white">
                  JR
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">Jordan Rahman</p>
                  <p className="truncate text-xs text-zinc-500">Bandung Kosambi 930</p>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-zinc-500">
                <span>Reputation</span>
                <span className="font-semibold text-zinc-900">1,240 pts</span>
              </div>
            </div>
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          <header className="sticky top-0 z-20 border-b border-zinc-200 bg-white/95 backdrop-blur">
            <div className="flex min-h-16 flex-col gap-3 px-4 py-3 lg:flex-row lg:items-center lg:px-6">
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <button
                  type="button"
                  title="Home"
                  className="grid size-10 place-items-center rounded-lg border border-zinc-200 bg-white text-zinc-700 lg:hidden"
                >
                  <HomeIcon className="size-4" />
                </button>
                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-zinc-500">
                    Axioo Technical Community Platform
                  </p>
                  <h1 className="truncate text-xl font-semibold text-zinc-950">{title}</h1>
                </div>
              </div>

              <div className="flex flex-col gap-2 md:flex-row md:items-center">
                <div className="flex h-10 min-w-0 items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-3 md:w-[360px]">
                  <Search className="size-4 shrink-0 text-zinc-500" />
                  <input
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-zinc-400"
                    placeholder="Cari topik, SOP, driver, BIOS, user"
                  />
                </div>

                <div className="flex items-center gap-2 overflow-x-auto">
                  <div className="flex h-10 rounded-lg border border-zinc-200 bg-white p-1">
                    {roles.map((role) => (
                      <button
                        key={role}
                        type="button"
                        onClick={() => setActiveRole(role)}
                        className={`rounded-md px-3 text-xs font-semibold transition ${
                          activeRole === role ? "bg-red-600 text-white" : "text-zinc-600 hover:bg-zinc-100"
                        }`}
                      >
                        {role}
                      </button>
                    ))}
                  </div>
                  <IconButton label="Notifications" icon={Bell} badge="8" />
                  <IconButton label="Settings" icon={Settings} />
                </div>
              </div>
            </div>
          </header>

          <div className="border-b border-zinc-200 bg-white lg:hidden">
            <div className="flex gap-2 overflow-x-auto px-4 py-3">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = activeView === item.key;

                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setActiveView(item.key)}
                    className={`flex h-9 shrink-0 items-center gap-2 rounded-lg border px-3 text-xs font-semibold ${
                      active
                        ? "border-zinc-950 bg-zinc-950 text-white"
                        : "border-zinc-200 bg-white text-zinc-600"
                    }`}
                  >
                    <Icon className="size-3.5" />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <section className="px-4 py-5 lg:px-6 lg:py-6">
            <div className="mx-auto max-w-[1480px]">
              {activeView === "dashboard" && <DashboardView activeRole={activeRole} />}
              {activeView === "forum" && <ForumView query={query} />}
              {activeView === "knowledge" && <KnowledgeView />}
              {activeView === "chat" && <ChatView />}
              {activeView === "escalation" && <EscalationView />}
              {activeView === "ai" && <AiView />}
              {activeView === "leaderboard" && <LeaderboardView />}
              {activeView === "admin" && <AdminView />}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

function DashboardView({ activeRole }: { activeRole: RoleKey }) {
  return (
    <div className="space-y-5">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {kpis.map((item) => {
          const Icon = item.icon;

          return (
            <section key={item.label} className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-zinc-500">{item.label}</p>
                  <p className="mt-2 text-2xl font-semibold text-zinc-950">{item.value}</p>
                </div>
                <div className={`grid size-10 place-items-center rounded-lg border ${toneStyles[item.tone]}`}>
                  <Icon className="size-4" />
                </div>
              </div>
              <p className="mt-3 text-xs font-medium text-zinc-500">{item.delta}</p>
            </section>
          );
        })}
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
        <section className="rounded-lg border border-zinc-200 bg-white shadow-sm">
          <PanelHeader
            title={activeRole === "Technician" ? "Open Cases" : "National Technical Queue"}
            actionLabel="Create Topic"
            actionIcon={Plus}
          />
          <div className="divide-y divide-zinc-100">
            {openCases.map((item) => (
              <div key={item.id} className="grid gap-3 px-4 py-4 md:grid-cols-[120px_1fr_160px_120px] md:items-center">
                <div>
                  <p className="text-sm font-semibold text-zinc-950">{item.id}</p>
                  <p className="text-xs text-zinc-500">{item.model}</p>
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-zinc-950">{item.issue}</p>
                  <p className="text-xs text-zinc-500">Owner: {item.owner}</p>
                </div>
                <StatusPill status={item.status} />
                <div className="flex items-center gap-2 text-sm font-medium text-zinc-700">
                  <Clock3 className="size-4 text-amber-600" />
                  {item.sla}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-lg border border-zinc-200 bg-white shadow-sm">
          <PanelHeader title="AI Recommendations" actionLabel="Ask AI" actionIcon={Sparkles} />
          <div className="space-y-3 p-4">
            {aiRecommendations.map((item) => (
              <button
                key={item}
                type="button"
                className="flex w-full items-center justify-between gap-3 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-3 text-left text-sm font-medium text-zinc-800 hover:border-teal-300 hover:bg-teal-50"
              >
                <span>{item}</span>
                <ChevronDown className="size-4 -rotate-90 text-zinc-400" />
              </button>
            ))}
          </div>
        </section>
      </div>

      <div className="grid gap-5 xl:grid-cols-[0.9fr_1.1fr_0.8fr]">
        <section className="rounded-lg border border-zinc-200 bg-white shadow-sm">
          <PanelHeader title="Announcements" actionLabel="New" actionIcon={PenLine} />
          <div className="divide-y divide-zinc-100">
            {announcements.map((item) => (
              <article key={item.title} className="px-4 py-4">
                <span className="rounded-md border border-red-200 bg-red-50 px-2 py-1 text-xs font-semibold text-red-700">
                  {item.tag}
                </span>
                <h3 className="mt-3 text-sm font-semibold text-zinc-950">{item.title}</h3>
                <p className="mt-1 text-xs text-zinc-500">{item.meta}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-lg border border-zinc-200 bg-white shadow-sm">
          <PanelHeader title="Recent Discussions" actionLabel="View Forum" actionIcon={MessageSquare} />
          <TopicList compact />
        </section>

        <section className="rounded-lg border border-zinc-200 bg-white shadow-sm">
          <PanelHeader title="Branch Ranking" actionLabel="National" actionIcon={Gauge} />
          <div className="space-y-3 p-4">
            {branchRankings.map((branch, index) => (
              <div key={branch.code} className="space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-zinc-950">
                      {index + 1}. {branch.name}
                    </p>
                    <p className="text-xs text-zinc-500">{branch.solved} solved cases</p>
                  </div>
                  <span className="text-sm font-semibold text-zinc-900">{branch.score}</span>
                </div>
                <div className="h-2 rounded-lg bg-zinc-100">
                  <div className="h-2 rounded-lg bg-teal-600" style={{ width: `${branch.score}%` }} />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function ForumView({ query }: { query: string }) {
  const [template, setTemplate] = useState("Technical Issue");
  const filtered = discussions.filter((topic) =>
    `${topic.title} ${topic.category} ${topic.branch}`.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div className="grid gap-5 xl:grid-cols-[1fr_380px]">
      <section className="rounded-lg border border-zinc-200 bg-white shadow-sm">
        <div className="border-b border-zinc-200 p-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-base font-semibold text-zinc-950">Topic Queue</h2>
              <p className="mt-1 text-sm text-zinc-500">
                Discussion, technical problem, escalation, announcement, known issue
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {["All", "Technical Problem", "Escalation", "Solved", "Known Issue"].map((item, index) => (
                <button
                  key={item}
                  type="button"
                  className={`h-9 rounded-lg border px-3 text-xs font-semibold ${
                    index === 0
                      ? "border-zinc-950 bg-zinc-950 text-white"
                      : "border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
        <TopicList topics={filtered} />
      </section>

      <aside className="space-y-5">
        <section className="rounded-lg border border-zinc-200 bg-white shadow-sm">
          <PanelHeader title="Rich Topic Editor" actionLabel="Post" actionIcon={Send} />
          <div className="space-y-4 p-4">
            <div className="flex flex-wrap gap-2">
              {["B", "I", "U", "Quote", "Code", "Table"].map((item) => (
                <button
                  key={item}
                  type="button"
                  title={item}
                  className="h-8 min-w-8 rounded-lg border border-zinc-200 bg-white px-2 text-xs font-semibold text-zinc-700 hover:bg-zinc-50"
                >
                  {item}
                </button>
              ))}
              <IconButton label="Upload attachment" icon={Paperclip} />
              <IconButton label="Upload image" icon={Upload} />
            </div>

            <label className="block">
              <span className="text-xs font-semibold text-zinc-500">Template</span>
              <select
                value={template}
                onChange={(event) => setTemplate(event.target.value)}
                className="mt-1 h-10 w-full rounded-lg border border-zinc-200 bg-white px-3 text-sm outline-none focus:border-red-400"
              >
                <option>Technical Issue</option>
                <option>News</option>
                <option>SOP</option>
              </select>
            </label>

            <input
              className="h-11 w-full rounded-lg border border-zinc-200 px-3 text-sm font-medium outline-none focus:border-red-400"
              placeholder="Judul topik"
              defaultValue="Hype 10 tidak charging setelah battery replacement"
            />

            <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-3">
              <div className="grid gap-3">
                {["Product Model", "SKU", "Serial Number", "Symptoms", "Troubleshooting Done", "Result"].map((field) => (
                  <div key={field} className="grid gap-1">
                    <span className="text-xs font-semibold text-zinc-500">{field}</span>
                    <div className="h-8 rounded-md border border-zinc-200 bg-white" />
                  </div>
                ))}
              </div>
            </div>

            <textarea
              className="min-h-32 w-full resize-none rounded-lg border border-zinc-200 p-3 text-sm outline-none focus:border-red-400"
              defaultValue="Unit selesai battery replacement, indikator adapter normal, tetapi battery tidak masuk charging. Sudah reset EC dan cek konektor battery."
            />
          </div>
        </section>

        <section className="rounded-lg border border-zinc-200 bg-white shadow-sm">
          <PanelHeader title="AI Duplicate Check" actionLabel="Run" actionIcon={Bot} />
          <div className="space-y-3 p-4">
            {[
              "Similarity 86% - Hype 10 battery rail drop",
              "Similarity 74% - Battery gauge not detected",
              "Similarity 61% - EC reset after replacement",
            ].map((item) => (
              <button
                key={item}
                type="button"
                className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-left text-sm text-zinc-700 hover:bg-teal-50"
              >
                {item}
              </button>
            ))}
          </div>
        </section>
      </aside>
    </div>
  );
}

function KnowledgeView() {
  return (
    <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
      <section className="rounded-lg border border-zinc-200 bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-zinc-200 p-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-base font-semibold text-zinc-950">Knowledge Center</h2>
            <p className="mt-1 text-sm text-zinc-500">
              SOP, Work Instruction, Driver, BIOS, Firmware, Product Bulletin
            </p>
          </div>
          <button className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-zinc-950 px-4 text-sm font-semibold text-white">
            <Plus className="size-4" />
            New Article
          </button>
        </div>

        <div className="grid gap-3 p-4 md:grid-cols-2">
          {documents.map((doc) => (
            <article key={doc.title} className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div className={`grid size-10 place-items-center rounded-lg border ${toneStyles[doc.tone]}`}>
                  {doc.category === "BIOS" || doc.category === "Driver" ? (
                    <HardDriveDownload className="size-4" />
                  ) : (
                    <FileText className="size-4" />
                  )}
                </div>
                <IconButton label="Bookmark file" icon={Bookmark} />
              </div>
              <h3 className="mt-4 text-sm font-semibold text-zinc-950">{doc.title}</h3>
              <div className="mt-3 grid grid-cols-2 gap-3 text-xs text-zinc-500">
                <span>{doc.category}</span>
                <span>{doc.version}</span>
                <span>{doc.owner}</span>
                <span>{doc.updated}</span>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3">
                <span className="text-xs font-medium text-zinc-500">{doc.downloads} downloads</span>
                <button className="inline-flex h-8 items-center gap-2 rounded-lg border border-zinc-200 px-3 text-xs font-semibold text-zinc-700">
                  <HardDriveDownload className="size-3.5" />
                  Download
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <aside className="space-y-5">
        <section className="rounded-lg border border-zinc-200 bg-white shadow-sm">
          <PanelHeader title="Version Control" actionLabel="Audit" actionIcon={ClipboardList} />
          <div className="space-y-4 p-4">
            {[
              "v3.2 - tambah battery health validation",
              "v3.1 - revisi foto konektor",
              "v3.0 - standar untuk Hype 2026",
            ].map((item) => (
              <div key={item} className="flex gap-3">
                <div className="mt-1 size-2 rounded-lg bg-red-600" />
                <p className="text-sm text-zinc-700">{item}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-lg border border-zinc-200 bg-white shadow-sm">
          <PanelHeader title="Repository Filters" actionLabel="Reset" actionIcon={MoreHorizontal} />
          <div className="grid gap-3 p-4">
            {["Product Series", "Category", "Author", "Publish Date", "Solved Status"].map((filter) => (
              <button
                key={filter}
                className="flex h-10 items-center justify-between rounded-lg border border-zinc-200 px-3 text-sm font-medium text-zinc-700"
              >
                {filter}
                <ChevronDown className="size-4 text-zinc-400" />
              </button>
            ))}
          </div>
        </section>
      </aside>
    </div>
  );
}

function ChatView() {
  return (
    <div className="grid min-h-[720px] gap-5 xl:grid-cols-[280px_1fr_320px]">
      <section className="rounded-lg border border-zinc-200 bg-white shadow-sm">
        <PanelHeader title="Channels" actionLabel="New" actionIcon={Plus} />
        <div className="space-y-1 p-3">
          {channels.map((channel, index) => (
            <button
              key={channel}
              className={`flex h-10 w-full items-center justify-between rounded-lg px-3 text-sm font-medium ${
                index === 1 ? "bg-zinc-950 text-white" : "text-zinc-600 hover:bg-zinc-50"
              }`}
            >
              <span className="flex items-center gap-2">
                <Hash className="size-4" />
                {channel}
              </span>
              {index === 5 && <span className="rounded-md bg-red-600 px-1.5 py-0.5 text-[10px] text-white">3</span>}
            </button>
          ))}
        </div>
      </section>

      <section className="flex min-h-0 flex-col rounded-lg border border-zinc-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-zinc-200 p-4">
          <div>
            <h2 className="text-base font-semibold text-zinc-950">#hardware</h2>
            <p className="mt-1 text-sm text-zinc-500">128 online - 9 typing</p>
          </div>
          <div className="flex gap-2">
            <IconButton label="Pinned messages" icon={Pin} />
            <IconButton label="Search chat" icon={Search} />
          </div>
        </div>

        <div className="flex-1 space-y-4 overflow-hidden p-4">
          {messages.map((message) => (
            <article key={`${message.name}-${message.time}`} className="flex gap-3">
              <div className="grid size-10 shrink-0 place-items-center rounded-lg bg-zinc-900 text-xs font-bold text-white">
                {message.name
                  .split(" ")
                  .map((word) => word[0])
                  .join("")
                  .slice(0, 2)}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline gap-2">
                  <h3 className="text-sm font-semibold text-zinc-950">{message.name}</h3>
                  <span className="text-xs text-zinc-500">{message.branch}</span>
                  <span className="text-xs text-zinc-400">{message.time}</span>
                </div>
                <p className="mt-1 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm text-zinc-700">
                  {message.text}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="border-t border-zinc-200 p-4">
          <div className="flex items-end gap-2 rounded-lg border border-zinc-200 bg-zinc-50 p-2">
            <textarea
              className="min-h-12 flex-1 resize-none bg-transparent px-2 py-1 text-sm outline-none"
              defaultValue="@Maya untuk unit dengan adapter tidak terdeteksi, perlu capture log EC juga?"
            />
            <IconButton label="Attach file" icon={Paperclip} />
            <button className="grid size-10 place-items-center rounded-lg bg-red-600 text-white">
              <Send className="size-4" />
            </button>
          </div>
        </div>
      </section>

      <section className="rounded-lg border border-zinc-200 bg-white shadow-sm">
        <PanelHeader title="Direct Messages" actionLabel="Search" actionIcon={Search} />
        <div className="divide-y divide-zinc-100">
          {["HQ Technical Support", "Regional Jawa Barat", "Product Engineering", "Bandung 930"].map((name, index) => (
            <button key={name} className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-zinc-50">
              <span className={`size-2 rounded-lg ${index < 2 ? "bg-emerald-500" : "bg-zinc-300"}`} />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold text-zinc-950">{name}</span>
                <span className="block truncate text-xs text-zinc-500">Read receipt active</span>
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

function EscalationView() {
  return (
    <div className="grid gap-5 xl:grid-cols-[1fr_420px]">
      <section className="rounded-lg border border-zinc-200 bg-white shadow-sm">
        <PanelHeader title="Escalation Form" actionLabel="Submit" actionIcon={Send} />
        <div className="grid gap-4 p-4 md:grid-cols-2">
          {[
            "Product Model",
            "Serial Number",
            "Part Number",
            "Priority",
            "Issue Description",
            "Troubleshooting Steps",
            "Result",
            "Attachment",
          ].map((field, index) => (
            <label key={field} className={index >= 4 ? "md:col-span-2" : ""}>
              <span className="text-xs font-semibold text-zinc-500">{field}</span>
              {index >= 4 && index <= 6 ? (
                <textarea className="mt-1 min-h-24 w-full resize-none rounded-lg border border-zinc-200 p-3 text-sm outline-none focus:border-red-400" />
              ) : index === 7 ? (
                <button className="mt-1 flex h-20 w-full items-center justify-center gap-2 rounded-lg border border-dashed border-zinc-300 bg-zinc-50 text-sm font-semibold text-zinc-600">
                  <FileArchive className="size-4" />
                  Upload photo, video, log file
                </button>
              ) : (
                <input className="mt-1 h-10 w-full rounded-lg border border-zinc-200 px-3 text-sm outline-none focus:border-red-400" />
              )}
            </label>
          ))}
        </div>
      </section>

      <aside className="space-y-5">
        <section className="rounded-lg border border-zinc-200 bg-white shadow-sm">
          <PanelHeader title="Workflow" actionLabel="SLA" actionIcon={Timer} />
          <div className="space-y-4 p-4">
            {["Branch Technician", "HQ Technical Support", "Engineering", "Resolved"].map((step, index) => (
              <div key={step} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div
                    className={`grid size-8 place-items-center rounded-lg border text-xs font-bold ${
                      index < 2
                        ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                        : "border-zinc-200 bg-zinc-50 text-zinc-500"
                    }`}
                  >
                    {index + 1}
                  </div>
                  {index < 3 && <div className="h-8 w-px bg-zinc-200" />}
                </div>
                <div>
                  <p className="text-sm font-semibold text-zinc-950">{step}</p>
                  <p className="mt-1 text-xs text-zinc-500">
                    {index === 0 ? "Submitted 14:02" : index === 1 ? "Assigned 14:18" : "Waiting"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-lg border border-zinc-200 bg-white shadow-sm">
          <PanelHeader title="SLA Monitoring" actionLabel="Report" actionIcon={Gauge} />
          <div className="grid grid-cols-2 gap-3 p-4">
            <Metric label="Response" value="16m" tone="green" />
            <Metric label="Resolution" value="18h" tone="amber" />
            <Metric label="Need Info" value="7" tone="blue" />
            <Metric label="Urgent" value="3" tone="red" />
          </div>
        </section>
      </aside>
    </div>
  );
}

function AiView() {
  return (
    <div className="grid gap-5 xl:grid-cols-[1fr_380px]">
      <section className="rounded-lg border border-zinc-200 bg-white shadow-sm">
        <PanelHeader title="AI Technical Assistant" actionLabel="New Chat" actionIcon={Sparkles} />
        <div className="space-y-5 p-4">
          <div className="rounded-lg border border-teal-200 bg-teal-50 p-4">
            <p className="text-sm font-semibold text-teal-900">Hype 10 tidak charging setelah battery replacement</p>
            <p className="mt-2 text-sm leading-6 text-teal-900">
              Kemungkinan awal: konektor battery belum terkunci penuh, EC belum membaca battery gauge, atau rail charging
              drop setelah penggantian. Cek adapter detection, reset EC, lalu bandingkan dengan SOP battery replacement v3.2.
            </p>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {[
              { label: "Forum Matches", value: "18", tone: "blue" as Tone },
              { label: "SOP Related", value: "6", tone: "green" as Tone },
              { label: "Known Issues", value: "3", tone: "amber" as Tone },
            ].map((item) => (
              <Metric key={item.label} label={item.label} value={item.value} tone={item.tone} />
            ))}
          </div>

          <div className="rounded-lg border border-zinc-200">
            <div className="border-b border-zinc-200 px-4 py-3">
              <h3 className="text-sm font-semibold text-zinc-950">Suggested Solution</h3>
            </div>
            <ol className="space-y-3 p-4 text-sm text-zinc-700">
              <li>1. Jalankan adapter detection di diagnostic tool cabang.</li>
              <li>2. Lepas battery, tahan power 30 detik, pasang kembali, lalu reset EC.</li>
              <li>3. Cek tegangan pada rail charging dan pastikan konektor battery lock penuh.</li>
              <li>4. Bila battery gauge tetap tidak terbaca, eskalasi dengan foto konektor dan log EC.</li>
            </ol>
          </div>

          <div className="flex items-end gap-2 rounded-lg border border-zinc-200 bg-zinc-50 p-2">
            <textarea
              className="min-h-14 flex-1 resize-none bg-transparent px-2 py-1 text-sm outline-none"
              defaultValue="Cari solusi untuk Pongo 725 fan full speed setelah BIOS flash"
            />
            <button className="grid size-10 place-items-center rounded-lg bg-red-600 text-white">
              <Send className="size-4" />
            </button>
          </div>
        </div>
      </section>

      <aside className="space-y-5">
        <section className="rounded-lg border border-zinc-200 bg-white shadow-sm">
          <PanelHeader title="RAG Sources" actionLabel="Sync" actionIcon={Database} />
          <div className="space-y-3 p-4">
            {["Forum Topics", "SOP", "Work Instruction", "Driver Repository", "BIOS Repository", "Escalation Cases"].map((source) => (
              <div key={source} className="flex items-center justify-between gap-3">
                <span className="text-sm font-medium text-zinc-700">{source}</span>
                <CheckCircle2 className="size-4 text-emerald-600" />
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-lg border border-zinc-200 bg-white shadow-sm">
          <PanelHeader title="Knowledge Builder" actionLabel="Review" actionIcon={FileText} />
          <div className="space-y-3 p-4">
            {["Draft root cause EC reset Pongo 725", "Draft SOP battery gauge Hype 10", "Draft known issue MyBook Z8 panel"].map((draft) => (
              <button
                key={draft}
                className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-left text-sm text-zinc-700 hover:bg-zinc-100"
              >
                {draft}
              </button>
            ))}
          </div>
        </section>
      </aside>
    </div>
  );
}

function LeaderboardView() {
  const contributors = [
    { name: "Maya Putri", role: "HQ Support", points: 3260, badge: "Master Technician" },
    { name: "Rafi Nugraha", role: "Bandung 930", points: 2240, badge: "BIOS Specialist" },
    { name: "Bima Setiawan", role: "Semarang 950", points: 1860, badge: "Fast Responder" },
    { name: "Salsa Aulia", role: "Yogyakarta 960", points: 1420, badge: "Knowledge Writer" },
  ];

  return (
    <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
      <section className="rounded-lg border border-zinc-200 bg-white shadow-sm">
        <PanelHeader title="National Ranking" actionLabel="This Month" actionIcon={ChevronDown} />
        <div className="divide-y divide-zinc-100">
          {contributors.map((person, index) => (
            <div key={person.name} className="grid gap-3 px-4 py-4 md:grid-cols-[64px_1fr_160px_160px] md:items-center">
              <div className="grid size-10 place-items-center rounded-lg bg-zinc-950 text-sm font-bold text-white">
                {index + 1}
              </div>
              <div>
                <p className="text-sm font-semibold text-zinc-950">{person.name}</p>
                <p className="text-xs text-zinc-500">{person.role}</p>
              </div>
              <span className="text-sm font-semibold text-zinc-900">{person.points.toLocaleString()} pts</span>
              <span className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-800">
                {person.badge}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-lg border border-zinc-200 bg-white shadow-sm">
        <PanelHeader title="Point Sources" actionLabel="Rules" actionIcon={ClipboardList} />
        <div className="space-y-3 p-4">
          {[
            ["Topic dibuat", "+5"],
            ["Balasan teknis", "+8"],
            ["Solusi diterima", "+35"],
            ["Upload dokumen", "+20"],
            ["Membantu cabang lain", "+25"],
          ].map(([label, value]) => (
            <div
              key={label}
              className="flex items-center justify-between gap-3 border-b border-zinc-100 pb-3 last:border-0 last:pb-0"
            >
              <span className="text-sm text-zinc-700">{label}</span>
              <span className="text-sm font-semibold text-emerald-700">{value}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function AdminView() {
  return (
    <div className="grid gap-5 xl:grid-cols-[1fr_380px]">
      <section className="rounded-lg border border-zinc-200 bg-white shadow-sm">
        <PanelHeader title="Pending Approval" actionLabel="Approve All" actionIcon={CheckCircle2} />
        <div className="divide-y divide-zinc-100">
          {approvals.map((user) => (
            <div key={user.nik} className="grid gap-3 px-4 py-4 lg:grid-cols-[1fr_170px_160px] lg:items-center">
              <div className="flex min-w-0 items-center gap-3">
                <div className="grid size-10 shrink-0 place-items-center rounded-lg bg-zinc-950 text-xs font-bold text-white">
                  {user.name
                    .split(" ")
                    .map((word) => word[0])
                    .join("")
                    .slice(0, 2)}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-zinc-950">{user.name}</p>
                  <p className="truncate text-xs text-zinc-500">{user.email}</p>
                  <p className="mt-1 text-xs text-zinc-500">
                    {user.nik} - {user.branch}
                  </p>
                </div>
              </div>
              <span className="text-sm text-zinc-500">{user.requested}</span>
              <div className="flex gap-2">
                <button className="h-9 rounded-lg border border-zinc-200 px-3 text-xs font-semibold text-zinc-700">
                  Reject
                </button>
                <button className="h-9 rounded-lg bg-red-600 px-3 text-xs font-semibold text-white">
                  Approve
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <aside className="space-y-5">
        <section className="rounded-lg border border-zinc-200 bg-white shadow-sm">
          <PanelHeader title="RBAC Summary" actionLabel="Edit" actionIcon={Settings} />
          <div className="grid gap-3 p-4">
            {roles.map((role) => (
              <div key={role} className="flex items-center justify-between rounded-lg border border-zinc-200 px-3 py-2">
                <span className="text-sm font-medium text-zinc-700">{role}</span>
                <span className="text-xs text-zinc-500">
                  {role === "Technician" ? "1,092 users" : role === "Admin" ? "8 users" : "34 users"}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-lg border border-zinc-200 bg-white shadow-sm">
          <PanelHeader title="Audit Log" actionLabel="Export" actionIcon={FileText} />
          <div className="space-y-3 p-4">
            {["Role changed: Product Engineer", "File uploaded: BIOS 1.14", "Topic closed: ESC-2392"].map((log) => (
              <div key={log} className="flex gap-3 text-sm text-zinc-700">
                <Clock3 className="mt-0.5 size-4 shrink-0 text-zinc-400" />
                <span>{log}</span>
              </div>
            ))}
          </div>
        </section>
      </aside>
    </div>
  );
}

function TopicList({ topics = discussions, compact = false }: { topics?: typeof discussions; compact?: boolean }) {
  return (
    <div className="divide-y divide-zinc-100">
      {topics.map((topic) => (
        <article
          key={topic.title}
          className={`grid gap-3 px-4 py-4 ${compact ? "" : "lg:grid-cols-[1fr_140px_88px_88px] lg:items-center"}`}
        >
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-1 text-xs font-semibold text-zinc-600">
                {topic.category}
              </span>
              <StatusPill status={topic.status} />
            </div>
            <h3 className="mt-2 truncate text-sm font-semibold text-zinc-950">{topic.title}</h3>
            <p className="mt-1 text-xs text-zinc-500">
              {topic.branch} - {topic.time} lalu
            </p>
          </div>
          {!compact && (
            <>
              <div className="flex items-center gap-2 text-sm text-zinc-600">
                <MessageSquare className="size-4 text-zinc-400" />
                {topic.replies} replies
              </div>
              <div className="flex items-center gap-2 text-sm text-zinc-600">
                <ThumbsUp className="size-4 text-zinc-400" />
                {topic.views}
              </div>
              <button className="h-9 rounded-lg border border-zinc-200 px-3 text-xs font-semibold text-zinc-700">
                Open
              </button>
            </>
          )}
        </article>
      ))}
    </div>
  );
}

function PanelHeader({
  title,
  actionLabel,
  actionIcon: ActionIcon,
}: {
  title: string;
  actionLabel: string;
  actionIcon: LucideIcon;
}) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-zinc-200 px-4 py-3">
      <h2 className="min-w-0 truncate text-base font-semibold text-zinc-950">{title}</h2>
      <button className="inline-flex h-9 shrink-0 items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 text-xs font-semibold text-zinc-700 hover:bg-zinc-50">
        <ActionIcon className="size-3.5" />
        {actionLabel}
      </button>
    </div>
  );
}

function StatusPill({ status }: { status: string }) {
  return (
    <span className={`w-fit rounded-md border px-2 py-1 text-xs font-semibold ${statusStyles[status] ?? toneStyles.zinc}`}>
      {status}
    </span>
  );
}

function Metric({ label, value, tone }: { label: string; value: string; tone: Tone }) {
  return (
    <div className={`rounded-lg border p-4 ${toneStyles[tone]}`}>
      <p className="text-xs font-semibold">{label}</p>
      <p className="mt-2 text-2xl font-semibold">{value}</p>
    </div>
  );
}

function IconButton({ label, icon: Icon, badge }: { label: string; icon: LucideIcon; badge?: string }) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      className="relative grid size-10 shrink-0 place-items-center rounded-lg border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50"
    >
      <Icon className="size-4" />
      {badge && (
        <span className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-md bg-red-600 text-[10px] font-bold text-white">
          {badge}
        </span>
      )}
    </button>
  );
}
