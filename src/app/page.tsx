"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Zap,
  Palette,
  Code2,
  Rocket,
  ArrowRight,
  Check,
  Copy,
  Terminal,
  Layers,
  Sparkles,
  ChevronRight,
  X,
  Send,
  ArrowUpRight,
  ArrowDownLeft,
  TrendingUp,
  Clock,
} from "lucide-react";
import { cn } from "@/lib/cn";
import type { AppData } from "@/types";

// ─── Landing Page ────────────────────────────────────────────────────────────

export default function LandingPage() {
  const [copied, setCopied] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [data, setData] = useState<AppData | null>(null);
  const [sendAmount, setSendAmount] = useState("");
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const showToast = useCallback((message: string, type: "success" | "error") => {
    setToast({ message, type });
  }, []);

  // Clear toast timeout safely
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  // Fetch initial data
  useEffect(() => {
    let active = true;
    async function loadData() {
      try {
        const res = await fetch("/api/pay");
        const json = await res.json();
        if (active) {
          setData(json);
        }
      } catch {
        if (active) {
          showToast("Failed to load demo data", "error");
        }
      }
    }
    loadData();
    return () => {
      active = false;
    };
  }, [showToast]);

  const copyCommand = useCallback(() => {
    navigator.clipboard.writeText(
      "git clone https://github.com/your-username/tenex-scaffold.git"
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, []);

  const handleSendAction = async () => {
    const amount = parseFloat(sendAmount);
    if (isNaN(amount) || amount <= 0) {
      showToast("Enter a valid amount", "error");
      return;
    }

    setSending(true);
    try {
      const res = await fetch("/api/pay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount }),
      });
      const json = await res.json();

      if (json.success) {
        setData(json.data);
        setSendAmount("");
        showToast(`$${amount.toFixed(2)} sent successfully!`, "success");
      } else {
        showToast(json.error || "Payment failed", "error");
      }
    } catch {
      showToast("Network error", "error");
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <div className="min-h-screen px-4 py-8 md:px-8 lg:px-12 max-w-6xl mx-auto">
        {/* ── Hero ── */}
        <header className="pt-8 pb-20 md:pt-16 md:pb-28 animate-fade-up">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-dot" />
            <span className="text-xs text-zinc-500 uppercase tracking-wider font-medium">
              Ready to build
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
            <span className="bg-gradient-to-br from-zinc-100 via-zinc-300 to-zinc-500 bg-clip-text text-transparent">
              Clone. Hack.
            </span>
            <br />
            <span className="bg-gradient-to-br from-violet-400 to-violet-600 bg-clip-text text-transparent">
              Ship.
            </span>
          </h1>

          <p className="text-lg md:text-xl text-zinc-400 max-w-xl mb-10 leading-relaxed">
            A premium Next.js starter template with an unforgiving design
            language. Go from idea to deployed product in minutes.
          </p>

          {/* Clone command */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <button
              onClick={copyCommand}
              className="group inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-sm font-mono text-zinc-300 transition-all duration-200 hover:border-violet-500/30 hover:shadow-[0_0_30px_rgba(167,139,250,0.08)] cursor-pointer"
            >
              <Terminal size={16} className="text-violet-400" />
              <span className="text-zinc-500">$</span>
              <span>git clone tenex-scaffold</span>
              {copied ? (
                <Check
                  size={14}
                  className="text-emerald-400 ml-auto transition-all"
                />
              ) : (
                <Copy
                  size={14}
                  className="text-zinc-600 ml-auto group-hover:text-zinc-400 transition-colors"
                />
              )}
            </button>

            <button
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-br from-violet-600 to-violet-500 text-white text-sm font-semibold transition-all duration-200 hover:shadow-[0_0_30px_rgba(167,139,250,0.2)] hover:-translate-y-px active:translate-y-0 cursor-pointer"
            >
              <Sparkles size={16} />
              See it in action
              <ArrowRight size={14} />
            </button>
          </div>
        </header>

        {/* ── Feature Cards ── */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-20">
          {[
            {
              icon: Zap,
              title: "Zero Friction",
              description:
                "Clone the repo and start building. No config, no boilerplate, no decisions.",
              color: "amber",
              badge: "npm run dev",
              badgeIcon: Terminal,
            },
            {
              icon: Palette,
              title: "Premium by Default",
              description:
                "Dark mode, smooth animations, design tokens. Looks incredible out of the box.",
              color: "violet",
              badge: "Tailwind v4",
              badgeIcon: Layers,
            },
            {
              icon: Rocket,
              title: "Ship Instantly",
              description:
                "Deploy-ready. One command to Vercel, Netlify, or anywhere Node runs.",
              color: "emerald",
              badge: "npx vercel",
              badgeIcon: ArrowUpRight,
            },
          ].map((feature, i) => (
            <div
              key={feature.title}
              className={cn(
                "group relative rounded-2xl border border-zinc-800 bg-zinc-900 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_40px_rgba(0,0,0,0.5)] overflow-hidden animate-fade-up",
                i === 0 && "animate-fade-up-1 hover:border-amber-500/30",
                i === 1 && "animate-fade-up-2 hover:border-violet-500/30",
                i === 2 && "animate-fade-up-3 hover:border-emerald-500/30"
              )}
            >
              <div
                className={cn(
                  "absolute inset-0 rounded-2xl bg-gradient-to-br to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none",
                  feature.color === "amber" && "from-amber-500/[0.06]",
                  feature.color === "violet" && "from-violet-500/[0.06]",
                  feature.color === "emerald" && "from-emerald-500/[0.06]"
                )}
              />
              <div className="relative">
                <div
                  className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-200 group-hover:scale-105",
                    feature.color === "amber" &&
                      "bg-amber-500/12 text-amber-400",
                    feature.color === "violet" &&
                      "bg-violet-500/12 text-violet-400",
                    feature.color === "emerald" &&
                      "bg-emerald-500/12 text-emerald-400"
                  )}
                >
                  <feature.icon size={22} />
                </div>
                <h2 className="text-lg font-semibold mb-1">{feature.title}</h2>
                <p className="text-sm text-zinc-500 mb-4">
                  {feature.description}
                </p>
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium font-mono",
                      feature.color === "amber" &&
                        "bg-amber-500/10 text-amber-400",
                      feature.color === "violet" &&
                        "bg-violet-500/10 text-violet-400",
                      feature.color === "emerald" &&
                        "bg-emerald-500/10 text-emerald-400"
                    )}
                  >
                    <feature.badgeIcon size={12} />
                    {feature.badge}
                  </span>
                  <ChevronRight size={16} className="text-zinc-600" />
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* ── Stack Section ── */}
        <section className="mb-20 animate-fade-up">
          <h3 className="text-sm font-medium text-zinc-500 uppercase tracking-wider mb-6">
            What&apos;s Inside
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { label: "Next.js 16", sub: "App Router" },
              { label: "React 19", sub: "Server Components" },
              { label: "Tailwind v4", sub: "Utility-first" },
              { label: "TypeScript 5", sub: "Strict mode" },
              { label: "Geist Font", sub: "Sans + Mono" },
              { label: "Lucide Icons", sub: "300+ icons" },
              { label: "cn() Utility", sub: "clsx + twMerge" },
              { label: "ESLint 9", sub: "Flat config" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-zinc-800 bg-zinc-900/50 px-4 py-3 transition-colors duration-150 hover:border-zinc-700"
              >
                <p className="text-sm font-medium text-zinc-200">
                  {item.label}
                </p>
                <p className="text-xs text-zinc-600">{item.sub}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Live Demo: Transaction Feed ── */}
        <section className="mb-20 animate-fade-up">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-sm font-medium text-zinc-500 uppercase tracking-wider">
              Live Component Demo
            </h3>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse-dot" />
              Interactive
            </span>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 overflow-hidden">
            {!data ? (
              <div className="px-5 py-8 text-center text-zinc-500 text-sm">
                Loading demo feed...
              </div>
            ) : data.goPay.transactions.length === 0 ? (
              <div className="px-5 py-8 text-center text-zinc-500 text-sm">
                No transactions yet. Open the demo drawer to send money!
              </div>
            ) : (
              data.goPay.transactions.map((txn) => (
                <div
                  key={txn.id}
                  className="flex items-center justify-between px-5 py-3.5 border-b border-zinc-800/50 last:border-b-0 transition-colors duration-150 hover:bg-zinc-800/30"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        "w-8 h-8 rounded-lg flex items-center justify-center",
                        txn.amount < 0
                          ? "bg-red-500/10 text-red-400"
                          : "bg-emerald-500/10 text-emerald-400"
                      )}
                    >
                      {txn.amount < 0 ? (
                        <ArrowUpRight size={16} />
                      ) : (
                        <ArrowDownLeft size={16} />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-zinc-200">
                        {txn.type}
                      </p>
                      <p className="text-xs text-zinc-600">{txn.date}</p>
                    </div>
                  </div>
                  <span
                    className={cn(
                      "font-mono text-sm font-medium",
                      txn.amount < 0 ? "text-red-400" : "text-emerald-400"
                    )}
                  >
                    {txn.amount < 0 ? "-" : "+"}$
                    {Math.abs(txn.amount).toFixed(2)}
                  </span>
                </div>
              ))
            )}
          </div>
        </section>

        {/* ── Architecture Rules ── */}
        <section className="mb-20 animate-fade-up">
          <h3 className="text-sm font-medium text-zinc-500 uppercase tracking-wider mb-6">
            Architecture Rules
          </h3>
          <div className="space-y-2">
            {[
              "All styling lives inline as Tailwind utility classes",
              "globals.css holds only tokens, keyframes, and animation utilities",
              "Use cn() for conditional class merging",
              "Shared types live in @/types — no inline interfaces",
              "Design tokens in :root define your brand palette",
            ].map((rule) => (
              <div
                key={rule}
                className="flex items-start gap-3 px-4 py-3 rounded-lg border border-zinc-800/50 bg-zinc-900/30"
              >
                <Check
                  size={16}
                  className="text-violet-400 mt-0.5 shrink-0"
                />
                <p className="text-sm text-zinc-300">{rule}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── CTA Footer ── */}
        <footer className="pb-16 text-center animate-fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900 border border-zinc-800 mb-8">
            <Code2 size={14} className="text-violet-400" />
            <span className="text-xs text-zinc-500">
              Built with Tenex Scaffold
            </span>
          </div>
          <p className="text-zinc-600 text-sm">
            Clone it. Make it yours. Ship something great.
          </p>
        </footer>
      </div>

      {/* ── Interactive Demo Drawer ── */}
      {drawerOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 animate-fade-in"
            onClick={() => setDrawerOpen(false)}
          />

          <div
            className="fixed top-0 right-0 bottom-0 w-[min(440px,92vw)] bg-zinc-900 border-l border-zinc-800 z-50 overflow-y-auto animate-slide-in shadow-[-10px_0_40px_rgba(0,0,0,0.4)]"
            role="dialog"
            aria-label="Interactive Demo"
          >
            <div className="p-6">
              {/* Drawer header */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-violet-500/12 text-violet-400 flex items-center justify-center">
                    <Sparkles size={20} />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold">Interactive Demo</h2>
                    <p className="text-xs text-zinc-500">
                      Components in action
                    </p>
                  </div>
                </div>
                <button
                  id="close-drawer"
                  className="flex items-center justify-center w-9 h-9 rounded-lg border border-zinc-800 bg-transparent text-zinc-400 cursor-pointer transition-all duration-150 hover:bg-zinc-800 hover:text-zinc-100 hover:border-zinc-700"
                  onClick={() => setDrawerOpen(false)}
                >
                  <X size={18} />
                </button>
              </div>

              {/* Stats card */}
              <div className="rounded-xl bg-gradient-to-br from-violet-600/20 via-zinc-900 to-zinc-900 border border-violet-500/20 p-6 mb-6">
                <p className="text-xs text-zinc-500 uppercase tracking-wider font-medium mb-2">
                  Demo Balance
                </p>
                <p className="text-3xl font-bold tracking-tight tabular-nums bg-gradient-to-br from-zinc-100 to-zinc-400 bg-clip-text text-transparent">
                  {data ? `$${data.user.walletBalance.toFixed(2)}` : "$0.00"}
                </p>
                <div className="flex gap-2 mt-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400">
                    <TrendingUp size={12} />
                    Active
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-zinc-800 text-zinc-400">
                    <Clock size={12} />
                    Live data
                  </span>
                </div>
              </div>

              {/* Demo input */}
              <div className="mb-8">
                <h3 className="text-sm font-medium text-zinc-400 mb-3">
                  Send Money Demo
                </h3>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 text-sm">
                      $
                    </span>
                    <input
                      id="demo-input"
                      type="number"
                      className="w-full py-3 pl-7 pr-4 bg-zinc-950 border border-zinc-800 rounded-xl text-zinc-100 text-base font-[inherit] outline-none transition-all duration-200 focus:border-violet-500 focus:ring-[3px] focus:ring-violet-500/15 placeholder:text-zinc-600"
                      placeholder="0.00"
                      value={sendAmount}
                      onChange={(e) => setSendAmount(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleSendAction()}
                      min="0"
                      step="0.01"
                    />
                  </div>
                  <button
                    id="demo-action-btn"
                    className="px-5 py-3 bg-gradient-to-br from-violet-600 to-violet-400 text-white border-none rounded-xl text-[15px] font-semibold font-[inherit] cursor-pointer transition-all duration-200 flex items-center gap-2 hover:shadow-[0_0_30px_rgba(167,139,250,0.15)] hover:-translate-y-px active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed"
                    onClick={handleSendAction}
                    disabled={sending || !sendAmount}
                  >
                    {sending ? (
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <Send size={16} />
                    )}
                    Send
                  </button>
                </div>
              </div>

              {/* Demo transaction list */}
              <div>
                <h3 className="text-sm font-medium text-zinc-400 mb-3">
                  Transaction Feed
                </h3>
                <div className="space-y-1">
                  {!data ? (
                    <div className="py-4 text-center text-zinc-600 text-xs">
                      Loading transactions...
                    </div>
                  ) : data.goPay.transactions.length === 0 ? (
                    <div className="py-4 text-center text-zinc-600 text-xs">
                      No transactions recorded.
                    </div>
                  ) : (
                    data.goPay.transactions.map((txn) => (
                      <div
                        key={txn.id}
                        className="flex items-center justify-between py-3.5 border-b border-zinc-800/50 last:border-b-0"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={cn(
                              "w-7 h-7 rounded-md flex items-center justify-center",
                              txn.amount < 0
                                ? "bg-red-500/10 text-red-400"
                                : "bg-emerald-500/10 text-emerald-400"
                            )}
                          >
                            {txn.amount < 0 ? (
                              <ArrowUpRight size={14} />
                            ) : (
                              <ArrowDownLeft size={14} />
                            )}
                          </div>
                          <div>
                            <p className="text-sm text-zinc-200">{txn.type}</p>
                            <p className="text-xs text-zinc-600">{txn.date}</p>
                          </div>
                        </div>
                        <span
                          className={cn(
                            "font-mono text-sm",
                            txn.amount < 0
                              ? "text-red-400"
                              : "text-emerald-400"
                          )}
                        >
                          {txn.amount < 0 ? "-" : "+"}$
                          {Math.abs(txn.amount).toFixed(2)}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Drawer footer */}
              <div className="mt-8 pt-6 border-t border-zinc-800">
                <p className="text-xs text-zinc-600 text-center">
                  This drawer demonstrates fullstack API route integration, updating 
                  global state dynamically on successful payload execution.
                </p>
              </div>
            </div>
          </div>
        </>
      )}

      {/* ── Toast Notification ── */}
      {toast && (
        <div
          className={cn(
            "fixed bottom-6 left-1/2 -translate-x-1/2 px-5 py-3 rounded-xl text-sm font-medium z-[60] animate-toast-in shadow-[0_10px_40px_rgba(0,0,0,0.5)]",
            toast.type === "success"
              ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20"
              : "bg-red-500/15 text-red-400 border border-red-500/20"
          )}
        >
          {toast.message}
        </div>
      )}
    </>
  );
}
