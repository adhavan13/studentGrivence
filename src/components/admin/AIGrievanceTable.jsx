import { Bot, Eye } from "lucide-react";

function statusClasses(status) {
  if (status === "Auto Resolved") {
    return "bg-emerald-50 text-emerald-700 ring-emerald-200";
  }
  return "bg-indigo-50 text-indigo-700 ring-indigo-200";
}

function AIGrievanceTable({ grievances, onViewDetails }) {
  return (
    <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
      <header className="mb-4 flex items-center gap-2">
        <Bot className="h-5 w-5 text-teal-600" />
        <h2 className="text-lg font-semibold text-slate-900">
          AI Processed Grievances
        </h2>
      </header>

      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
              <th className="px-2 py-3">Complaint ID</th>
              <th className="px-2 py-3">Title</th>
              <th className="px-2 py-3">Category</th>
              <th className="px-2 py-3">AI Assigned Department</th>
              <th className="px-2 py-3">Suggested Resolution</th>
              <th className="px-2 py-3">Status</th>
              <th className="px-2 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {grievances.map((grievance) => (
              <tr key={grievance.id} className="border-b border-slate-100">
                <td className="px-2 py-3 font-semibold text-slate-700">
                  {grievance.id}
                </td>
                <td className="px-2 py-3 text-slate-700">{grievance.title}</td>
                <td className="px-2 py-3 text-slate-600">
                  {grievance.category}
                </td>
                <td className="px-2 py-3 text-slate-700">
                  {grievance.aiAssignedDepartment}
                </td>
                <td
                  className="max-w-xs truncate px-2 py-3 text-slate-600"
                  title={grievance.aiSuggestedResolution}
                >
                  {grievance.aiSuggestedResolution}
                </td>
                <td className="px-2 py-3">
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${statusClasses(grievance.aiStatus)}`}
                  >
                    {grievance.aiStatus}
                  </span>
                </td>
                <td className="px-2 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => onViewDetails(grievance.id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-teal-700 transition hover:bg-teal-50"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    View Details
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

export default AIGrievanceTable;
