/**
 * Admin Comments Component
 * Displays comments from administrators regarding the grievance
 */
function AdminComments({ comments }) {
  if (!comments || comments.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
        <svg
          viewBox="0 0 24 24"
          className="mx-auto h-8 w-8 text-slate-400"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10Z" />
        </svg>
        <p className="mt-3 text-sm text-slate-500">No admin comments yet</p>
      </div>
    );
  }

  /**
   * Format timestamp to readable date
   */
  const formatTimestamp = (timestamp) => {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(timestamp));
  };

  return (
    <div className="space-y-4">
      {comments.map((comment, index) => (
        <div
          key={index}
          className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md"
        >
          {/* Comment header */}
          <div className="mb-3 flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              {/* Admin avatar */}
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700">
                {comment.adminName
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  {comment.adminName}
                </p>
                <p className="text-xs text-slate-500">Administrator</p>
              </div>
            </div>
            <span className="shrink-0 text-xs text-slate-500">
              {formatTimestamp(comment.timestamp)}
            </span>
          </div>

          {/* Comment text */}
          <p className="text-sm leading-relaxed text-slate-700">
            {comment.text}
          </p>

          {/* Comment footer (if there's an attachment or action) */}
          {comment.action && (
            <div className="mt-3 flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-xs">
              <svg
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5 text-blue-600"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 16v-4M12 8h.01" />
              </svg>
              <span className="font-medium text-blue-700">
                {comment.action}
              </span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default AdminComments;
