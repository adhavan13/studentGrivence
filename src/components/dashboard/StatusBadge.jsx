const stylesByStatus = {
  Pending: "bg-rose-50 text-rose-700 ring-rose-200",
  "In Review": "bg-amber-50 text-amber-700 ring-amber-200",
  Resolved: "bg-emerald-50 text-emerald-700 ring-emerald-200",
};

function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${stylesByStatus[status] ?? "bg-slate-100 text-slate-700 ring-slate-200"}`}
    >
      {status}
    </span>
  );
}

export default StatusBadge;
