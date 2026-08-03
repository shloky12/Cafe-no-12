export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: 'coffee' | 'breakfast' | 'brunch' | 'sandwiches' | 'salad' | 'cakes' | 'dog-menu';
  tags: ('Popular' | 'V' | 'VG' | 'GF' | 'Takeaway' | 'Chef Special')[];
  image: string;
  calories?: string;
}

export interface SpecialItem {
  id: string;
  day: string;
  title: string;
  description: string;
  price: string;
  category: string;
  badge?: string;
  image: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Interior' | 'Food' | 'Coffee' | 'Dogs of No 12';
  image: string;
  caption: string;
  aspect?: string;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  rating: number;
  comment: string;
  date: string;
  source: 'Google Review' | 'TripAdvisor' | 'Instagram';
  avatar?: string;
}

export interface TakeawayItem {
  item: MenuItem;
  quantity: number;
  notes?: string;
}
