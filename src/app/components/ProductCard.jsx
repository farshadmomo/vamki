import { ShoppingBag, Sparkles } from "lucide-react";

export default function ProductCard({ badge, title, price, oldPrice }) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-slate-950/95 border border-slate-800/90 shadow-[0_22px_60px_rgba(15,23,42,0.95)] group">
      <div className="absolute inset-0 bg-gradient-to-br from-amber-500/8 via-amber-400/4 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {badge && (
        <div className="absolute top-4 left-4 z-10">
          <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-l from-amber-500 to-yellow-400 px-3 py-1 text-[11px] font-semibold text-slate-900 shadow-md shadow-amber-500/40">
            <Sparkles className="w-3 h-3" />
            {badge}
          </span>
        </div>
      )}

      <div className="relative h-56 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_#facc15_0,_#0f172a_55%,_#020617_100%)] opacity-70" />
        <div className="relative h-full flex items-center justify-center">
          <div className="w-32 h-32 rounded-3xl border border-amber-200/40 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 shadow-[0_18px_40px_rgba(15,23,42,1)] group-hover:scale-105 transition-transform duration-500" />
        </div>
      </div>

      <div className="relative px-5 pt-4 pb-5">
        <p className="text-sm font-semibold text-slate-50 line-clamp-2 min-h-[40px]">
          {title}
        </p>

        <div className="mt-4 flex items-end justify-between">
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-[11px] text-slate-400">از</span>
              <span className="text-lg font-bold bg-gradient-to-l from-amber-400 via-yellow-300 to-amber-200 bg-clip-text text-transparent">
                {price}
              </span>
            </div>
            <div className="flex items-center gap-2 mt-1">
              {oldPrice && (
                <span className="text-[11px] text-slate-500 line-through">
                  {oldPrice}
                </span>
              )}
              <span className="text-[11px] text-slate-400">تومان</span>
            </div>
          </div>

          <button
            type="button"
            className="inline-flex items-center gap-1 rounded-2xl border border-amber-400/60 bg-gradient-to-l from-amber-500/90 to-yellow-400/90 px-3 py-1.5 text-[11px] font-semibold text-slate-900 shadow-md shadow-amber-500/40 group-hover:shadow-lg group-hover:shadow-amber-500/60 transition-all"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            مشاهده پیشنهاد
          </button>
        </div>
      </div>
    </div>
  );
}
