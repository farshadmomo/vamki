import { Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative border-b border-slate-800/80">
      <div className="absolute inset-0">
        <div className="absolute -top-32 right-24 w-72 h-72 bg-amber-500/15 blur-3xl rounded-full" />
        <div className="absolute top-10 left-10 w-60 h-60 bg-amber-300/10 blur-3xl rounded-full" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-16">
        <div className="flex flex-col items-center text-center gap-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-200/40 bg-amber-500/5 px-4 py-1.5 text-xs text-amber-100 shadow-[0_0_30px_rgba(245,158,11,0.35)]">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>دسترسی اختصاصی به پیشنهادهای محدود و لاکچری</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-50">
            نیاز به راهنمایی دارید؟
          </h1>
          <p className="max-w-xl text-sm md:text-base text-slate-300">
            مشاوران اختصاصی ازکی‌وام، متناسب با سبک زندگی لوکس شما، بهترین
            کالاها و شرایط پرداخت را پیشنهاد می‌دهند.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-300">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-900/70 border border-slate-700/80">
              پشتیبانی اختصاصی ۲۴/۷
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-900/70 border border-slate-700/80">
              تسویه منعطف مخصوص VIP
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-900/70 border border-slate-700/80">
              تضمین اصالت کالاهای لوکس
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
