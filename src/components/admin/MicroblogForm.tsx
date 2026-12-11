'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { MICROBLOG_TAGS, type MicroblogPost, type MicroblogTag } from '@/lib/types';
import type { PostInput } from '@/hooks/useMicroblog';

interface MicroblogFormProps {
  initial?: MicroblogPost | null;
  onSubmit: (input: PostInput) => void;
  onCancel: () => void;
  submitLabel?: string;
}

export function MicroblogForm({
  initial,
  onSubmit,
  onCancel,
  submitLabel = 'Save',
}: MicroblogFormProps) {
  const [title, setTitle] = useState(initial?.title ?? '');
  const [body, setBody] = useState(initial?.body ?? '');
  const [author, setAuthor] = useState(initial?.author ?? 'Iris H.');
  const [tag, setTag] = useState<MicroblogTag>(initial?.tag ?? 'Studio');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (): boolean => {
    const e: Record<string, string> = {};
    if (!title.trim()) e.title = 'Required';
    if (!body.trim()) e.body = 'Required';
    if (!author.trim()) e.author = 'Required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    onSubmit({
      title: title.trim(),
      body: body.trim(),
      author: author.trim(),
      tag,
    });
  };

  const inputCls =
    'mt-1.5 w-full rounded-lg border border-olive/25 bg-cream px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/40 focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/30';
  const labelCls = 'block text-sm font-medium text-ink';
  const errCls = 'mt-1 text-xs text-terracotta-700';

  return (
    <form onSubmit={submit} className="space-y-5" noValidate>
      <div>
        <label htmlFor="m-title" className={labelCls}>Title</label>
        <input
          id="m-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={inputCls}
          placeholder="Restocked: ribbed bowls"
        />
        {errors.title && <p className={errCls}>{errors.title}</p>}
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="m-author" className={labelCls}>Author</label>
          <input
            id="m-author"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className={inputCls}
            placeholder="Iris H."
          />
          {errors.author && <p className={errCls}>{errors.author}</p>}
        </div>
        <div>
          <label htmlFor="m-tag" className={labelCls}>Tag</label>
          <select
            id="m-tag"
            value={tag}
            onChange={(e) => setTag(e.target.value as MicroblogTag)}
            className={inputCls}
          >
            {MICROBLOG_TAGS.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="m-body" className={labelCls}>Body</label>
        <textarea
          id="m-body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={5}
          className={inputCls}
          placeholder="Write a short studio update…"
        />
        {errors.body && <p className={errCls}>{errors.body}</p>}
        <p className="mt-1 text-xs text-ink/50">{body.length} characters</p>
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <Button variant="ghost" size="md" onClick={onCancel} type="button">
          Cancel
        </Button>
        <Button type="submit" size="md">{submitLabel}</Button>
      </div>
    </form>
  );
}
