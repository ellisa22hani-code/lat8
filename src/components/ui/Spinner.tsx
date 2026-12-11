export function Spinner({ className = '' }: { className?: string }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      className={`inline-block h-5 w-5 rounded-full border-2 border-olive/25 border-t-terracotta animate-spin ${className}`}
    />
  );
}

export function LoadingRow({ label = 'Loading…' }: { label?: string }) {
  return (
    <div className="flex items-center gap-3 text-ink/70 text-sm" role="status">
      <Spinner />
      <span>{label}</span>
    </div>
  );
}
