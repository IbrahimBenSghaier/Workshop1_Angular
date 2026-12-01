import { Component, inject } from '@angular/core';
import { DatePipe, NgClass, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Conference } from '../Models/conference';
import { Confservice } from '../Services/confservice';
import { ConferenceDetails } from './conference-details/conference-details';

@Component({
  selector: 'app-conference-list',
  imports: [DatePipe, UpperCasePipe, NgClass, FormsModule, ConferenceDetails],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {
  private confService = inject(Confservice);

  searchTerm = '';
  selectedId?: number;

  get selectedConference(): Conference | undefined {
    return this.confService
      .getConferences()
      .find((c) => c.id === this.selectedId);
  }

  get upcomingConferences(): Conference[] {
    const today = new Date();
    return this.confService
      .getConferences()
      .filter(
        (c) =>
          c.date >= today &&
          c.title.toLowerCase().includes(this.searchTerm.toLowerCase()),
      );
  }

  inscrire(conference: Conference): void {
    if (conference.nbParticipants < conference.maxParticipants) {
      this.confService.updateConference({
        ...conference,
        nbParticipants: conference.nbParticipants + 1,
      });
    }
  }
}
