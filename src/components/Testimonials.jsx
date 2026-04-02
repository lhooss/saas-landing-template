import AnimateOnScroll from "./AnimateOnScroll";

export default function Testimonials({ title, subtitle, testimonials }) {
  return (
    <section className="py-24" id="testimonials">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="inline-block px-3.5 py-1.5 bg-primary-light text-primary rounded-full text-[13px] font-semibold mb-4">Testimonials</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4 text-gray-900">{title}</h2>
          <p className="text-lg text-gray-500">{subtitle}</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <AnimateOnScroll key={i} delay={i * 100}>
              <div className="p-8 bg-white border border-gray-200 rounded-xl hover:shadow-lg hover:-translate-y-1 transition-all duration-300 h-full flex flex-col">
                <div className="text-yellow-400 text-lg tracking-widest mb-4">★★★★★</div>
                <p className="text-[15px] leading-relaxed text-gray-900 mb-6 flex-1">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 bg-primary-light text-primary rounded-full flex items-center justify-center font-bold text-sm">{t.initials}</div>
                  <div>
                    <div className="font-semibold text-[15px] text-gray-900">{t.name}</div>
                    <div className="text-[13px] text-gray-500">{t.role}</div>
                  </div>
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
