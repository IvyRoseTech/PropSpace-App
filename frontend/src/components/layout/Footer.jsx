export default function Footer() {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-8 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono uppercase tracking-widest">PropSpace &mdash; Property Registry</p>
        <p>Built with React, Express &amp; MongoDB.</p>
      </div>
    </footer>
  );
}
