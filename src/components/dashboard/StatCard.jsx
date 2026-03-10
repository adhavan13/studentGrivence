const colorMap = {
  teal: {
    ring: "ring-teal-200",
    accent: "bg-teal-600",
    text: "text-teal-700",
  },
  amber: {
    ring: "ring-amber-200",
    accent: "bg-amber-500",
    text: "text-amber-700",
  },
  emerald: {
    ring: "ring-emerald-200",
    accent: "bg-emerald-600",
    text: "text-emerald-700",
  },
};

function StatCard({ title, value, trend, color = "teal", icon }) {
  const token = colorMap[color] ?? colorMap.teal;

  return (
    <article
      className={`relative overflow-hidden rounded-2xl bg-white p-5 shadow-sm ring-1 ${token.ring}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-slate-500">{title}</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">{value}</p>
        </div>
        <div className={`rounded-xl p-2.5 text-white ${token.accent}`}>
          {icon}
        </div>
      </div>

      <p className={`mt-3 text-sm font-medium ${token.text}`}>{trend}</p>
      <span
        className={`absolute right-0 top-0 h-1.5 w-20 rounded-bl-full ${token.accent}`}
        aria-hidden="true"
      />
    </article>
  );
}

export default StatCard;
