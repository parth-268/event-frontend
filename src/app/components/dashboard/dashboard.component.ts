import { Component, OnInit, signal } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { forkJoin } from 'rxjs';

import { EventService, Event } from '../../services/event.service';
import { GuestService, Guest } from '../../services/guest.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
    MatProgressSpinnerModule,
    DatePipe,
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit {
  eventCount = signal(0);
  guestCount = signal(0);
  upcomingEvents = signal<Event[]>([]);
  recentGuests = signal<Guest[]>([]);
  loading = signal(true);

  constructor(
    private eventService: EventService,
    private guestService: GuestService,
  ) {}

  ngOnInit(): void {
    this.loading.set(true);

    forkJoin({
      events: this.eventService.getEvents(),
      guests: this.guestService.getGuests(),
    }).subscribe(({ events, guests }) => {
      this.eventCount.set(events.length);
      this.guestCount.set(guests.length);

      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const upcoming = events
        .filter((event) => {
          const eventDate = new Date(event.date);
          eventDate.setHours(0, 0, 0, 0);
          return eventDate >= today;
        })
        .sort((a, b) => {
          const aDate = new Date(a.date);
          const bDate = new Date(b.date);
          aDate.setHours(0, 0, 0, 0);
          bDate.setHours(0, 0, 0, 0);
          return aDate.getTime() - bDate.getTime();
        })
        .slice(0, 3);
      this.upcomingEvents.set(upcoming);

      this.recentGuests.set(guests.slice(-3).reverse());

      this.loading.set(false);
    });
  }
}
