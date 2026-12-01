import { Component, inject, signal } from '@angular/core';
import { Confservice } from './Services/confservice';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { Navbar } from './components/navbar/navbar';
import { Profile } from './components/profile/profile';
import { FriendsList } from './components/friends-list/friends-list';
import { Notifications } from './components/notifications/notifications';
import { ConferenceList } from './conference-list/conference-list';
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    Header,
    Navbar,
    Profile,
    FriendsList,
    Notifications,
    ConferenceList,
    Footer,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected confService = inject(Confservice);
  protected readonly title = signal('Workshop1');
}
