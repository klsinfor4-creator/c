
export enum RoomType {
  DELUXE = 'Deluxe Ocean View',
  SUITE = 'Executive Suite',
  FAMILY = 'Family Villa',
  STANDARD = 'Garden Standard'
}

export interface Room {
  id: string;
  name: string;
  type: RoomType;
  price: number;
  description: string;
  image: string;
  facilities: string[];
  maxGuests: number;
}

export interface Reservation {
  id: string;
  roomId: string;
  checkIn: string;
  checkOut: string;
  guestName: string;
  guestEmail: string;
  totalPrice: number;
}
