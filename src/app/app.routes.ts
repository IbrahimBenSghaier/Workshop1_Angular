import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Profile } from './components/profile/profile';
import { FriendsList } from './components/friends-list/friends-list';
import { Notifications } from './components/notifications/notifications';
import { Admin } from './components/admin/admin';
import { ErrorPage } from './components/error-page/error-page';
import { ConferenceList } from './conference-list/conference-list';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'profil', component: Profile },
  { path: 'conferences', component: ConferenceList },
  { path: 'amis', component: FriendsList },
  { path: 'notifications', component: Notifications },
  { path: 'admin', component: Admin },
  { path: '**', component: ErrorPage },
];
