'use client';

import Link from 'next/link';
import { Badge } from './ui/Badge';
import { Spinner } from './ui/Spinner';
import { EmptyState } from './ui/EmptyState';
import { useMicroblog } from '@/hooks/useMicroblog';
import { Button } from './ui/Button';

const TAG_TONE: Record<string, 'neutral' | 'olive' | 'terracotta' | 'ink'> = {
  Studio: 'olive',
  'New Work': 'terracotta',
  Restock: 'neutral',
  Events: 'ink',
  Process: 'neutral',
};

function formatDate(ts: number): string {
  const d = new Date(ts);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function Microblog() {
  const { posts, loading, error } = useMicroblog();
  const latest = posts.slice(0, 4);

  return (
    <section id="journal" className="bg-cream-50 border-y border-olive/10">
      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-xs uppercase tracking-widest text-terracotta font-medium">
              Journal
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl text-ink">
              Latest from the studio.
            </h2>
            <p className="mt-3 text-ink/70">
              Glaze tests, restocks, kiln loads, and the occasional open house.
            </p>
          </div>
          <Button href="/admin/microblog" variant="ghost" size="sm">
            Manage posts →
          </Button>
        </div>

        <div className="mt-10">
          {error ? (
            <div className="rounded-2xl border border-terracotta/30 bg-terracotta/5 p-8 text-center">
              <p className="font-serif text-xl text-terracotta-700">Could not load posts</p>
              <p className="mt-2 text-sm text-ink/70">{error}</p>
            </div>
          ) : loading ? (
            <div className="flex justify-center py-20">
              <Spinner className="h-8 w-8" />
            </div>
          ) : latest.length === 0 ? (
            <EmptyState
              title="No posts yet"
              description="Studio updates will appear here. Add one from the admin dashboard."
              action={
                <Button href="/admin/microblog" size="sm">
                  Write a post
                </Button>
              }
            />
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {latest.map((post) => (
                <article
                  key={post.id}
                  className="flex flex-col rounded-2xl border border-olive/15 bg-cream p-6 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center justify-between gap-3">
                    <Badge tone={TAG_TONE[post.tag] ?? 'neutral'}>{post.tag}</Badge>
                    <time className="text-xs text-ink/50" dateTime={new Date(post.createdAt).toISOString()}>
                      {formatDate(post.createdAt)}
                    </time>
                  </div>
                  <h3 className="mt-4 font-serif text-xl text-ink leading-snug">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink/70 leading-relaxed line-clamp-4">
                    {post.body}
                  </p>
                  <p className="mt-4 pt-4 border-t border-olive/10 text-xs text-ink/60">
                    By {post.author}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>

        <p className="mt-8 text-center">
          <Link href="/admin/microblog" className="text-sm font-medium text-terracotta hover:text-terracotta-600">
            See all updates →
          </Link>
        </p>
      </div>
    </section>
  );
}
