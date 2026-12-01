import { Injectable, signal } from '@angular/core';
import { Conference } from '../Models/conference';

@Injectable({
  providedIn: 'root',
})
export class Confservice {
  visible = signal(false);

  conferences: Conference[] = [
    {
      id: 1,
      title: 'Angular 21 Conference',
      description: 'Découverte des composants, du data-binding et des pipes.',
      date: new Date('2027-11-15'),
      place: 'Tunis',
      maxParticipants: 50,
      nbParticipants: 25,
    },
    {
      id: 2,
      title: 'Signals Workshop',
      description: 'Atelier pratique sur les Signals Angular.',
      date: new Date('2027-11-30'),
      place: 'Ariana',
      maxParticipants: 20,
      nbParticipants: 14,
    },
    {
      id: 3,
      title: 'Web Conference',
      description: 'Les dernières tendances du développement web.',
      date: new Date('2027-11-20'),
      place: 'Sousse',
      maxParticipants: 40,
      nbParticipants: 40,
    },
  ];

  getConferences(): Conference[] {
    return this.conferences;
  }

  updateConference(conference: Conference): void {
    const index = this.conferences.findIndex((c) => c.id === conference.id);
    if (index !== -1) {
      this.conferences[index] = conference;
    }
  }

  afficher(): void {
    this.visible.update((v) => !v);
  }
}
