const options = [
  { key: "blue", label: "SaaSify", color: "#2563EB" },
  { key: "green", label: "FinFlow", color: "#059669" },
  { key: "purple", label: "Creatify", color: "#7C3AED" },
  { key: "orange", label: "LaunchKit", color: "#EA580C" },
];

export default function ThemeSwitcher({ current, onChange }) {
  return (
    <div className="fixed bottom-6 right-6 z-[1000] bg-white rounded-2xl shadow-2xl border border-gray-200 p-4">
      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Theme</p>
      <div className="flex gap-2">
        {options.map((t) => (
          <button
            key={t.key}
            onClick={() => onChange(t.key)}
            title={t.label}
            className={`w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm transition-all hover:scale-110 ${current === t.key ? "ring-2 ring-offset-2 ring-gray-900 scale-110" : ""}`}
            style={{ backgroundColor: t.color }}
          >
            {t.label[0]}
          </button>
        ))}
      </div>
    </div>
  );
}
