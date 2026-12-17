import { Routes } from '@angular/router';
import { EventListComponent } from './components/event-list/event-list';
import { EventDetailsComponent } from './components/event-details/event-details';
import { NotFound } from './components/not-found/not-found';

export const routes: Routes = [
  { path: '', redirectTo: 'events', pathMatch: 'full' },
  { path: 'events', component: EventListComponent },
  { path: 'events/:id', component: EventDetailsComponent },
  {
    path: 'about',
    loadComponent: () =>
      import('./components/about/about').then(m => m.About)
  },
  { path: '**', component: NotFound }
];