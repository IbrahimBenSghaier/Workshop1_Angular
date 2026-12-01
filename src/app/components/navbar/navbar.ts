import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Confservice } from '../../Services/confservice';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  private confService = inject(Confservice);

  links = [
    { name: 'Accueil', path: '' },
    { name: 'Profil', path: 'profil' },
    { name: 'Conférences', path: 'conferences' },
    { name: 'Amis', path: 'amis' },
    { name: 'Notifications', path: 'notifications' },
    { name: 'Admin', path: 'admin' },
  ];

  get length(): number {
    return this.confService.getConferences().length;
  }
}
