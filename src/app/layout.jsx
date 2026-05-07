import "./globals.css";

export const metadata = {
  title: "وام کی - باشگاه مشتریان ممتاز",
  description: "تجربه خرید لوکس و منحصر به فرد",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <body className="antialiased bg-[radial-gradient(circle_at_top,_#1f2937_0,_#020617_52%,_#000000_100%)] text-slate-50">
        {children}
      </body>
    </html>
  );
}
