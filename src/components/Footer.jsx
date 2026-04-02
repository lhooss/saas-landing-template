const columns = [
  { title: "Product", links: ["Features", "Pricing", "Integrations", "Changelog"] },
  { title: "Company", links: ["About", "Blog", "Careers", "Press"] },
  { title: "Resources", links: ["Documentation", "Help Center", "API Reference", "Status"] },
  { title: "Legal", links: ["Privacy", "Terms", "Security", "Cookies"] },
];

export default function Footer({ brand, logo, socialLinks }) {
  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10" id="contact">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr] gap-10 mb-16">
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#" className="flex items-center gap-2.5 font-extrabold text-xl text-white mb-4">
              <div className="w-9 h-9 bg-primary text-white rounded-[10px] flex items-center justify-center font-extrabold text-lg">{logo}</div>
              {brand}
            </a>
            <p className="text-sm text-gray-400 leading-relaxed max-w-[280px] mb-6">Build faster, scale smarter. The all-in-one platform for modern teams.</p>
            <div className="flex gap-4">
              {socialLinks.map((s) => (
                <a key={s.label} href="#" aria-label={s.label} className="w-10 h-10 bg-white/10 rounded-[10px] flex items-center justify-center text-white font-bold text-sm hover:bg-primary transition-colors">{s.text}</a>
              ))}
            </div>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold uppercase tracking-wider mb-5">{col.title}</h4>
              <ul className="flex flex-col">
                {col.links.map((link) => (
                  <li key={link}><a href="#" className="text-sm text-gray-400 py-1.5 block hover:text-white transition-colors">{link}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="pt-8 border-t border-white/10 text-center">
          <p className="text-sm text-gray-500">&copy; {new Date().getFullYear()} {brand}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
