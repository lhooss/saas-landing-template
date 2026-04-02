export default function Logos({ title, logos }) {
  return (
    <section className="py-16 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-sm text-gray-500 uppercase tracking-wider font-semibold mb-8">{title}</p>
        <div className="flex justify-center items-center gap-12 sm:gap-16 flex-wrap">
          {logos.map((name) => (
            <span key={name} className="text-xl font-bold text-gray-300 tracking-tight">{name}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
