import { useState } from "react";

export default function CtaSection({ title, subtitle, buttonText }) {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setEmail("");
    setTimeout(() => setSent(false), 2500);
  };

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center py-16 sm:py-20 px-6 sm:px-10 bg-gradient-to-br from-primary to-accent rounded-3xl text-white">
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">{title}</h2>
          <p className="text-lg opacity-90 mb-8 max-w-[500px] mx-auto">{subtitle}</p>
          <form onSubmit={handleSubmit} className="max-w-[500px] mx-auto flex flex-col sm:flex-row gap-3">
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email address" required className="flex-1 px-5 py-4 border-2 border-white/30 rounded-lg text-base bg-white/15 text-white placeholder-white/60 outline-none focus:border-white focus:bg-white/20 transition-all" />
            <button type="submit" className={`px-7 py-4 rounded-lg text-base font-bold whitespace-nowrap transition-all hover:-translate-y-0.5 hover:shadow-lg ${sent ? "bg-green-500 text-white" : "bg-white text-primary"}`}>
              {sent ? "Sent!" : buttonText}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
