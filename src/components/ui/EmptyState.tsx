import type { ReactNode } from 'react';

interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  action?: ReactNode;
}

export function EmptyState({ title, description, icon, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-6 rounded-2xl border border-dashed border-olive/30 bg-cream-50">
      {icon && (
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-olive/10 text-olive">
          {icon}
        </div>
      )}
      <h3 className="font-serif text-xl text-ink">{title}</h3>
      {description && (
        <p className="mt-2 max-w-md text-sm text-ink/70">{description}</p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
