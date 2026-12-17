import { Component, signal, computed } from '@angular/core';
import { EventItem } from '../../event.model';
import { EventCardComponent } from '../event-card/event-card';
@Component({
  selector: 'app-event-list',
  standalone: true,
  imports: [EventCardComponent],
  templateUrl: './event-list.html',
styleUrl: './event-list.css'
})
export class EventListComponent {
  events = signal<EventItem[]>([
    { id: 1, title: 'TypeScript Workshop', category: 'Workshop', date: '2026-11-15', place: 'Campus Room A1', price: 0, imageUrl: 'assets/typescript.jpg', description: 'Introduction to TypeScript.' },
    { id: 2, title: 'AI Future Talk', category: 'Talk', date: '2026-11-20', place: 'Main Auditorium', price: 5, imageUrl: 'assets/ai.jpg', description: 'Panel discussion on AI trends.' },
    { id: 3, title: 'Campus Football Cup', category: 'Sport', date: '2026-11-25', place: 'Sports Field', price: 0, imageUrl: 'assets/football.jpg', description: 'Friendly student tournament.' },
    { id: 4, title: 'Angular Signals Lab', category: 'Workshop', date: '2026-12-02', place: 'Lab B2', price: 10, imageUrl: 'assets/angular.jpg', description: 'Deep dive into Angular Signals.' },
    { id: 5, title: 'Startup Pitch Night', category: 'Talk', date: '2026-12-08', place: 'Innovation Hub', price: 0, imageUrl: 'assets/pitch.jpg', description: 'Students pitch their ideas.' },
    { id: 6, title: 'Hackathon 2026', category: 'Competition', date: '2026-12-15', place: 'Main Hall', price: 15, imageUrl: 'assets/hackathon.jpg', description: '24-hour coding challenge.' }
  ]);

  categories = ['All', 'Workshop', 'Talk', 'Sport', 'Competition'];
  selectedCategory = signal<string>('All');
  favoriteIds = signal<number[]>([]);

  // Computed favorites count & filtered events
  favoritesCount = computed(() => this.favoriteIds().length);

  filteredEvents = computed(() => {
    const category = this.selectedCategory();
    if (category === 'All') return this.events();
    return this.events().filter(e => e.category === category);
  });

  selectCategory(cat: string) {
    this.selectedCategory.set(cat);
  }

  toggleFavorite(eventId: number) {
    this.favoriteIds.update(ids =>
      ids.includes(eventId)
        ? ids.filter(id => id !== eventId)
        : [...ids, eventId]
    );
  }

  isFavorite(eventId: number): boolean {
    return this.favoriteIds().includes(eventId);
  }
}