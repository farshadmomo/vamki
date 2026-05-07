import ProductCard from "./ProductCard";

export default function Products() {
  return (
    <section className="max-w-7xl mx-auto px-6 pb-16">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <div className="w-1 h-6 rounded-full bg-gradient-to-b from-amber-400 to-yellow-300" />
          <h2 className="text-lg font-semibold text-slate-50">
            کالاهای پیشنهادی ویژه شما
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <ProductCard
          badge="تخفیف ویژه VIP"
          title="تلویزیون ۵۵ اینچ QLED سری رویال با پنل کریستالی و سیستم صوتی فراگیر"
          price="۱۲۶,۰۰۰,۰۰۰"
          oldPrice="۱۴۰,۰۰۰,۰۰۰"
        />
        <ProductCard
          badge="پیشنهاد اختصاصی"
          title="iPhone 13 Pro 256GB نسخه لاکچری با گارانتی پریمیوم و اکسسوری هدیه"
          price="۱۶۴,۰۰۰,۰۰۰"
        />
        <ProductCard
          title="سرخ‌کن بدون روغن فیلیپس سری گلد با روکش تفلون تقویت‌شده و طراحی مینیمال"
          price="۲۲,۹۵۰,۰۰۰"
        />
        <ProductCard
          badge="تخفیف محدود"
          title="عطر ادکلن دیور هوم نسخه کالکشن ویژه با پکیجینگ کلکسیونی"
          price="۹,۹۸۰,۰۰۰"
          oldPrice="۱۲,۰۰۰,۰۰۰"
        />
      </div>
    </section>
  );
}
