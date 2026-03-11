import React from "react";
const iconClass = "h-5 w-5";

const navIcons = {
  Dashboard: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={iconClass}
    >
      <path d="M3 13h8V3H3v10Zm0 8h8v-6H3v6Zm10 0h8V11h-8v10Zm0-18v6h8V3h-8Z" />
    </svg>
  ),
  "Submit Grievance": (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={iconClass}
    >
      <path d="M12 5v14m-7-7h14" />
    </svg>
  ),
  "My Complaints": (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={iconClass}
    >
      <path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01" />
    </svg>
  ),
  "Track Status": (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={iconClass}
    >
      <path d="M12 8v4l3 3" />
      <circle cx="12" cy="12" r="9" />
    </svg>
  ),
  "All Grievances": (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={iconClass}
    >
      <path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" />
    </svg>
  ),
  "AI Assistant": (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={iconClass}
    >
      <path d="M12 3v2m0 14v2m9-9h-2M5 12H3m14.36 6.36-1.41-1.41M8.05 8.05 6.64 6.64m10.72 0-1.41 1.41M8.05 15.95l-1.41 1.41" />
      <circle cx="12" cy="12" r="4" />
    </svg>
  ),
  Notifications: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={iconClass}
    >
      <path d="M15 17H5l1.4-1.4c.4-.4.6-.9.6-1.4V10a5 5 0 1 1 10 0v4.2c0 .5.2 1 .6 1.4L19 17h-4Z" />
      <path d="M9.5 18a2.5 2.5 0 0 0 5 0" />
    </svg>
  ),
  Profile: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={iconClass}
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20a8 8 0 0 1 16 0" />
    </svg>
  ),
  Logout: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={iconClass}
    >
      <path d="M9 4H5v16h4" />
      <path d="m16 12-3-3m3 3-3 3m3-3H9m11-8v16" />
    </svg>
  ),
};

function Sidebar({ items, isOpen, onClose, currentPage, onNavigate }) {
  return (
    <>
      {isOpen ? (
        <button
          aria-label="Close sidebar"
          className="fixed inset-0 z-30 bg-slate-900/30 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      ) : null}

      <aside
        className={`fixed inset-y-0 left-0 z-40 w-72 transform border-r border-white/60 bg-white/90 px-5 pb-6 pt-5 shadow-2xl backdrop-blur transition duration-200 lg:static lg:z-auto lg:w-72 lg:translate-x-0 lg:shadow-none ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-8 flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-teal-600 text-white">
            <svg
              viewBox="0 0 24 24"
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="M3 8.5 12 4l9 4.5L12 13 3 8.5Z" />
              <path d="M7 10.5V14c0 1.8 2.2 3.3 5 3.3s5-1.5 5-3.3v-3.5" />
            </svg>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
              Portal
            </p>
            <p className="font-heading text-lg text-slate-900">
              Student Grievance
            </p>
          </div>
        </div>

        <nav>
          <ul className="space-y-1.5">
            {items.map((item) => {
              const isActive = currentPage === item.id;
              const isDanger = item.tone === "danger";

              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate(item.id);
                      onClose();
                    }}
                    className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                      isActive
                        ? "bg-teal-50 text-teal-700 ring-1 ring-teal-100"
                        : isDanger
                          ? "text-rose-700 hover:bg-rose-50"
                          : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    }`}
                  >
                    <span className="shrink-0">{navIcons[item.label]}</span>
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>
    </>
  );
}

export default Sidebar;
