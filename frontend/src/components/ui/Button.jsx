const VARIANT_CLASSES = {
  primary: 'bg-ink text-paper hover:bg-clay border border-ink hover:border-clay',
  secondary: 'bg-transparent text-ink border border-ink hover:bg-ink hover:text-paper',
  danger: 'bg-transparent text-clay border border-clay hover:bg-clay hover:text-paper',
  ghost: 'bg-transparent text-ink border border-transparent hover:border-line',
};

export default function Button({
  children,
  variant = 'primary',
  type = 'button',
  className = '',
  disabled = false,
  loading = false,
  ...rest
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium uppercase tracking-wide rounded-sm transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${className}`}
      {...rest}
    >
      {loading && (
        <span className="h-3 w-3 animate-spin rounded-full border-2 border-current border-t-transparent" />
      )}
      {children}
    </button>
  );
}
