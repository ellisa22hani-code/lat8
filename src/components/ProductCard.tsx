import { Badge } from './ui/Badge';
import type { Product } from '@/lib/types';

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-olive/15 bg-cream-50 hover:shadow-lg hover:border-olive/30 transition-all">
      <div
        className="relative aspect-square w-full"
        style={{ backgroundImage: product.imageGradient }}
        role="img"
        aria-label={`${product.name} — ${product.glaze} glaze`}
      >
        <div className="absolute inset-0 ring-1 ring-inset ring-ink/5" />
        {!product.inStock && (
          <div className="absolute inset-0 bg-ink/40 flex items-center justify-center">
            <span className="rounded-full bg-cream px-4 py-1.5 text-xs font-medium text-ink">
              Sold out
            </span>
          </div>
        )}
        <div className="absolute top-3 left-3">
          <Badge tone="neutral">{product.category}</Badge>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-serif text-lg text-ink leading-snug">{product.name}</h3>
          <span className="font-serif text-lg text-terracotta whitespace-nowrap">
            ${product.price}
          </span>
        </div>
        <p className="mt-2 text-sm text-ink/70 leading-relaxed line-clamp-3">
          {product.description}
        </p>
        <div className="mt-4 flex items-center justify-between pt-4 border-t border-olive/10">
          <span className="text-xs text-ink/60">{product.glaze} glaze</span>
          <span
            className={`text-xs font-medium ${product.inStock ? 'text-olive-700' : 'text-terracotta-700'}`}
          >
            {product.inStock ? 'In stock' : 'Sold out'}
          </span>
        </div>
      </div>
    </article>
  );
}
