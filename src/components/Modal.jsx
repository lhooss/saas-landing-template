import { useEffect, useState } from "react";
import { X } from "lucide-react";

const configs = {
  signup: {
    title: "Start your free trial",
    subtitle: "No credit card required. Get started in 30 seconds.",
    fields: [
      { label: "Full Name", type: "text", placeholder: "John Doe" },
      { label: "Email", type: "email", placeholder: "john@company.com" },
      { label: "Password", type: "password", placeholder: "Min. 8 characters", minLength: 8 },
    ],
    submitText: "Create Account",
    showSocial: true,
    footer: { text: "Already have an account?", action: "Log in", target: "login" },
    successTitle: "Welcome aboard!",
    successText: "Your account has been created. Check your email to get started.",
  },
  login: {
    title: "Welcome back",
    subtitle: "Log in to your account to continue.",
    fields: [
      { label: "Email", type: "email", placeholder: "john@company.com" },
      { label: "Password", type: "password", placeholder: "Enter your password" },
    ],
    submitText: "Log In",
    showSocial: true,
    footer: { text: "Don't have an account?", action: "Sign up", target: "signup" },
    successTitle: "Logged in!",
    successText: "Redirecting you to your dashboard...",
  },
  contact: {
    title: "Get in touch",
    subtitle: "Tell us about your project. We'll get back to you within 24 hours.",
    fields: [
      { label: "Full Name", type: "text", placeholder: "John Doe" },
      { label: "Email", type: "email", placeholder: "john@company.com" },
      { label: "Company", type: "text", placeholder: "Your company name", required: false },
      { label: "Message", type: "textarea", placeholder: "Tell us what you're looking for..." },
    ],
    submitText: "Send Message",
    showSocial: false,
    footer: null,
    successTitle: "Message sent!",
    successText: "We'll get back to you within 24 hours. Talk soon!",
  },
};

export default function Modal({ type, onClose, onSwitch }) {
  const [submitted, setSubmitted] = useState(false);
  const c = configs[type];

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const handleEsc = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handleEsc);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", handleEsc); };
  }, [onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => { onClose(); setTimeout(() => setSubmitted(false), 300); }, 2500);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[2000] flex items-start justify-center p-4 sm:p-6 overflow-y-auto" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="bg-white rounded-2xl p-8 sm:p-12 max-w-[480px] w-full relative shadow-2xl animate-modal-in my-auto flex-shrink-0">
        <button onClick={onClose} className="absolute top-4 right-4 w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-200 hover:text-gray-900 transition-colors">
          <X size={20} />
        </button>

        {!submitted ? (
          <>
            <h3 className="text-2xl font-extrabold mb-2 text-gray-900">{c.title}</h3>
            <p className="text-[15px] text-gray-500 mb-7">{c.subtitle}</p>
            <form onSubmit={handleSubmit}>
              {c.fields.map((field) => (
                <div key={field.label} className="mb-4">
                  <label className="block text-sm font-semibold mb-1.5 text-gray-900">{field.label}</label>
                  {field.type === "textarea" ? (
                    <textarea placeholder={field.placeholder} className="w-full px-4 py-3 border-[1.5px] border-gray-200 rounded-lg text-[15px] text-gray-900 outline-none focus:border-primary focus:ring-2 focus:ring-primary-light transition-all resize-y min-h-[100px]" />
                  ) : (
                    <input type={field.type} placeholder={field.placeholder} required={field.required !== false} minLength={field.minLength} className="w-full px-4 py-3 border-[1.5px] border-gray-200 rounded-lg text-[15px] text-gray-900 outline-none focus:border-primary focus:ring-2 focus:ring-primary-light transition-all" />
                  )}
                </div>
              ))}
              <button type="submit" className="w-full py-3.5 bg-primary text-white rounded-lg text-base font-semibold mt-2 hover:bg-primary-dark hover:-translate-y-0.5 hover:shadow-lg transition-all">{c.submitText}</button>
            </form>
            {c.showSocial && (
              <>
                <div className="flex items-center gap-4 my-6 text-gray-500 text-[13px]">
                  <div className="flex-1 h-px bg-gray-200" />or continue with<div className="flex-1 h-px bg-gray-200" />
                </div>
                <div className="flex gap-3">
                  {["Google", "GitHub"].map((name) => (
                    <button key={name} className="flex-1 py-3 border-[1.5px] border-gray-200 rounded-lg text-sm font-semibold text-gray-900 hover:border-primary hover:bg-gray-50 transition-all">{name}</button>
                  ))}
                </div>
              </>
            )}
            {c.footer && (
              <div className="text-center mt-5 text-sm text-gray-500">
                {c.footer.text}{" "}
                <button onClick={() => onSwitch(c.footer.target)} className="text-primary font-semibold hover:underline">{c.footer.action}</button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-5">
            <div className="w-16 h-16 bg-primary-light text-primary rounded-full flex items-center justify-center mx-auto mb-4 text-3xl font-bold">✓</div>
            <h3 className="text-[22px] font-bold mb-2 text-gray-900">{c.successTitle}</h3>
            <p className="text-gray-500 text-[15px]">{c.successText}</p>
          </div>
        )}
      </div>
    </div>
  );
}
