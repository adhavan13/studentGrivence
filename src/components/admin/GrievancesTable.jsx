import { Eye, ShieldCheck, UserRoundPlus } from "lucide-react";
import {
  adminPriorityColors,
  adminStatusColors,
} from "../../data/adminGrievancesData";

function formatDate(dateString) {
  return new Intl.DateTimeFormat("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(dateString));
}

function GrievancesTable({ grievances, onView, onAssign, onResolve }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-left text-sm">
        <thead className="sticky top-0 z-10 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
          <tr>
            <th className="px-3 py-3">Complaint ID</th>
            <th className="px-3 py-3">Title</th>
            <th className="px-3 py-3">Category</th>
            <th className="px-3 py-3">Student Name</th>
            <th className="px-3 py-3">Priority</th>
            <th className="px-3 py-3">Status</th>
            <th className="px-3 py-3">Date Submitted</th>
            <th className="px-3 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {grievances.length === 0 ? (
            <tr>
              <td
                colSpan={8}
                className="px-3 py-8 text-center text-sm text-slate-500"
              >
                No grievances match the selected filters.
              </td>
            </tr>
          ) : null}
          {grievances.map((grievance) => {
            const urgent = grievance.priority === "High";
            return (
              <tr
                key={grievance.id}
                className={`border-b border-slate-100 transition hover:bg-slate-50 ${urgent ? "bg-rose-50/30" : ""}`}
              >
                <td className="px-3 py-3 font-semibold text-slate-700">
                  {grievance.id}
                </td>
                <td className="px-3 py-3 text-slate-700">{grievance.title}</td>
                <td className="px-3 py-3 text-slate-600">
                  {grievance.category}
                </td>
                <td className="px-3 py-3 text-slate-600">
                  {grievance.studentName}
                </td>
                <td className="px-3 py-3">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${adminPriorityColors[grievance.priority] ?? "bg-slate-100 text-slate-700 ring-slate-200"}`}
                  >
                    {grievance.priority}
                  </span>
                </td>
                <td className="px-3 py-3">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${adminStatusColors[grievance.status] ?? "bg-slate-100 text-slate-700 ring-slate-200"}`}
                  >
                    {grievance.status}
                  </span>
                </td>
                <td className="px-3 py-3 text-slate-600">
                  {formatDate(grievance.submittedAt)}
                </td>
                <td className="px-3 py-3 text-right">
                  <div className="flex flex-wrap justify-end gap-1.5">
                    <button
                      type="button"
                      onClick={() => onView(grievance.id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      View Details
                    </button>
                    <button
                      type="button"
                      onClick={() => onAssign(grievance.id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1.5 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100"
                    >
                      <UserRoundPlus className="h-3.5 w-3.5" />
                      Assign
                    </button>
                    <button
                      type="button"
                      onClick={() => onResolve(grievance.id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100"
                    >
                      <ShieldCheck className="h-3.5 w-3.5" />
                      Resolve
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default GrievancesTable;
