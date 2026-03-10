/**
 * Reusable text input component with label, icon, and validation support.
 */
function Input({
  label,
  name,
  value,
  onChange,
  type = "text",
  placeholder,
  required = false,
  error,
  icon,
  disabled = false,
}) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label
          htmlFor={name}
          className="block text-sm font-semibold text-slate-700"
        >
          {label}
          {required && <span className="ml-1 text-rose-500">*</span>}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
            {icon}
          </div>
        )}
        <input
          type={type}
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          className={`w-full rounded-xl border px-4 py-3 text-sm transition focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400 ${
            icon ? "pl-10" : ""
          } ${
            error
              ? "border-rose-300 bg-rose-50 text-rose-900 placeholder-rose-400 focus:border-rose-400 focus:ring-rose-100"
              : "border-slate-200 bg-white text-slate-900 placeholder-slate-400 focus:border-teal-400 focus:ring-teal-100"
          }`}
        />
      </div>
      {error && <p className="text-xs font-medium text-rose-600">{error}</p>}
    </div>
  );
}

export default Input;
