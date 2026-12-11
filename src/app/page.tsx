import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Features } from '@/components/Features';
import { ProductShowcase } from '@/components/ProductShowcase';
import { Testimonials } from '@/components/Testimonials';
import { Microblog } from '@/components/Microblog';
import { Footer } from '@/components/Footer';

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Features />
        <About />
        <ProductShowcase />
        <Testimonials />
        <Microblog />
      </main>
      <Footer />
    </>
  );
}
