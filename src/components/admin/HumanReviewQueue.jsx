import { AlertTriangle, UserRoundCog } from "lucide-react";

function confidenceTone(confidence) {
  if (confidence >= 80) {
    return {
      bar: "bg-emerald-500",
      badge: "bg-emerald-50 text-emerald-700 ring-emerald-200",
      label: "High Confidence",
    };
  }
  if (confidence >= 55) {
    return {
      bar: "bg-amber-500",
      badge: "bg-amber-50 text-amber-700 ring-amber-200",
      label: "Medium Confidence",
    };
  }
  return {
    bar: "bg-rose-500",
    badge: "bg-rose-50 text-rose-700 ring-rose-200",
    label: "Low Confidence",
  };
}

function HumanReviewQueue({ grievances, onReview, onAssignManually }) {
  return (
    <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
      <header className="mb-4 flex items-center gap-2">
        <AlertTriangle className="h-5 w-5 text-amber-600" />
        <h2 className="text-lg font-semibold text-slate-900">
          Needs Human Review
        </h2>
      </header>

      <div className="space-y-3">
        {grievances.map((grievance) => {
          const tone = confidenceTone(grievance.aiConfidence);

          return (
            <article
              key={grievance.id}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-slate-600">
                      {grievance.id}
                    </span>
                    <span className="rounded-full bg-white px-2 py-0.5 text-xs font-medium text-slate-600 ring-1 ring-slate-200">
                      {grievance.category}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    {grievance.title}
                  </h3>
                  <p className="text-xs text-slate-600">
                    <span className="font-semibold text-slate-700">
                      Reason:
                    </span>{" "}
                    {grievance.aiEscalationReason}
                  </p>
                </div>

                <div className="w-full max-w-sm space-y-2 lg:w-80">
                  <div className="flex items-center justify-between text-xs">
                    <span
                      className={`rounded-full px-2 py-0.5 font-semibold ring-1 ring-inset ${tone.badge}`}
                    >
                      {tone.label}
                    </span>
                    <span className="font-semibold text-slate-700">
                      {grievance.aiConfidence}%
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                    <div
                      className={`h-full rounded-full ${tone.bar}`}
                      style={{ width: `${grievance.aiConfidence}%` }}
                    />
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => onReview(grievance.id)}
                      className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-teal-700 transition hover:bg-teal-50"
                    >
                      Review
                    </button>
                    <button
                      type="button"
                      onClick={() => onAssignManually(grievance.id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
                    >
                      <UserRoundCog className="h-3.5 w-3.5" />
                      Assign Manually
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default HumanReviewQueue;
