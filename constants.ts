
import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Ethiopian Yirgacheffe',
    price: 24.00,
    description: 'A classic washed coffee with floral notes of jasmine and lemon. Delicate body with a clean finish, showcased beautifully in a glass cup.',
    image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=800',
    category: 'Beans',
    roast: 'Light',
    origin: 'Ethiopia'
  },
  {
    id: '2',
    name: 'Sumatra Mandheling',
    price: 22.00,
    description: 'Earthy, spicy, and bold. This dark roast brings out deep chocolate notes, perfect for clear glass extraction.',
    image: 'https://images.unsplash.com/photo-1544787210-2827233c36a2?auto=format&fit=crop&q=80&w=800',
    category: 'Beans',
    roast: 'Dark',
    origin: 'Indonesia'
  },
  {
    id: '3',
    name: 'Colombian Supremo',
    price: 20.00,
    description: 'Perfectly balanced with nutty undertones and a caramel sweetness. A daily ritual best served in glass.',
    image: 'https://images.unsplash.com/photo-1553909489-eb6d301540e5?auto=format&fit=crop&q=80&w=800',
    category: 'Beans',
    roast: 'Medium',
    origin: 'Colombia'
  },
  {
    id: '4',
    name: 'Artisan Glass Carafe',
    price: 85.00,
    description: 'Minimalist heat-resistant glass for a crystal-clear brewing experience. Designed for clarity of flavor.',
    image: 'https://images.unsplash.com/photo-1544145945-f904253d0c71?auto=format&fit=crop&q=80&w=800',
    category: 'Equipment'
  },
  {
    id: '5',
    name: 'Signature Glass Vessel',
    price: 18.00,
    description: 'Hand-blown double-walled glass. Maintains temperature while showcasing the rich hues of your brew.',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&q=80&w=800',
    category: 'Equipment'
  },
  {
    id: '6',
    name: 'Guatemala Huehuetenango',
    price: 32.00,
    description: 'High-altitude beans offering a complex profile of stone fruit and cocoa. Exquisite when served in clear tumblers.',
    image: 'https://images.unsplash.com/photo-1512568400610-62da28bc8a13?auto=format&fit=crop&q=80&w=800',
    category: 'Beans',
    roast: 'Medium',
    origin: 'Guatemala'
  }
];
