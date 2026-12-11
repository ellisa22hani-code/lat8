import type { Product, MicroblogPost, Testimonial } from './types';

// Initial demonstration data. Seeded into localStorage on first visit
// so the storefront and admin dashboard have something to show.

const now = Date.now();
const day = 86_400_000;

export const SEED_PRODUCTS: Product[] = [
  {
    id: 'seed-mug-speckled',
    name: 'Speckled Mug',
    description:
      'Wheel-thrown stoneware with an oat-glaze interior and iron-speckled exterior. Holds 10oz. Each one slightly different.',
    price: 38,
    category: 'Mugs',
    glaze: 'Oat Speckle',
    inStock: true,
    imageGradient:
      'radial-gradient(circle at 30% 25%, #F4EDE0 0%, #E0D3BC 45%, #8B865C 100%)',
    createdAt: now - day * 14,
    updatedAt: now - day * 2,
  },
  {
    id: 'seed-bowl-ribbed',
    name: 'Ribbed Bowl',
    description:
      'A generous breakfast bowl with a hand-carved ribbed texture and a matte olive exterior. Food-safe, dishwasher-safe.',
    price: 52,
    category: 'Bowls',
    glaze: 'Olive Matte',
    inStock: true,
    imageGradient:
      'radial-gradient(circle at 35% 30%, #A09A6E 0%, #8B865C 55%, #565237 100%)',
    createdAt: now - day * 12,
    updatedAt: now - day * 3,
  },
  {
    id: 'seed-vase-pinch',
    name: 'Pinch Vase',
    description:
      'A slim vase with a pinched, undulating rim. Best with a single stem or a handful of wild grasses.',
    price: 68,
    category: 'Vases',
    glaze: 'Terracotta',
    inStock: true,
    imageGradient:
      'radial-gradient(circle at 40% 25%, #E08A6F 0%, #D87355 50%, #A04A33 100%)',
    createdAt: now - day * 10,
    updatedAt: now - day * 1,
  },
  {
    id: 'seed-plate-dinner',
    name: 'Dinner Plate',
    description:
      'Wide, shallow dinner plate in cream stoneware. Sized for everyday suppers, sold individually.',
    price: 44,
    category: 'Plates',
    glaze: 'Cream',
    inStock: true,
    imageGradient:
      'radial-gradient(circle at 50% 40%, #FBF7F0 0%, #F4EDE0 50%, #ECE2D0 100%)',
    createdAt: now - day * 9,
    updatedAt: now - day * 5,
  },
  {
    id: 'seed-cup-espresso',
    name: 'Espresso Cup',
    description:
      'A small, weighted cup for a single shot. Charcoal exterior, glossy interior. Sold in pairs.',
    price: 28,
    category: 'Cups',
    glaze: 'Charcoal',
    inStock: false,
    imageGradient:
      'radial-gradient(circle at 35% 30%, #3A4763 0%, #0F1B36 60%, #0A1428 100%)',
    createdAt: now - day * 7,
    updatedAt: now - day * 4,
  },
  {
    id: 'seed-spoon-rest',
    name: 'Spoon Rest',
    description:
      'A long, low spoon rest for the stovetop. Olive matte with a terracotta rim. About 11 inches.',
    price: 32,
    category: 'Accessories',
    glaze: 'Olive Matte',
    inStock: true,
    imageGradient:
      'linear-gradient(135deg, #8B865C 0%, #A09A6E 60%, #D87355 100%)',
    createdAt: now - day * 5,
    updatedAt: now - day * 1,
  },
];

export const SEED_POSTS: MicroblogPost[] = [
  {
    id: 'seed-post-1',
    title: 'Behind the wheel: throwing a speckled mug',
    body: 'A quick look at how we pull the walls on the speckled mug. About four minutes per piece, plus a day to dry before the first firing. The iron speckle comes from granular iron oxide mixed into the clay body — it blooms through the glaze in the kiln.',
    author: 'Iris H.',
    tag: 'Process',
    createdAt: now - day * 3,
    updatedAt: now - day * 3,
  },
  {
    id: 'seed-post-2',
    title: 'New glaze test: olive matte',
    body: 'Testing a new olive matte this week. The first kiln load came out greener than we wanted, so we are cutting the rutile by 3% and running a second batch on Friday. If it lands, this becomes the glaze on the next run of ribbed bowls.',
    author: 'Iris H.',
    tag: 'New Work',
    createdAt: now - day * 6,
    updatedAt: now - day * 6,
  },
  {
    id: 'seed-post-3',
    title: 'Restocked: ribbed bowls',
    body: 'The ribbed bowls are back in the shop. This batch is a little deeper than the last — about 6oz more capacity. Same olive matte, same carved exterior.',
    author: 'Sam K.',
    tag: 'Restock',
    createdAt: now - day * 1,
    updatedAt: now - day * 1,
  },
  {
    id: 'seed-post-4',
    title: 'Studio open house, Dec 14',
    body: 'We are opening the studio on Saturday, December 14 from 11 to 4. Come see the kiln, watch a throwing demo, and shop seconds at a discount. 142 Riverside Lane, Asheville.',
    author: 'Sam K.',
    tag: 'Events',
    createdAt: now - day * 0.5,
    updatedAt: now - day * 0.5,
  },
];

// Demonstration testimonials — NOT verified reviews.
export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Maya Chen',
    role: 'Home cook',
    location: 'Brooklyn, NY',
    quote:
      'My morning coffee feels different now. The mug has a weight and warmth that a factory cup just doesn’t. It’s the one thing I reach for first.',
    demo: true,
  },
  {
    id: 't2',
    name: 'Daniel Okafor',
    role: 'Architect',
    location: 'Portland, OR',
    quote:
      'I bought the pinch vase as a gift and ended up keeping it. The form is imperfect in exactly the right ways — you can see the hand that made it.',
    demo: true,
  },
  {
    id: 't3',
    name: 'Sara Lindqvist',
    role: 'Cafe owner',
    location: 'Minneapolis, MN',
    quote:
      'We serve all our espresso in Terra & Knot cups now. Customers ask about them every single day. They hold up to constant use beautifully.',
    demo: true,
  },
];
