'use client';

import { useState } from 'react';
import { useMicroblog } from '@/hooks/useMicroblog';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Spinner } from '@/components/ui/Spinner';
import { EmptyState } from '@/components/ui/EmptyState';
import { MicroblogForm } from '@/components/admin/MicroblogForm';
import type { MicroblogPost } from '@/lib/types';
import type { PostInput } from '@/hooks/useMicroblog';

function formatDate(ts: number): string {
  return new Date(ts).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function MicroblogAdminPage() {
  const { posts, loading, error, create, update, remove, resetToSeed } = useMicroblog();
  const [editing, setEditing] = useState<MicroblogPost | null>(null);
  const [creating, setCreating] = useState(false);
  const [deleting, setDeleting] = useState<MicroblogPost | null>(null);

  const handleCreate = (input: PostInput) => {
    create(input);
    setCreating(false);
  };
  const handleUpdate = (input: PostInput) => {
    if (editing) update(editing.id, input);
    setEditing(null);
  };
  const handleDelete = () => {
    if (deleting) remove(deleting.id);
    setDeleting(null);
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl text-ink">Journal</h1>
          <p className="mt-1 text-sm text-ink/60">
            {posts.length} post{posts.length === 1 ? '' : 's'}.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" onClick={() => {
            if (confirm('Reset posts to seed data? This will replace all current posts.')) resetToSeed();
          }}>
            Reset to seed
          </Button>
          <Button size="sm" onClick={() => setCreating(true)}>
            + New post
          </Button>
        </div>
      </header>

      {error ? (
        <div className="rounded-xl border border-terracotta/30 bg-terracotta/5 p-6 text-sm text-terracotta-700">
          {error}
        </div>
      ) : loading ? (
        <div className="flex justify-center py-20"><Spinner className="h-8 w-8" /></div>
      ) : posts.length === 0 ? (
        <EmptyState
          title="No posts yet"
          description="Write your first studio update."
          action={<Button size="sm" onClick={() => setCreating(true)}>+ New post</Button>}
        />
      ) : (
        <div className="space-y-4">
          {posts.map((post) => (
            <article
              key={post.id}
              className="rounded-2xl border border-olive/15 bg-cream p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <Badge tone="neutral">{post.tag}</Badge>
                    <time className="text-xs text-ink/50" dateTime={new Date(post.createdAt).toISOString()}>
                      {formatDate(post.createdAt)}
                    </time>
                  </div>
                  <h3 className="mt-2 font-serif text-lg text-ink">{post.title}</h3>
                  <p className="mt-1 text-sm text-ink/70 leading-relaxed line-clamp-3">
                    {post.body}
                  </p>
                  <p className="mt-3 text-xs text-ink/50">By {post.author}</p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button
                    onClick={() => setEditing(post)}
                    className="rounded-md px-2.5 py-1 text-xs font-medium text-olive-700 hover:bg-olive/10"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => setDeleting(post)}
                    className="rounded-md px-2.5 py-1 text-xs font-medium text-terracotta-700 hover:bg-terracotta/10"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <Modal
        open={creating}
        onClose={() => setCreating(false)}
        title="New post"
        description="Write a studio update for the journal."
      >
        <MicroblogForm
          onSubmit={handleCreate}
          onCancel={() => setCreating(false)}
          submitLabel="Publish post"
        />
      </Modal>

      <Modal
        open={!!editing}
        onClose={() => setEditing(null)}
        title="Edit post"
        description={editing?.title}
      >
        {editing && (
          <MicroblogForm
            initial={editing}
            onSubmit={handleUpdate}
            onCancel={() => setEditing(null)}
            submitLabel="Save changes"
          />
        )}
      </Modal>

      <Modal
        open={!!deleting}
        onClose={() => setDeleting(null)}
        title="Delete post?"
        description={deleting?.title}
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setDeleting(null)}>Cancel</Button>
            <Button variant="primary" size="sm" onClick={handleDelete}>Delete</Button>
          </>
        }
      >
        <p className="text-sm text-ink/70">
          This permanently removes the post. This cannot be undone.
        </p>
      </Modal>
    </div>
  );
}
