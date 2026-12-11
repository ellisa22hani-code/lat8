'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { PRODUCT_CATEGORIES, type Product, type ProductCategory } from '@/lib/types';
import type { ProductInput } from '@/hooks/useProducts';

const GLAZES = ['Oat Speckle', 'Olive Matte', 'Terracotta', 'Cream', 'Charcoal', 'Custom'];

const GRADIENT_PRESETS: { label: string; value: string }[] = [
  { label: 'Oat', value: 'radial-gradient(circle at 30% 25%, #F4EDE0 0%, #E0D3BC 45%, #8B865C 100%)' },
  { label: 'Olive', value: 'radial-gradient(circle at 35% 30%, #A09A6E 0%, #8B865C 55%, #565237 100%)' },
  { label: 'Terracotta', value: 'radial-gradient(circle at 40% 25%, #E08A6F 0%, #D87355 50%, #A04A33 100%)' },
  { label: 'Cream', value: 'radial-gradient(circle at 50% 40%, #FBF7F0 0%, #F4EDE0 50%, #ECE2D0 100%)' },
  { label: 'Charcoal', value: 'radial-gradient(circle at 35% 30%, #3A4763 0%, #0F1B36 60%, #0A1428 100%)' },
];

interface ProductFormProps {
  initial?: Product | null;
  onSubmit: (input: ProductInput) => void;
  onCancel: () => void;
  submitLabel?: string;
}

export function ProductForm({ initial, onSubmit, onCancel, submitLabel = 'Save' }: ProductFormProps) {
  const [name, setName] = useState(initial?.name ?? '');
  const [description, setDescription] = useState(initial?.description ?? '');
  const [price, setPrice] = useState(initial ? String(initial.price) : '');
  const [category, setCategory] = useState<ProductCategory>(initial?.category ?? 'Mugs');
  const [glaze, setGlaze] = useState(initial?.glaze ?? 'Oat Speckle');
  const [inStock, setInStock] = useState(initial?.inStock ?? true);
  const [imageGradient, setImageGradient] = useState(
    initial?.imageGradient ?? GRADIENT_PRESETS[0].value,
  );
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (): boolean => {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = 'Required';
    if (!description.trim()) e.description = 'Required';
    const priceNum = Number(price);
    if (!price || isNaN(priceNum) || priceNum < 0) e.price = 'Enter a valid price';
    if (!glaze.trim()) e.glaze = 'Required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    onSubmit({
      name: name.trim(),
      description: description.trim(),
      price: Number(price),
      category,
      glaze: glaze.trim(),
      inStock,
      imageGradient,
    });
  };

  const inputCls =
    'mt-1.5 w-full rounded-lg border border-olive/25 bg-cream px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/40 focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/30';
  const labelCls = 'block text-sm font-medium text-ink';
  const errCls = 'mt-1 text-xs text-terracotta-700';

  return (
    <form onSubmit={submit} className="space-y-5" noValidate>
      <div>
        <label htmlFor="p-name" className={labelCls}>Name</label>
        <input
          id="p-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={inputCls}
          placeholder="Speckled Mug"
        />
        {errors.name && <p className={errCls}>{errors.name}</p>}
      </div>

      <div>
        <label htmlFor="p-desc" className={labelCls}>Description</label>
        <textarea
          id="p-desc"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          className={inputCls}
          placeholder="Wheel-thrown stoneware…"
        />
        {errors.description && <p className={errCls}>{errors.description}</p>}
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="p-price" className={labelCls}>Price (USD)</label>
          <input
            id="p-price"
            type="number"
            min="0"
            step="1"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className={inputCls}
            placeholder="38"
          />
          {errors.price && <p className={errCls}>{errors.price}</p>}
        </div>
        <div>
          <label htmlFor="p-cat" className={labelCls}>Category</label>
          <select
            id="p-cat"
            value={category}
            onChange={(e) => setCategory(e.target.value as ProductCategory)}
            className={inputCls}
          >
            {PRODUCT_CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="p-glaze" className={labelCls}>Glaze</label>
        <input
          id="p-glaze"
          value={glaze}
          onChange={(e) => setGlaze(e.target.value)}
          className={inputCls}
          list="glaze-list"
        />
        <datalist id="glaze-list">
          {GLAZES.map((g) => <option key={g} value={g} />)}
        </datalist>
        {errors.glaze && <p className={errCls}>{errors.glaze}</p>}
      </div>

      <div>
        <span className={labelCls}>Color swatch (product image)</span>
        <div className="mt-2 flex flex-wrap gap-2">
          {GRADIENT_PRESETS.map((g) => (
            <button
              key={g.label}
              type="button"
              onClick={() => setImageGradient(g.value)}
              className={`h-10 w-10 rounded-lg ring-1 ring-inset ring-ink/10 transition-all ${
                imageGradient === g.value ? 'ring-2 ring-terracotta scale-105' : 'hover:scale-105'
              }`}
              style={{ backgroundImage: g.value }}
              aria-label={`Use ${g.label} swatch`}
              title={g.label}
            />
          ))}
        </div>
        <div
          className="mt-3 h-24 w-full rounded-xl ring-1 ring-inset ring-ink/5"
          style={{ backgroundImage: imageGradient }}
          aria-hidden="true"
        />
      </div>

      <label className="flex items-center gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={inStock}
          onChange={(e) => setInStock(e.target.checked)}
          className="h-4 w-4 rounded border-olive/30 text-terracotta focus:ring-terracotta"
        />
        <span className="text-sm text-ink">In stock</span>
      </label>

      <div className="flex justify-end gap-3 pt-2">
        <Button variant="ghost" size="md" onClick={onCancel} type="button">
          Cancel
        </Button>
        <Button type="submit" size="md">{submitLabel}</Button>
      </div>
    </form>
  );
}
