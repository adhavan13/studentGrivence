/**
 * Reusable checkbox/toggle component for boolean inputs.
 */
function Checkbox({
  label,
  name,
  checked,
  onChange,
  description,
  disabled = false,
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="relative flex items-center">
        <input
          type="checkbox"
          id={name}
          name={name}
          checked={checked}
          onChange={onChange}
          disabled={disabled}
          className="peer h-5 w-5 cursor-pointer appearance-none rounded-md border-2 border-slate-300 bg-white transition checked:border-teal-600 checked:bg-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100 disabled:cursor-not-allowed disabled:bg-slate-100"
        />
        <svg
          viewBox="0 0 24 24"
          className="pointer-events-none absolute left-0.5 top-0.5 h-4 w-4 text-white opacity-0 transition peer-checked:opacity-100"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
        >
          <path d="m5 12 4 4L19 6" />
        </svg>
      </div>
      <div className="flex-1">
        <label
          htmlFor={name}
          className="block cursor-pointer text-sm font-semibold text-slate-700"
        >
          {label}
        </label>
        {description && (
          <p className="mt-0.5 text-xs text-slate-500">{description}</p>
        )}
      </div>
    </div>
  );
}

export default Checkbox;
