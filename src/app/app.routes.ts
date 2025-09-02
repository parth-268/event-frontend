import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LayoutComponent } from './components/layout/layout.component';
import { EventListComponent } from './components/event-list/event-list.component';
import { AddEventComponent } from './components/add-event/add-event.component';
import { GuestListComponent } from './components/guest-list/guest-list.component';
import { LandingPageComponent } from './components/landing-page/landing-page.component';
// import { AddGuestComponent } from './components/add-guest/add-guest.component';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', component: LandingPageComponent }, // default route
      { path: 'events', component: EventListComponent },
      { path: 'add-event', component: AddEventComponent },
      { path: 'guests', component: GuestListComponent },
      // { path: 'guests/add', component: AddGuestComponent },
      // future: budget, schedule...
    ],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
