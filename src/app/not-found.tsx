import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <main className="min-h-[70vh] flex items-center justify-center bg-cream px-4">
      <div className="text-center max-w-md">
        <p className="font-serif text-6xl text-terracotta">404</p>
        <h1 className="mt-4 font-serif text-2xl text-ink">Page not found</h1>
        <p className="mt-3 text-sm text-ink/70">
          The page you were looking for doesn’t exist or may have moved.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Button href="/" size="md">Back to home</Button>
          <Button href="/#shop" variant="ghost" size="md">Shop the collection</Button>
        </div>
      </div>
    </main>
  );
}
