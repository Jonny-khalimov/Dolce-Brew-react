import type { Product } from './products';

export type OrderStatus = 'paused' | 'process' | 'finished';

export type OrderLine = {
  product: Product;
  quantity: number;
};

export type Order = {
  id: string;
  status: OrderStatus;
  customerName: string;
  customerAvatar: string;
  customerLocation: string;
  addressLine: string;
  detailAddress: string;
  lines: OrderLine[];
  deliveryCost: number;
};

export const orders: Order[] = [
  {
    id: 'ord-101',
    status: 'paused',
    customerName: 'Justin',
    customerAvatar:
      'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=200&q=80',
    customerLocation: 'Busan',
    addressLine: 'Haeundae Avenue',
    detailAddress: '12B, Dolce Brew Residences',
    deliveryCost: 2.5,
    lines: [
      {
        quantity: 1,
        product: {
          id: 'p2',
          name: 'Honey Latte',
          description: '',
          price: 5.75,
          category: 'Espresso',
          image:
            'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80',
        },
      },
      {
        quantity: 2,
        product: {
          id: 'p6',
          name: 'Cinnamon Morning Roll',
          description: '',
          price: 4.9,
          category: 'Pastry',
          image:
            'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&q=80',
        },
      },
    ],
  },
  {
    id: 'ord-102',
    status: 'process',
    customerName: 'Amira K.',
    customerAvatar:
      'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=200&q=80',
    customerLocation: 'Seoul',
    addressLine: 'Gangnam Station',
    detailAddress: '4F, Roast Atelier',
    deliveryCost: 0,
    lines: [
      {
        quantity: 1,
        product: {
          id: 'p3',
          name: 'Kyoto Slow Drip',
          description: '',
          price: 6.9,
          category: 'Cold Brew',
          image:
            'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=400&q=80',
        },
      },
    ],
  },
  {
    id: 'ord-103',
    status: 'finished',
    customerName: 'Leo V.',
    customerAvatar:
      'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=200&q=80',
    customerLocation: 'Lisbon',
    addressLine: 'Alfama View',
    detailAddress: 'Door code 0911',
    deliveryCost: 3.2,
    lines: [
      {
        quantity: 1,
        product: {
          id: 'p1',
          name: 'Midnight Ristretto',
          description: '',
          price: 4.5,
          category: 'Espresso',
          image:
            'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400&q=80',
        },
      },
      {
        quantity: 1,
        product: {
          id: 'p5',
          name: 'Monsoon Malabar',
          description: '',
          price: 5.5,
          category: 'Filter',
          image:
            'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80',
        },
      },
    ],
  },
];
