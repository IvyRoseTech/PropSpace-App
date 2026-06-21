export default function EmptyState({ title = 'Nothing here yet', message, action }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded border border-dashed border-line py-16 text-center">
      <div className="h-10 w-10 rounded-full border border-line flex items-center justify-center text-muted font-display text-lg">
        ―
      </div>
      <h3 className="font-display text-lg text-ink">{title}</h3>
      {message && <p className="max-w-sm text-sm text-muted">{message}</p>}
      {action}
    </div>
  );
}
