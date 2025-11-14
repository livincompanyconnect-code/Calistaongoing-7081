import type { Product } from '@/types/product';

export const products: Product[] = [
  {
    id: 'luxurious-shower-gel',
    name: 'Luxurious Shower Gel',
    description: 'Indulge in a spa-like experience with our premium shower gel, enriched with natural botanicals and essential oils. Gently cleanses while nourishing your skin, leaving it soft, smooth, and delicately fragranced.',
    price: 115.00,
    image: '/shower-gel.png',
    category: 'Body Care',
    benefits: [
      'Infused with natural botanicals',
      'Rich, creamy lather',
      'Moisturizing formula',
      'Suitable for all skin types'
    ]
  },
  {
    id: 'natural-pumice-stone',
    name: 'Natural Pumice Stone',
    description: 'Reveal soft, smooth skin with our authentic volcanic pumice stone. Perfect for exfoliating rough patches, calluses, and dry skin. This natural stone buffs away dead skin cells, leaving your feet and elbows feeling renewed.',
    price: 52.00,
    image: '/pumice-stone.png',
    category: 'Skincare Tools',
    benefits: [
      '100% natural volcanic stone',
      'Effective exfoliation',
      'Removes calluses and dry skin',
      'Long-lasting and eco-friendly'
    ]
  },
  {
    id: 'gentle-facial-cleanser',
    name: 'Gentle Facial Cleanser',
    description: 'Our signature facial cleanser combines gentle cleansing power with nourishing ingredients. Removes makeup, impurities, and excess oil without stripping your skin. Formulated with hyaluronic acid and chamomile for a refreshed, balanced complexion.',
    price: 140.00,
    image: '/facial-cleanser.png',
    category: 'Facial Care',
    benefits: [
      'Gentle, non-stripping formula',
      'Removes makeup and impurities',
      'Contains hyaluronic acid',
      'Suitable for sensitive skin'
    ]
  },
  {
    id: 'organic-body-scrub',
    name: 'Organic Body Scrub',
    description: 'Transform your skin with our luxurious organic body scrub. Blended with sugar crystals, coconut oil, and vitamin E, this exfoliating treatment polishes away dull, dry skin while deeply moisturizing. Reveals radiant, silky-smooth skin.',
    price: 132.00,
    image: '/body-scrub.png',
    category: 'Body Care',
    benefits: [
      'Made with organic ingredients',
      'Sugar crystal exfoliation',
      'Coconut oil & vitamin E',
      'Leaves skin radiant and smooth'
    ]
  }
];

export const getProductById = (id: string): Product | undefined => {
  return products.find(product => product.id === id);
};
