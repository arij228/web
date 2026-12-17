export interface EventItem {
  id: number;
  title: string;
  category: string;
  date: string; // ISO string or Date
  place: string;
  price: number;
  imageUrl: string;
  description: string;
}