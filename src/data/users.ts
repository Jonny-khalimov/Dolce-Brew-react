export type User = {
  id: string;
  name: string;
  role: string;
  location: string;
  avatar: string;
  bio: string;
};

export const activeUsers: User[] = [
  {
    id: 'u1',
    name: 'Amira K.',
    role: 'Wholesale Partner',
    location: 'Seoul',
    avatar:
      'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=400&q=80',
    bio: 'Curates single-origins for Dolce Brew labs.',
  },
  {
    id: 'u2',
    name: 'Leo V.',
    role: 'Barista Trainer',
    location: 'Lisbon',
    avatar:
      'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=400&q=80',
    bio: 'Loves cortados and slow jazz.',
  },
  {
    id: 'u3',
    name: 'Sora M.',
    role: 'Guest Roaster',
    location: 'Tokyo',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    bio: 'Experimental fermentations.',
  },
  {
    id: 'u4',
    name: 'Nadia P.',
    role: 'Community',
    location: 'Berlin',
    avatar:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80',
    bio: 'Hosts cupping nights monthly.',
  },
];

export const profileUser: User = {
  id: 'profile-1',
  name: 'Justin',
  role: 'Member',
  location: 'South Korea, Busan',
  avatar:
    'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=600&q=80',
  bio: 'The best morning starts with a slow pour-over.',
};
