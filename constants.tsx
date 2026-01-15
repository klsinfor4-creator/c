
import { Room, RoomType } from './types';

export const ROOMS: Room[] = [
  {
    id: '1',
    name: 'Sunset Deluxe Room',
    type: RoomType.DELUXE,
    price: 1250000,
    description: 'Breathe in the ocean breeze from your private balcony. This room offers premium bedding and a modern ensuite bathroom.',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=1000',
    facilities: ['King Bed', 'Ocean View', 'Free Wi-Fi', 'Minibar', 'AC'],
    maxGuests: 2
  },
  {
    id: '2',
    name: 'Royal Ocean Suite',
    type: RoomType.SUITE,
    price: 2500000,
    description: 'The pinnacle of luxury. Features a separate living area, panoramic sea views, and a private jacuzzi.',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=1000',
    facilities: ['King Bed', 'Jacuzzi', 'Separate Living Room', 'Smart TV', 'Ocean View'],
    maxGuests: 3
  },
  {
    id: '3',
    name: 'Paradise Family Villa',
    type: RoomType.FAMILY,
    price: 4500000,
    description: 'Perfect for families. Two bedrooms, a private kitchenette, and direct beach access.',
    image: 'https://images.unsplash.com/photo-1544124499-58912cbddaad?auto=format&fit=crop&q=80&w=1000',
    facilities: ['2 Bedrooms', 'Kitchenette', 'Private Garden', 'Direct Beach Access', 'Free Wi-Fi'],
    maxGuests: 5
  },
  {
    id: '4',
    name: 'Tropical Garden Standard',
    type: RoomType.STANDARD,
    price: 850000,
    description: 'Nestled in our lush gardens, this room provides a peaceful retreat just steps away from the pool.',
    image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&q=80&w=1000',
    facilities: ['Queen Bed', 'Garden View', 'AC', 'Free Wi-Fi'],
    maxGuests: 2
  }
];

export const GALLERY_IMAGES = [
  'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1437719417032-8595fd9e9dc6?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1506929113670-b43118224371?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=600'
];
