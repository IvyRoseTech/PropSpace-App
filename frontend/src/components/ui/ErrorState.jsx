export default function ErrorState({ title = 'Something went wrong', message, onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded border border-clay/40 bg-clay/5 py-16 text-center">
      <div className="h-10 w-10 rounded-full border border-clay flex items-center justify-center text-clay font-display text-lg">
        !
      </div>
      <h3 className="font-display text-lg text-ink">{title}</h3>
      {message && <p className="max-w-sm text-sm text-muted">{message}</p>}
      {onRetry && (
        <button
          onClick={onRetry}
          className="rounded-sm border border-clay px-4 py-2 text-sm font-medium uppercase tracking-wide text-clay transition-colors hover:bg-clay hover:text-paper"
        >
          Try again
        </button>
      )}
    </div>
  );
}
