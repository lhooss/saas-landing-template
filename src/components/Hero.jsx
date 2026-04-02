import { Play } from "lucide-react";

export default function Hero({ theme, onOpenModal }) {
  const barHeights = [40, 65, 45, 80, 55, 90, 70];

  return (
    <section className="pt-[140px] pb-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div className="lg:text-left text-center">
          <span className="inline-block px-4 py-2 bg-primary-light text-primary rounded-full text-sm font-semibold mb-6">{theme.heroBadge}</span>
          <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold leading-[1.1] tracking-tight mb-5 text-gray-900">
            {theme.heroTitle[0]}<br />{theme.heroTitle[1]}
          </h1>
          <p className="text-lg text-gray-500 leading-relaxed mb-8 max-w-[500px] lg:mx-0 mx-auto">{theme.heroSubtitle}</p>
          <div className="flex gap-4 mb-4 lg:justify-start justify-center flex-wrap">
            <button onClick={() => onOpenModal("signup")} className="px-8 py-4 bg-primary text-white rounded-lg text-base font-semibold hover:bg-primary-dark transition-all hover:-translate-y-0.5 hover:shadow-lg">{theme.heroCta}</button>
            <button onClick={() => onOpenModal("contact")} className="px-8 py-4 border-2 border-gray-200 rounded-lg text-base font-semibold text-gray-900 hover:border-primary hover:text-primary transition-all hover:-translate-y-0.5 flex items-center gap-2">
              <Play size={20} />{theme.heroSecondaryCta}
            </button>
          </div>
          <p className="text-sm text-gray-500">{theme.heroNote}</p>
        </div>
        <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
          <div className="flex gap-2 px-4 py-3 bg-gray-50 border-b border-gray-200">
            <span className="w-3 h-3 rounded-full bg-red-500" />
            <span className="w-3 h-3 rounded-full bg-yellow-500" />
            <span className="w-3 h-3 rounded-full bg-green-500" />
          </div>
          <div className="flex min-h-[280px]">
            <div className="w-[60px] bg-gray-50 border-r border-gray-200 p-3 flex flex-col gap-3">
              {[true, false, false, false, false].map((active, i) => (
                <div key={i} className={`w-full h-9 rounded-md ${active ? "bg-primary" : "bg-gray-200"}`} />
              ))}
            </div>
            <div className="flex-1 p-5">
              <div className="flex items-end gap-3 h-[150px] p-4 bg-gray-50 rounded-xl mb-4">
                {barHeights.map((h, i) => (
                  <div key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-accent to-primary" style={{ height: `${h}%` }} />
                ))}
              </div>
              <div className="grid grid-cols-3 gap-3">
                {theme.stats.map((stat, i) => (
                  <div key={i} className="bg-gray-50 rounded-xl p-3 text-center">
                    <div className="text-xl font-extrabold text-primary">{stat.number}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
