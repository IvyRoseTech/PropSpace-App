export default function SelectField({ label, name, value, onChange, error, options, required = false, ...rest }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={name} className="text-xs font-medium uppercase tracking-wider text-muted">
          {label}
          {required && <span className="text-clay"> *</span>}
        </label>
      )}
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        className={`w-full rounded-sm border bg-paper px-3 py-2 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-clay/40 ${
          error ? 'border-clay' : 'border-line focus:border-clay'
        }`}
        {...rest}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p className="text-xs text-clay">{error}</p>}
    </div>
  );
}
