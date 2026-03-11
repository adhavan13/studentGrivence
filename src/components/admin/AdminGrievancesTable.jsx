import { ClipboardList, Eye, ShieldAlert } from "lucide-react";
import { adminStatusColors } from "../../data/adminGrievancesData";

function formatDate(dateString) {
  return new Intl.DateTimeFormat("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(dateString));
}

function AdminGrievancesTable({ grievances, onReview }) {
  return (
    <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
      <header className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ClipboardList className="h-5 w-5 text-teal-600" />
          <h2 className="text-lg font-semibold text-slate-900">
            Recent Grievances
          </h2>
        </div>
      </header>

      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
              <th className="px-2 py-3">Complaint ID</th>
              <th className="px-2 py-3">Title</th>
              <th className="px-2 py-3">Category</th>
              <th className="px-2 py-3">Student Name</th>
              <th className="px-2 py-3">Date Submitted</th>
              <th className="px-2 py-3">Current Status</th>
              <th className="px-2 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {grievances.map((grievance) => {
              const needsAttention =
                grievance.status === "Pending" ||
                grievance.status === "Under Review";

              return (
                <tr
                  key={grievance.id}
                  className={`border-b border-slate-100 ${needsAttention ? "bg-amber-50/40" : ""}`}
                >
                  <td className="px-2 py-3 font-semibold text-slate-700">
                    {grievance.id}
                  </td>
                  <td className="px-2 py-3 text-slate-700">
                    {grievance.title}
                  </td>
                  <td className="px-2 py-3 text-slate-600">
                    {grievance.category}
                  </td>
                  <td className="px-2 py-3 text-slate-600">
                    {grievance.studentName}
                  </td>
                  <td className="px-2 py-3 text-slate-600">
                    {formatDate(grievance.submittedAt)}
                  </td>
                  <td className="px-2 py-3">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${adminStatusColors[grievance.status] ?? "bg-slate-100 text-slate-700 ring-slate-200"}`}
                    >
                      {needsAttention ? (
                        <ShieldAlert className="h-3.5 w-3.5" />
                      ) : null}
                      {grievance.status}
                    </span>
                  </td>
                  <td className="px-2 py-3 text-right">
                    <button
                      type="button"
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-teal-700 transition hover:bg-teal-50"
                      onClick={() => onReview(grievance.id)}
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Resolve / Review
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default AdminGrievancesTable;
