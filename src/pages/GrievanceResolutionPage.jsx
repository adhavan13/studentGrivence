import { useMemo, useState } from "react";
import {
  CalendarDays,
  CheckCircle2,
  MessageSquareText,
  Save,
} from "lucide-react";
import {
  adminStatusColors,
  adminStatusOptions,
} from "../data/adminGrievancesData";

function formatDate(dateString) {
  return new Intl.DateTimeFormat("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(dateString));
}

function GrievanceResolutionPage({ grievance, onUpdate }) {
  const [status, setStatus] = useState(grievance.status);
  const [adminComment, setAdminComment] = useState(
    grievance.adminComment ?? "",
  );
  const [expectedResolutionDate, setExpectedResolutionDate] = useState(
    grievance.expectedResolutionDate ?? "",
  );
  const [showSuccess, setShowSuccess] = useState(false);

  const statusBadgeClass = useMemo(
    () =>
      adminStatusColors[grievance.status] ??
      "bg-slate-100 text-slate-700 ring-slate-200",
    [grievance.status],
  );

  const handleSubmit = () => {
    if (status === "Resolved") {
      const confirmed = window.confirm(
        "Are you sure you want to mark this grievance as Resolved?",
      );
      if (!confirmed) {
        return;
      }
    }

    onUpdate(grievance.id, {
      status,
      adminComment,
      expectedResolutionDate,
    });

    setShowSuccess(true);
    window.setTimeout(() => setShowSuccess(false), 2500);
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <header>
        <h1 className="font-heading text-2xl font-bold text-slate-900">
          Grievance Resolution
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Review complaint details, assign actions, and update final resolution.
        </p>
      </header>

      {showSuccess ? (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
          <CheckCircle2 className="h-4 w-4" />
          Grievance update saved successfully.
        </div>
      ) : null}

      <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="font-mono text-sm font-semibold text-slate-600">
            {grievance.id}
          </span>
          <span
            className={`rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${statusBadgeClass}`}
          >
            {grievance.status}
          </span>
        </div>
        <h2 className="text-xl font-bold text-slate-900">{grievance.title}</h2>

        <div className="mt-4 grid gap-4 border-t border-slate-200 pt-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Category
            </p>
            <p className="mt-1 text-sm font-medium text-slate-900">
              {grievance.category}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Student Name
            </p>
            <p className="mt-1 text-sm font-medium text-slate-900">
              {grievance.studentName}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Date Submitted
            </p>
            <p className="mt-1 text-sm font-medium text-slate-900">
              {formatDate(grievance.submittedAt)}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Current Status
            </p>
            <p className="mt-1 text-sm font-medium text-slate-900">
              {grievance.status}
            </p>
          </div>
        </div>

        <div className="mt-4 border-t border-slate-200 pt-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Description
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            {grievance.description}
          </p>
        </div>
      </section>

      <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <h3 className="text-lg font-semibold text-slate-900">Admin Controls</h3>

        <div className="mt-4 grid gap-5">
          <div>
            <label
              className="mb-1.5 block text-sm font-semibold text-slate-700"
              htmlFor="status-select"
            >
              Update Status
            </label>
            <select
              id="status-select"
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 focus:border-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-100"
            >
              {adminStatusOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              className="mb-1.5 flex items-center gap-1 text-sm font-semibold text-slate-700"
              htmlFor="admin-comment"
            >
              <MessageSquareText className="h-4 w-4" />
              Admin Comment / Solution
            </label>
            <textarea
              id="admin-comment"
              value={adminComment}
              onChange={(event) => setAdminComment(event.target.value)}
              rows={5}
              placeholder="Write explanation, actions taken, and final solution..."
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 focus:border-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-100"
            />
          </div>

          <div>
            <label
              className="mb-1.5 flex items-center gap-1 text-sm font-semibold text-slate-700"
              htmlFor="resolution-date"
            >
              <CalendarDays className="h-4 w-4" />
              Expected Resolution Date
            </label>
            <input
              id="resolution-date"
              type="date"
              value={expectedResolutionDate}
              onChange={(event) =>
                setExpectedResolutionDate(event.target.value)
              }
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 focus:border-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-100"
            />
          </div>

          <div>
            <button
              type="button"
              onClick={handleSubmit}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700"
            >
              <Save className="h-4 w-4" />
              Update
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default GrievanceResolutionPage;
