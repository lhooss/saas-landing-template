import { Zap, Lock, BarChart3, Users, Settings, MessageSquare } from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";

const iconMap = { Zap, Lock, BarChart3, Users, Settings, MessageSquare };

export default function Features({ title, subtitle, features }) {
  return (
    <section className="py-24" id="features">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="inline-block px-3.5 py-1.5 bg-primary-light text-primary rounded-full text-[13px] font-semibold mb-4">Features</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4 text-gray-900">{title}</h2>
          <p className="text-lg text-gray-500">{subtitle}</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, i) => {
            const Icon = iconMap[feature.icon];
            return (
              <AnimateOnScroll key={i} delay={i * 100}>
                <div className="p-8 rounded-xl border border-gray-200 hover:border-primary hover:shadow-lg hover:-translate-y-1 transition-all duration-300 h-full">
                  <div className="w-12 h-12 bg-primary-light text-primary rounded-xl flex items-center justify-center mb-5">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-lg font-bold mb-2.5 text-gray-900">{feature.title}</h3>
                  <p className="text-[15px] text-gray-500 leading-relaxed">{feature.desc}</p>
                </div>
              </AnimateOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
