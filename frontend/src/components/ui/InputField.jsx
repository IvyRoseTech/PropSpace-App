export default function InputField({
  label,
  name,
  type = 'text',
  value,
  onChange,
  error,
  placeholder,
  required = false,
  as = 'input',
  rows = 4,
  ...rest
}) {
  const Component = as === 'textarea' ? 'textarea' : 'input';

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={name} className="text-xs font-medium uppercase tracking-wider text-muted">
          {label}
          {required && <span className="text-clay"> *</span>}
        </label>
      )}
      <Component
        id={name}
        name={name}
        type={as === 'input' ? type : undefined}
        rows={as === 'textarea' ? rows : undefined}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full rounded-sm border bg-paper px-3 py-2 text-sm text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-clay/40 ${
          error ? 'border-clay' : 'border-line focus:border-clay'
        }`}
        {...rest}
      />
      {error && <p className="text-xs text-clay">{error}</p>}
    </div>
  );
}
