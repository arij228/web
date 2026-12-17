import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DatePipe, CurrencyPipe } from '@angular/common';
import { EventItem } from '../../event.model';

@Component({
  selector: 'app-event-details',
  standalone: true,
  imports: [RouterLink, DatePipe, CurrencyPipe],
  templateUrl: './event-details.html',
styleUrl: './event-details.css'
})
export class EventDetailsComponent {
  private route = inject(ActivatedRoute);
  event = signal<EventItem | undefined>(undefined);

 
}