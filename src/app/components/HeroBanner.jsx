export default function HeroBanner() {
  const loanBars = [
    {
      title: "وام خرید کالا",
      subtitle: "مناسب خرید موبایل، لپ‌تاپ، لوازم خانگی و بیشتر",
      amount: "تا ۵۰ میلیون تومان",
      period: "بازپرداخت تا ۲۴ ماه",
      badge: "محبوب",
      width: "w-[78%]",
    },
    {
      title: "وام بدون ضامن",
      subtitle: "فرآیند سریع‌تر با مدارک کمتر و شرایط ساده‌تر",
      amount: "تا ۱۰۰ میلیون تومان",
      period: "بازپرداخت تا ۳۶ ماه",
      badge: "سریع",
      width: "w-[88%]",
    },
    {
      title: "وام VIP",
      subtitle: "بیشترین سقف اعتبار برای خریدهای ویژه و حرفه‌ای",
      amount: "تا ۲۰۰ میلیون تومان",
      period: "بازپرداخت تا ۴۸ ماه",
      badge: "ویژه",
      width: "w-full",
    },
  ];

  const stats = [
    { value: "+۱۵هزار", label: "وام تایید شده" },
    { value: "۲۴ ساعت", label: "میانگین بررسی" },
    { value: "۰٪", label: "پیش‌پرداخت" },
    { value: "۴۸ ماه", label: "حداکثر بازپرداخت" },
  ];

  return (
    <section className="relative overflow-hidden px-4 py-20">
      <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 via-transparent to-yellow-500/10" />
      <div className="absolute top-10 left-1/4 h-72 w-72 rounded-full bg-amber-500/15 blur-3xl" />
      <div className="absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-yellow-500/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Text Side */}
          <div className="text-right">
            <span className="mb-5 inline-flex rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-sm font-bold text-amber-300">
              ✨ گزینه‌های ویژه تامین اعتبار
            </span>

            <h1 className="mb-6 text-4xl font-black leading-tight text-white md:text-6xl">
              بهترین گزینه‌های
              <span className="block bg-gradient-to-l from-amber-300 via-yellow-400 to-amber-500 bg-clip-text text-transparent">
                وام برای خرید اقساطی
              </span>
            </h1>

            <p className="mb-8 max-w-xl mr-auto text-base leading-8 text-slate-300 md:text-lg">
              برای هر نوع خرید، از کالاهای روزمره تا خریدهای ویژه، چند مسیر
              اعتباری قدرتمند در اختیار شماست. سریع، مطمئن و با بازپرداخت
              بلندمدت.
            </p>

            <div className="flex flex-wrap justify-end gap-4">
              <button className="rounded-2xl bg-gradient-to-l from-amber-500 to-yellow-400 px-7 py-4 font-bold text-slate-950 shadow-lg shadow-amber-500/30 transition hover:scale-105">
                مشاهده گزینه‌ها
              </button>
              <button className="rounded-2xl border border-amber-400/30 bg-white/5 px-7 py-4 font-bold text-amber-300 backdrop-blur-sm transition hover:bg-amber-400/10">
                شروع خرید اقساطی
              </button>
            </div>
          </div>

          {/* Bars Side */}
          <div className="space-y-5">
            {loanBars.map((loan, index) => (
              <div
                key={index}
                className="rounded-3xl border border-amber-400/20 bg-slate-900/70 p-5 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.25)]"
              >
                <div className="mb-4 flex items-start justify-between gap-4">
                  <div className="rounded-xl border border-amber-400/20 bg-amber-400/10 px-3 py-1 text-xs font-bold text-amber-300">
                    {loan.badge}
                  </div>

                  <div className="text-right">
                    <h3 className="text-xl font-extrabold text-white">
                      {loan.title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-slate-400">
                      {loan.subtitle}
                    </p>
                  </div>
                </div>

                <div className="mb-3 h-4 w-full overflow-hidden rounded-full bg-slate-800">
                  <div
                    className={`h-full ${loan.width} rounded-full bg-gradient-to-l from-amber-400 via-yellow-400 to-amber-500 shadow-[0_0_20px_rgba(251,191,36,0.45)]`}
                  />
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="font-bold text-amber-300">
                    {loan.amount}
                  </span>
                  <span className="text-slate-300">{loan.period}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="mt-14 grid gap-4 md:grid-cols-4">
          {stats.map((item, index) => (
            <div
              key={index}
              className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center backdrop-blur-md"
            >
              <div className="text-2xl font-black text-amber-300">
                {item.value}
              </div>
              <div className="mt-2 text-sm text-slate-400">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
