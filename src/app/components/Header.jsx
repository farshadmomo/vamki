"use client";

import { Search, User, Sparkles } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/70 backdrop-blur-2xl">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-400 via-yellow-500 to-amber-700 flex items-center justify-center shadow-[0_18px_40px_rgba(245,158,11,0.8)]">
                <Sparkles className="w-6 h-6 text-slate-950" />
              </div>
              <div className="absolute inset-0 rounded-2xl border border-amber-100/60" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-extrabold bg-gradient-to-l from-amber-300 via-yellow-200 to-white bg-clip-text text-transparent tracking-tight">
                وام کی
              </span>
              <span className="text-[11px] text-slate-400">
                باشگاه مشتریان ممتاز
              </span>
            </div>
          </div>

          {/* Search */}
          <div className="flex-1 max-w-2xl">
            <div className="relative group">
              <Search className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-hover:text-amber-400 transition-colors" />
              <input
                type="text"
                placeholder="جستجوی کالاهای ویژه برای مشتریان VIP..."
                className="w-full pr-12 pl-4 py-3.5 rounded-2xl bg-slate-900/80 border border-slate-700/80 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-400/60 focus:border-amber-300 shadow-[0_12px_30px_rgba(15,23,42,0.7)]"
              />
            </div>
          </div>

          {/* Nav */}
          <nav className="hidden md:flex items-center gap-6 text-[13px]">
            <span className="text-slate-200 hover:text-amber-300 transition-colors cursor-pointer">
              خرید حضوری VIP
            </span>
            <span className="text-slate-300 hover:text-amber-300 transition-colors cursor-pointer">
              کالاها
            </span>
            <span className="text-slate-400 hover:text-amber-200 transition-colors cursor-pointer">
              درباره ما
            </span>
          </nav>

          {/* Login */}
          <button
            type="button"
            className="hidden sm:inline-flex items-center gap-2 rounded-2xl bg-gradient-to-l from-amber-500 to-yellow-400 px-4 py-2.5 text-xs font-semibold text-slate-950 shadow-[0_18px_40px_rgba(245,158,11,0.88)] hover:shadow-[0_20px_50px_rgba(245,158,11,1)] transition-all"
          >
            <User className="w-4 h-4" />
            ورود / ثبت‌نام VIP
          </button>
        </div>
      </div>
    </header>
  );
}
