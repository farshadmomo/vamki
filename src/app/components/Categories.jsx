import { ChevronLeft } from "lucide-react";
import CategoryCard from "./CategoryCard";

export default function Categories() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <div className="w-1 h-6 rounded-full bg-gradient-to-b from-amber-400 to-yellow-300" />
          <h2 className="text-lg font-semibold text-slate-50">
            دسته‌بندی‌های منتخب برای شما
          </h2>
        </div>
        <button
          type="button"
          className="flex items-center gap-1 text-[11px] text-slate-300 hover:text-amber-300 transition-colors"
        >
          مشاهده همه دسته‌ها
          <ChevronLeft className="w-3 h-3" />
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        <CategoryCard
          icon="🚗"
          title="خودرو، ابزار و صنعتی"
          gradient="from-sky-500/60 via-cyan-400/70 to-emerald-400/60"
        />
        <CategoryCard
          icon="⚽"
          title="ورزش پریمیوم"
          gradient="from-emerald-500/60 via-lime-400/70 to-amber-300/70"
        />
        <CategoryCard
          icon="✈️"
          title="گردشگری لوکس"
          gradient="from-fuchsia-500/60 via-pink-400/70 to-rose-400/70"
        />
        <CategoryCard
          icon="👗"
          title="مد و پوشاک لاکچری"
          gradient="from-violet-500/60 via-purple-400/70 to-amber-300/70"
        />
        <CategoryCard
          icon="🛋️"
          title="خانه و آشپزخانه پریمیوم"
          gradient="from-amber-500/60 via-orange-400/70 to-red-400/70"
        />
        <CategoryCard
          icon="💎"
          title="طلا و نقره"
          gradient="from-yellow-400/80 via-amber-300/80 to-emerald-200/80"
        />
        <CategoryCard
          icon="📱"
          title="کالای دیجیتال خاص"
          gradient="from-sky-500/70 via-blue-500/70 to-indigo-500/70"
        />
      </div>
    </section>
  );
}
