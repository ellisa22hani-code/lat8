'use client';

import { useState } from 'react';
import { useProducts } from '@/hooks/useProducts';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Spinner } from '@/components/ui/Spinner';
import { EmptyState } from '@/components/ui/EmptyState';
import { ProductForm } from '@/components/admin/ProductForm';
import type { Product } from '@/lib/types';
import type { ProductInput } from '@/hooks/useProducts';

export default function ProductsAdminPage() {
  const { products, loading, error, create, update, remove, resetToSeed } = useProducts();
  const [editing, setEditing] = useState<Product | null>(null);
  const [creating, setCreating] = useState(false);
  const [deleting, setDeleting] = useState<Product | null>(null);
  const [query, setQuery] = useState('');

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.glaze.toLowerCase().includes(query.toLowerCase()),
  );

  const handleCreate = (input: ProductInput) => {
    create(input);
    setCreating(false);
  };
  const handleUpdate = (input: ProductInput) => {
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
          <h1 className="font-serif text-3xl text-ink">Products</h1>
          <p className="mt-1 text-sm text-ink/60">
            {products.length} piece{products.length === 1 ? '' : 's'} in the shop.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" onClick={() => {
            if (confirm('Reset products to seed data? This will replace all current products.')) resetToSeed();
          }}>
            Reset to seed
          </Button>
          <Button size="sm" onClick={() => setCreating(true)}>
            + Add product
          </Button>
        </div>
      </header>

      <div className="rounded-xl border border-olive/15 bg-cream p-3">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name or glaze…"
          className="w-full bg-transparent px-2 py-1 text-sm text-ink placeholder:text-ink/40 focus:outline-none"
          aria-label="Search products"
        />
      </div>

      {error ? (
        <div className="rounded-xl border border-terracotta/30 bg-terracotta/5 p-6 text-sm text-terracotta-700">
          {error}
        </div>
      ) : loading ? (
        <div className="flex justify-center py-20"><Spinner className="h-8 w-8" /></div>
      ) : filtered.length === 0 ? (
        <EmptyState
          title={query ? 'No matching products' : 'No products yet'}
          description={query ? 'Try a different search term.' : 'Add your first piece to the shop.'}
          action={!query && <Button size="sm" onClick={() => setCreating(true)}>+ Add product</Button>}
        />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-olive/15 bg-cream">
          <table className="w-full text-sm">
            <thead className="bg-olive/10 text-left text-xs uppercase tracking-wide text-ink/60">
              <tr>
                <th className="px-4 py-3 font-medium">Piece</th>
                <th className="px-4 py-3 font-medium hidden sm:table-cell">Category</th>
                <th className="px-4 py-3 font-medium hidden md:table-cell">Glaze</th>
                <th className="px-4 py-3 font-medium text-right">Price</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-olive/10">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-cream-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="h-9 w-9 rounded-lg shrink-0 ring-1 ring-inset ring-ink/5"
                        style={{ backgroundImage: p.imageGradient }}
                        aria-hidden="true"
                      />
                      <span className="font-medium text-ink">{p.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-ink/70 hidden sm:table-cell">{p.category}</td>
                  <td className="px-4 py-3 text-ink/70 hidden md:table-cell">{p.glaze}</td>
                  <td className="px-4 py-3 text-right font-serif text-ink">${p.price}</td>
                  <td className="px-4 py-3">
                    <Badge tone={p.inStock ? 'olive' : 'terracotta'}>
                      {p.inStock ? 'In stock' : 'Sold out'}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => setEditing(p)}
                        className="rounded-md px-2.5 py-1 text-xs font-medium text-olive-700 hover:bg-olive/10"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => setDeleting(p)}
                        className="rounded-md px-2.5 py-1 text-xs font-medium text-terracotta-700 hover:bg-terracotta/10"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Create modal */}
      <Modal
        open={creating}
        onClose={() => setCreating(false)}
        title="Add product"
        description="Create a new piece for the shop."
      >
        <ProductForm
          onSubmit={handleCreate}
          onCancel={() => setCreating(false)}
          submitLabel="Create product"
        />
      </Modal>

      {/* Edit modal */}
      <Modal
        open={!!editing}
        onClose={() => setEditing(null)}
        title="Edit product"
        description={editing?.name}
      >
        {editing && (
          <ProductForm
            initial={editing}
            onSubmit={handleUpdate}
            onCancel={() => setEditing(null)}
            submitLabel="Save changes"
          />
        )}
      </Modal>

      {/* Delete confirm */}
      <Modal
        open={!!deleting}
        onClose={() => setDeleting(null)}
        title="Delete product?"
        description={deleting?.name}
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setDeleting(null)}>Cancel</Button>
            <Button variant="primary" size="sm" onClick={handleDelete}>Delete</Button>
          </>
        }
      >
        <p className="text-sm text-ink/70">
          This permanently removes the piece from the shop. This cannot be undone.
        </p>
      </Modal>
    </div>
  );
}
