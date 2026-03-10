import StatusBadge from "./StatusBadge";

function formatDate(dateString) {
  return new Intl.DateTimeFormat("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(dateString));
}

function RecentComplaintsTable({ complaints, onTrackComplaint }) {
  return (
    <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
      <header className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">
          Recent Complaints
        </h2>
        <button
          type="button"
          className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
        >
          View All
        </button>
      </header>

      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
              <th className="px-2 py-3">Complaint ID</th>
              <th className="px-2 py-3">Title</th>
              <th className="px-2 py-3">Category</th>
              <th className="px-2 py-3">Status</th>
              <th className="px-2 py-3">Date Submitted</th>
              <th className="px-2 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {complaints.map((complaint) => (
              <tr key={complaint.id} className="border-b border-slate-100">
                <td className="px-2 py-3 font-semibold text-slate-700">
                  {complaint.id}
                </td>
                <td className="px-2 py-3 text-slate-700">{complaint.title}</td>
                <td className="px-2 py-3 text-slate-600">
                  {complaint.category}
                </td>
                <td className="px-2 py-3">
                  <StatusBadge status={complaint.status} />
                </td>
                <td className="px-2 py-3 text-slate-600">
                  {formatDate(complaint.submittedAt)}
                </td>
                <td className="px-2 py-3 text-right">
                  <button
                    type="button"
                    className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-teal-700 transition hover:bg-teal-50"
                    onClick={() => onTrackComplaint?.(complaint.id)}
                  >
                    Track
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default RecentComplaintsTable;
