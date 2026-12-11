import type { ReactNode } from 'react';

type Tone = 'neutral' | 'olive' | 'terracotta' | 'ink';

const tones: Record<Tone, string> = {
  neutral: 'bg-olive/10 text-olive-700 border-olive/20',
  olive: 'bg-olive/15 text-olive-700 border-olive/30',
  terracotta: 'bg-terracotta/10 text-terracotta-700 border-terracotta/30',
  ink: 'bg-ink/10 text-ink border-ink/20',
};

export function Badge({
  children,
  tone = 'neutral',
  className = '',
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
