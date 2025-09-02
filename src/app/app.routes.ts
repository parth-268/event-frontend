import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LayoutComponent } from './components/layout/layout.component';
import { EventListComponent } from './components/event-list/event-list.component';
import { AddEventComponent } from './components/add-event/add-event.component';
import { GuestListComponent } from './components/guest-list/guest-list.component';
import { GuestAddComponent } from './components/guest-add/guest-add.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
// import { EditEventComponent } from './components/edit-event/edit-event.component';
// import { EditGuestComponent } from './components/edit-guest/edit-guest.component';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'events', component: EventListComponent },
      { path: 'add-event', component: AddEventComponent },
      // { path: 'events/edit/:id', component: EditEventComponent },
      { path: 'guests', component: GuestListComponent },
      { path: 'add-guest', component: GuestAddComponent },
      // { path: 'guests/edit/:id', component: EditGuestComponent },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
