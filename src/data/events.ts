export type BrewEvent = {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  time: string;
  place: string;
};

export const events: BrewEvent[] = [
  {
    id: 'e1',
    title: 'Hearth & Honey Cupping',
    subtitle: 'Roastery dinner',
    image:
      'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=900&q=80',
    time: 'Fri · 7:30 PM',
    place: 'Dolce Brew Atelier',
  },
  {
    id: 'e2',
    title: 'Midnight Latte Art Lab',
    subtitle: 'Workshop',
    image:
      'https://images.unsplash.com/photo-1498804103079-a6331e50abcd?w=900&q=80',
    time: 'Sat · 6:00 PM',
    place: 'Studio North',
  },
  {
    id: 'e3',
    title: 'Caramel Notes Live',
    subtitle: 'Acoustic session',
    image:
      'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=900&q=80',
    time: 'Sun · 5:00 PM',
    place: 'Courtyard Stage',
  },
  {
    id: 'e4',
    title: 'Origin Stories',
    subtitle: 'Ethiopia vertical',
    image:
      'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=900&q=80',
    time: 'Thu · 8:00 PM',
    place: 'Tasting Room',
  },
];
