import { Component, inject } from '@angular/core';
import { Confservice } from '../../Services/confservice';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  protected confService = inject(Confservice);

  links = [
    { name: 'Accueil' },
    { name: 'Profil' },
    { name: 'Conférences' },
    { name: 'Amis' },
    { name: 'Notifications' },
    { name: 'Admin' },
  ];
}
