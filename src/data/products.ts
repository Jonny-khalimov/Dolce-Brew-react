export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  images?: string[];
  tag?: string;
};

export const productCategories = [
  'Espresso',
  'Filter',
  'Cold Brew',
  'Pastry',
  'Seasonal',
] as const;

export const products: Product[] = [
  {
    id: 'p1',
    name: 'Midnight Ristretto',
    description: 'Double shot with dark cocoa depth.',
    price: 4.5,
    category: 'Espresso',
    image:
      'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=800&q=80',
    tag: 'NEW',
  },
  {
    id: 'p2',
    name: 'Honey Latte',
    description: 'Silky microfoam with amber honey.',
    price: 5.75,
    category: 'Espresso',
    image:
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&q=80',
    tag: 'PRICE',
  },
  {
    id: 'p3',
    name: 'Kyoto Slow Drip',
    description: '48-hour cold drip, stone fruit finish.',
    price: 6.9,
    category: 'Cold Brew',
    image:
      'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=800&q=80',
  },
  {
    id: 'p4',
    name: 'Burnt Basque Cortado',
    description: 'Caramelized milk, short and bold.',
    price: 5.2,
    category: 'Espresso',
    image:
      'https://images.unsplash.com/photo-1572442388796-11608a4e776a?w=800&q=80',
  },
  {
    id: 'p5',
    name: 'Monsoon Malabar',
    description: 'Heritage roast, leather and spice.',
    price: 5.5,
    category: 'Filter',
    image:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80',
  },
  {
    id: 'p6',
    name: 'Cinnamon Morning Roll',
    description: 'Buttery layers, espresso glaze.',
    price: 4.9,
    category: 'Pastry',
    image:
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&q=80',
    tag: 'NEWS',
  },
  {
    id: 'p7',
    name: 'Garden Mint Cold Brew',
    description: 'Nitro-charged, fresh botanicals.',
    price: 6.4,
    category: 'Seasonal',
    image:
      'https://images.unsplash.com/photo-1461838236179-f08a8d24707f?w=800&q=80',
    tag: 'NEW',
  },
  {
    id: 'p8',
    name: 'Velvet Macchiato',
    description: 'Contrast layers, toasted hazelnut.',
    price: 5.95,
    category: 'Espresso',
    image:
      'https://images.unsplash.com/photo-1517701550927-30cf4ba1e802?w=800&q=80',
  },
];
