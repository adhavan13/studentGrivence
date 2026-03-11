import { CheckCircle2, PencilLine, ShieldAlert, Sparkles } from "lucide-react";

function GrievanceAIDetails({
  grievance,
  onAccept,
  onModify,
  onResolveManually,
  onSendToHumanReview,
}) {
  if (!grievance) {
    return (
      <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <p className="text-sm text-slate-600">
          Select a grievance to view AI recommendations.
        </p>
      </section>
    );
  }

  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
      <header className="mb-4 flex items-center gap-2">
        <Sparkles className="h-5 w-5 text-teal-600" />
        <h2 className="text-lg font-semibold text-slate-900">
          AI Suggested Assignment
        </h2>
      </header>

      <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Complaint
        </p>
        <p className="font-mono text-xs text-slate-600">{grievance.id}</p>
        <h3 className="text-sm font-semibold text-slate-900">
          {grievance.title}
        </h3>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <article className="rounded-xl border border-slate-200 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Suggested Department
          </p>
          <p className="mt-1 text-sm font-semibold text-slate-900">
            {grievance.aiAssignedDepartment}
          </p>
        </article>
        <article className="rounded-xl border border-slate-200 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Suggested Staff Member
          </p>
          <p className="mt-1 text-sm font-semibold text-slate-900">
            {grievance.aiSuggestedStaff}
          </p>
        </article>
      </div>

      <article className="mt-4 rounded-xl border border-slate-200 p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Suggested Resolution Steps
        </p>
        <ol className="mt-2 list-decimal space-y-1 pl-4 text-sm text-slate-700">
          {grievance.aiResolutionSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </article>

      <div className="mt-5 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => onAccept(grievance.id)}
          className="inline-flex items-center gap-1 rounded-xl bg-teal-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-700"
        >
          <CheckCircle2 className="h-4 w-4" />
          Accept AI Recommendation
        </button>
        <button
          type="button"
          onClick={() => onModify(grievance.id)}
          className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
        >
          <PencilLine className="h-4 w-4" />
          Modify Assignment
        </button>
        <button
          type="button"
          onClick={() => onResolveManually(grievance.id)}
          className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-100"
        >
          Resolve Manually
        </button>
        <button
          type="button"
          onClick={() => onSendToHumanReview(grievance.id)}
          className="inline-flex items-center gap-1 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-700 transition hover:bg-amber-100"
        >
          <ShieldAlert className="h-4 w-4" />
          Send to Human Review
        </button>
      </div>
    </section>
  );
}

export default GrievanceAIDetails;
