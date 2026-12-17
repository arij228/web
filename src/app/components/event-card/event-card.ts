import { Component, input, output } from '@angular/core';
import { DatePipe, CurrencyPipe, UpperCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { EventItem } from '../../event.model';

@Component({
  selector: 'app-event-card',
  standalone: true,
  imports: [DatePipe, CurrencyPipe, UpperCasePipe, RouterLink],
templateUrl: './event-card.html',
  styleUrl: './event-card.css'
})
export class EventCardComponent {
  event = input.required<EventItem>();
  isFavorite = input<boolean>(false);
  favoriteToggle = output<number>();

  onToggleFavorite() {
    this.favoriteToggle.emit(this.event().id);
  }
}