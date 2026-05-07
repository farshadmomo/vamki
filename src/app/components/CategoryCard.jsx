export default function CategoryCard({ icon, title, gradient }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl bg-slate-900/95 border border-slate-700/80 px-4 py-5 flex flex-col items-center justify-between shadow-[0_18px_45px_rgba(15,23,42,0.7)]">
      <div
        className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${gradient}`}
      />
      <div className="absolute inset-px rounded-2xl border border-white/5 pointer-events-none" />

      <div className="relative flex flex-col items-center gap-3">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-white/15 to-white/5 flex items-center justify-center border border-white/15 shadow-lg">
          <span className="text-2xl">{icon}</span>
        </div>
        <div className="text-center">
          <p className="text-xs text-slate-300/90 group-hover:text-white transition-colors">
            دسته VIP
          </p>
          <h3 className="mt-1 text-sm font-semibold text-white">{title}</h3>
        </div>
      </div>
    </div>
  );
}
