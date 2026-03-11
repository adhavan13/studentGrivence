import { AlertTriangle, CheckCircle2, ClipboardList } from "lucide-react";
import AdminGrievancesTable from "../components/admin/AdminGrievancesTable";

function AdminDashboard({ grievances, onReviewGrievance }) {
  const pendingCount = grievances.filter(
    (item) => item.status === "Pending",
  ).length;
  const underReviewCount = grievances.filter(
    (item) => item.status === "Under Review",
  ).length;
  const resolvedCount = grievances.filter(
    (item) => item.status === "Resolved",
  ).length;

  return (
    <div className="space-y-5">
      <header>
        <h1 className="font-heading text-2xl font-bold text-slate-900">
          Admin Dashboard
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Manage student grievances, review updates, and resolve pending issues.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <article className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
          <div className="flex items-center gap-2 text-slate-600">
            <ClipboardList className="h-4 w-4 text-teal-600" />
            <p className="text-sm">Total Grievances</p>
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-900">
            {grievances.length}
          </p>
        </article>

        <article className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-amber-200">
          <div className="flex items-center gap-2 text-amber-700">
            <AlertTriangle className="h-4 w-4" />
            <p className="text-sm">Pending</p>
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-900">
            {pendingCount}
          </p>
        </article>

        <article className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-blue-200">
          <div className="flex items-center gap-2 text-blue-700">
            <AlertTriangle className="h-4 w-4" />
            <p className="text-sm">Under Review</p>
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-900">
            {underReviewCount}
          </p>
        </article>

        <article className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-emerald-200">
          <div className="flex items-center gap-2 text-emerald-700">
            <CheckCircle2 className="h-4 w-4" />
            <p className="text-sm">Resolved</p>
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-900">
            {resolvedCount}
          </p>
        </article>
      </div>

      {/* Admin sees recent grievances with direct review action. */}
      <AdminGrievancesTable
        grievances={grievances.slice(0, 5)}
        onReview={onReviewGrievance}
      />
    </div>
  );
}

export default AdminDashboard;
