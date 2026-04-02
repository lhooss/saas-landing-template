import { Check } from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";

export default function Pricing({ title, subtitle, plans, onOpenModal }) {
  return (
    <section className="py-24 bg-gray-50" id="pricing">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="inline-block px-3.5 py-1.5 bg-primary-light text-primary rounded-full text-[13px] font-semibold mb-4">Pricing</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4 text-gray-900">{title}</h2>
          <p className="text-lg text-gray-500">{subtitle}</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 items-start">
          {plans.map((plan, i) => (
            <AnimateOnScroll key={i} delay={i * 100}>
              <div className={`bg-white rounded-xl p-8 sm:p-10 relative transition-all duration-300 hover:-translate-y-1 ${plan.popular ? "border-2 border-primary shadow-xl md:scale-105" : "border border-gray-200 hover:shadow-lg"}`}>
                {plan.popular && <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-5 py-1.5 bg-primary text-white text-[13px] font-semibold rounded-full whitespace-nowrap">Most Popular</div>}
                <div className="text-xl font-bold mb-1 text-gray-900">{plan.name}</div>
                <div className="text-sm text-gray-500 mb-6">{plan.desc}</div>
                <div className="text-5xl font-extrabold tracking-tight mb-8 text-gray-900">{plan.price}<span className="text-lg font-medium text-gray-500">/mo</span></div>
                <ul className="flex flex-col gap-3.5 mb-8">
                  {plan.features.map((feat, j) => (
                    <li key={j} className="flex items-center gap-2.5 text-[15px] text-gray-500">
                      <Check size={16} className="text-primary flex-shrink-0" strokeWidth={3} />{feat}
                    </li>
                  ))}
                </ul>
                <button onClick={() => onOpenModal(plan.isContact ? "contact" : "signup")} className={`w-full py-3.5 rounded-lg text-[15px] font-semibold transition-all hover:-translate-y-0.5 ${plan.popular ? "bg-primary text-white hover:bg-primary-dark hover:shadow-lg" : "border-2 border-gray-200 text-gray-900 hover:border-primary hover:text-primary"}`}>{plan.cta}</button>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
