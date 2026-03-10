/**
 * Toggle component to switch between Student and Admin login
 */
function RoleToggle({ activeRole, onRoleChange }) {
  const roles = [
    { id: "student", label: "Student Login" },
    { id: "admin", label: "Admin Login" },
  ];

  return (
    <div className="relative flex rounded-xl bg-slate-100 p-1">
      {roles.map((role) => {
        const isActive = activeRole === role.id;
        return (
          <button
            key={role.id}
            type="button"
            onClick={() => onRoleChange(role.id)}
            className={`relative z-10 flex-1 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors duration-200 ${
              isActive ? "text-teal-700" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            {role.label}
          </button>
        );
      })}
      {/* Sliding background indicator */}
      <div
        className="absolute left-1 top-1 h-[calc(100%-0.5rem)] w-[calc(50%-0.25rem)] rounded-lg bg-white shadow-sm transition-transform duration-200 ease-out"
        style={{
          transform:
            activeRole === "admin"
              ? "translateX(calc(100% + 0.25rem))"
              : "translateX(0)",
        }}
      />
    </div>
  );
}

export default RoleToggle;
