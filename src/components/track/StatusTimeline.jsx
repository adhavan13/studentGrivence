/**
 * Status Timeline Component
 * Displays a vertical timeline showing the progress of a grievance through different stages
 */
function StatusTimeline({ stages, currentStageIndex }) {
  /**
   * Get icon for each timeline stage
   */
  const getStageIcon = (stage, index) => {
    const isCompleted = index < currentStageIndex;
    const isCurrent = index === currentStageIndex;

    if (isCompleted) {
      // Check icon for completed stages
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <path d="m5 12 5 5L20 7" />
        </svg>
      );
    }

    // Different icons for different stages
    const icons = {
      Submitted: (
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Z" />
          <path d="M14 2v6h6M12 18v-6M9 15h6" />
        </svg>
      ),
      "Under Review": (
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
      ),
      Assigned: (
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="8.5" cy="7" r="4" />
          <path d="M20 8v6M23 11h-6" />
        </svg>
      ),
      "In Progress": (
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6v6l4 2" />
        </svg>
      ),
      Resolved: (
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      ),
    };

    return icons[stage.name] || icons.Submitted;
  };

  /**
   * Get style classes based on stage status
   */
  const getStageStyles = (index) => {
    const isCompleted = index < currentStageIndex;
    const isCurrent = index === currentStageIndex;
    const isFuture = index > currentStageIndex;

    if (isCompleted) {
      return {
        icon: "bg-emerald-500 text-white ring-emerald-100",
        line: "bg-emerald-200",
        text: "text-slate-900",
        description: "text-slate-600",
      };
    }

    if (isCurrent) {
      return {
        icon: "bg-blue-500 text-white ring-blue-100 animate-pulse",
        line: "bg-slate-200",
        text: "text-slate-900 font-semibold",
        description: "text-blue-600 font-medium",
      };
    }

    return {
      icon: "bg-slate-200 text-slate-400 ring-slate-100",
      line: "bg-slate-200",
      text: "text-slate-400",
      description: "text-slate-400",
    };
  };

  return (
    <div className="relative space-y-8 py-3">
      {stages.map((stage, index) => {
        const styles = getStageStyles(index);
        const isLast = index === stages.length - 1;

        return (
          <div key={stage.name} className="relative flex gap-4">
            {/* Timeline line connector */}
            {!isLast && (
              <div
                className={`absolute left-5 top-12 h-full w-0.5 ${styles.line}`}
                aria-hidden="true"
              />
            )}

            {/* Stage icon */}
            <div
              className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full ring-4 ${styles.icon}`}
            >
              {getStageIcon(stage, index)}
            </div>

            {/* Stage content */}
            <div className="flex-1 pt-1">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className={`text-base font-semibold ${styles.text}`}>
                    {stage.name}
                  </h3>
                  <p className={`mt-0.5 text-sm ${styles.description}`}>
                    {stage.description}
                  </p>
                </div>
                {stage.timestamp && (
                  <span className="shrink-0 text-xs text-slate-500">
                    {stage.timestamp}
                  </span>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default StatusTimeline;
