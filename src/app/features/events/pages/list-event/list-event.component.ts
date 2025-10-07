import { Component } from '@angular/core';

import { Event } from '../../../../models/event';
@Component({
  selector: 'app-list-event',
  templateUrl: './list-event.component.html',
  styleUrl: './list-event.component.css',
})
export class ListEventComponent {
    searchTerm = '';
  events: Event[] = [
    {
      id: 1,
      titre: 'Angular Conference 2025',
      description: 'Learn the latest in Angular 18!',
      date: new Date('2025-06-15'),
      lieu: 'San Francisco, CA',
      prix: 299,
      organisateurId: 101,
      imageUrl: 'download.png',
      nbrplaces: 500,
      nbrLike: 124,
    },
    {
      id: 2,
      titre: 'React Summit',
      description: 'The biggest React event of the year.',
      date: new Date('2025-07-22'),
      lieu: 'New York, NY',
      prix: 349,
      organisateurId: 102,
      imageUrl: 'react.png',
      nbrplaces: 800,
      nbrLike: 301,
    },
    {
      id: 3,
      titre: 'Vue Fest',
      description: 'Celebrating Vue 5 and beyond!',
      date: new Date('2025-10-10'),
      lieu: 'Austin, TX',
      prix: 199,
      organisateurId: 103,
      imageUrl: 'vuejs.png',
      nbrplaces: 300,
      nbrLike: 89,
    },
  ];
  likeEvent(event: Event) {
    event.nbrLike += 1;
  }

  isEventExpired(event: Event): boolean {
    const today = new Date();
    return event.date < today;
  }
    get filteredEvents(): Event[] {
    if (!this.searchTerm.trim()) {
      return this.events; // Si vide, afficher tout
    }

    const term = this.searchTerm.toLowerCase();

    return this.events.filter(event =>
      event.titre.toLowerCase().includes(term) ||
      event.lieu.toLowerCase().includes(term)
    );
  }
}
