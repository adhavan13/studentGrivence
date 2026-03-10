import { useState } from "react";
import StatusTimeline from "../components/track/StatusTimeline";
import AdminComments from "../components/track/AdminComments";
import { statusColors, priorityColors } from "../data/mockGrievanceData";

/**
 * Track Status Page Component
 * Allows students to track the progress of their submitted grievance
 */
function TrackStatusPage({
  grievances = [],
  selectedGrievanceId,
  onSelectGrievance,
}) {
  const [fallbackSelection, setFallbackSelection] = useState(
    grievances[0]?.id ?? "",
  );
  const activeGrievanceId = selectedGrievanceId || fallbackSelection;
  const grievance =
    grievances.find((item) => item.id === activeGrievanceId) ?? grievances[0];

  if (!grievance) {
    return (
      <div className="rounded-2xl bg-white p-8 text-center shadow-sm ring-1 ring-slate-200">
        <p className="text-slate-600">No grievances found for tracking.</p>
      </div>
    );
  }

  /**
   * Format date for display
   */
  const formatDate = (dateString) => {
    return new Intl.DateTimeFormat("en-US", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(new Date(dateString));
  };

  /**
   * Calculate days until expected resolution
   */
  const getDaysUntilResolution = () => {
    const today = new Date();
    const resolutionDate = new Date(grievance.expectedResolution);
    const diffTime = resolutionDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const statusStyle =
    statusColors[grievance.currentStatus] || statusColors["Pending"];
  const priorityStyle =
    priorityColors[grievance.priority] || priorityColors["medium"];
  const daysRemaining = getDaysUntilResolution();

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Page Header */}
      <header>
        <h1 className="font-heading text-2xl font-bold text-slate-900">
          Track Grievance Status
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Monitor the progress of your submitted complaint in real-time
        </p>
      </header>

      <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 sm:p-5">
        <label
          className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500"
          htmlFor="grievance-select"
        >
          Select Complaint
        </label>
        <select
          id="grievance-select"
          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 focus:border-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-100"
          value={grievance.id}
          onChange={(event) => {
            onSelectGrievance?.(event.target.value);
            setFallbackSelection(event.target.value);
          }}
        >
          {grievances.map((item) => (
            <option key={item.id} value={item.id}>
              {item.id} - {item.title}
            </option>
          ))}
        </select>
      </section>

      {/* Complaint Information Card */}
      <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <div className="mb-4 flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="font-mono text-sm font-semibold text-slate-600">
                {grievance.id}
              </span>
              <span
                className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${statusStyle.bg} ${statusStyle.text} ${statusStyle.ring}`}
              >
                {grievance.currentStatus}
              </span>
              <span
                className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold uppercase ring-1 ring-inset ${priorityStyle.bg} ${priorityStyle.text} ${priorityStyle.ring}`}
              >
                {grievance.priority} Priority
              </span>
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              {grievance.title}
            </h2>
          </div>
        </div>

        {/* Complaint Details Grid */}
        <div className="grid gap-4 border-t border-slate-200 pt-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Category
            </p>
            <p className="mt-1 flex items-center gap-2 text-sm font-medium text-slate-900">
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 text-slate-400"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z" />
              </svg>
              {grievance.category}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Date Submitted
            </p>
            <p className="mt-1 flex items-center gap-2 text-sm font-medium text-slate-900">
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 text-slate-400"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              {formatDate(grievance.submittedAt)}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Assigned To
            </p>
            <p className="mt-1 flex items-center gap-2 text-sm font-medium text-slate-900">
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 text-slate-400"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="8.5" cy="7" r="4" />
                <path d="M20 8v6M23 11h-6" />
              </svg>
              {grievance.assignedTo}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Expected Resolution
            </p>
            <p className="mt-1 flex items-center gap-2 text-sm font-medium text-slate-900">
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 text-slate-400"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
              </svg>
              {formatDate(grievance.expectedResolution)}
            </p>
          </div>
        </div>

        {/* Description */}
        <div className="mt-4 border-t border-slate-200 pt-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Description
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            {grievance.description}
          </p>
        </div>
      </section>

      {/* Two Column Layout for Timeline and Resolution Info */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Status Timeline - Takes 2 columns */}
        <section className="lg:col-span-2">
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <div className="mb-6 flex items-center gap-2">
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 text-teal-600"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z" />
                <path d="M12 6v6l4 2" />
              </svg>
              <h2 className="text-lg font-semibold text-slate-900">
                Progress Timeline
              </h2>
            </div>
            <StatusTimeline
              stages={grievance.timeline}
              currentStageIndex={grievance.currentStageIndex}
            />
          </div>
        </section>

        {/* Expected Resolution Card - Takes 1 column */}
        <section className="lg:col-span-1">
          <div className="space-y-6">
            {/* Progress Card */}
            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
              <div className="mb-4 flex items-center gap-2">
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5 text-teal-600"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                </svg>
                <h3 className="text-lg font-semibold text-slate-900">
                  Overall Progress
                </h3>
              </div>

              {/* Progress Circle or Bar */}
              <div className="mb-4">
                <div className="mb-2 flex items-end justify-between">
                  <span className="text-3xl font-bold text-slate-900">
                    {grievance.progressPercentage}%
                  </span>
                  <span className="text-xs text-slate-500">Completed</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-linear-to-r from-teal-500 to-teal-600 transition-all duration-500"
                    style={{ width: `${grievance.progressPercentage}%` }}
                  />
                </div>
              </div>

              <div className="space-y-3 border-t border-slate-200 pt-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Current Stage:</span>
                  <span className="font-semibold text-slate-900">
                    {grievance.timeline[grievance.currentStageIndex]?.name}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Days Remaining:</span>
                  <span
                    className={`font-semibold ${
                      daysRemaining < 3 ? "text-rose-600" : "text-slate-900"
                    }`}
                  >
                    {daysRemaining > 0 ? `${daysRemaining} days` : "Overdue"}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Actions Card */}
            <div className="rounded-2xl bg-linear-to-br from-teal-50 to-blue-50 p-6 ring-1 ring-teal-100">
              <h3 className="mb-3 text-sm font-semibold text-slate-900">
                Need Help?
              </h3>
              <p className="mb-4 text-xs text-slate-600">
                If you have questions about your grievance status, contact us.
              </p>
              <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-teal-700 shadow-sm transition hover:bg-teal-50">
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10Z" />
                </svg>
                Contact Support
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Admin Comments Section */}
      <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <div className="mb-5 flex items-center gap-2">
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5 text-teal-600"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10Z" />
            <path d="M8 10h8M8 14h4" />
          </svg>
          <h2 className="text-lg font-semibold text-slate-900">
            Admin Updates
          </h2>
          <span className="ml-auto rounded-full bg-teal-100 px-2.5 py-0.5 text-xs font-semibold text-teal-700">
            {grievance.comments.length} Comments
          </span>
        </div>
        <AdminComments comments={grievance.comments} />
      </section>
    </div>
  );
}

export default TrackStatusPage;
