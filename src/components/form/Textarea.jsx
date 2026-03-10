/**
 * Reusable textarea component with label, character counter, and validation support.
 */
function Textarea({
  label,
  name,
  value,
  onChange,
  placeholder,
  required = false,
  error,
  rows = 5,
  maxLength,
  showCounter = false,
  disabled = false,
}) {
  const currentLength = value?.length || 0;
  const isNearLimit = maxLength && currentLength / maxLength > 0.8;

  return (
    <div className="space-y-1.5">
      {label && (
        <div className="flex items-center justify-between">
          <label
            htmlFor={name}
            className="block text-sm font-semibold text-slate-700"
          >
            {label}
            {required && <span className="ml-1 text-rose-500">*</span>}
          </label>
          {showCounter && maxLength && (
            <span
              className={`text-xs font-medium ${
                isNearLimit ? "text-amber-600" : "text-slate-500"
              }`}
            >
              {currentLength} / {maxLength}
            </span>
          )}
        </div>
      )}
      <textarea
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        rows={rows}
        maxLength={maxLength}
        disabled={disabled}
        className={`w-full rounded-xl border px-4 py-3 text-sm transition focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400 ${
          error
            ? "border-rose-300 bg-rose-50 text-rose-900 placeholder-rose-400 focus:border-rose-400 focus:ring-rose-100"
            : "border-slate-200 bg-white text-slate-900 placeholder-slate-400 focus:border-teal-400 focus:ring-teal-100"
        }`}
      />
      {error && <p className="text-xs font-medium text-rose-600">{error}</p>}
    </div>
  );
}

export default Textarea;
