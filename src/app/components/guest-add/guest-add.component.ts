import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { Guest, GuestService } from '../../services/guest.service';
import { Event, EventService } from '../../services/event.service';

@Component({
  selector: 'app-guest-add',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatIconModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './guest-add.component.html',
  styleUrls: ['./guest-add.component.scss'],
})
export class GuestAddComponent implements OnInit {
  guest: Guest = { name: '', designation: '', email: '', rsvpStatus: 'Invited', eventId: null };
  events: Event[] = [];
  isLoadingEvents = true;
  isSubmitting = false;
  successMessage: string | null = null;
  errorMessage: string | null = null;

  rsvpOptions = ['Invited', 'Confirmed', 'Declined'];

  constructor(
    private guestService: GuestService,
    private eventService: EventService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.eventService.getEvents().subscribe({
      next: (data) => {
        this.events = data;
        this.isLoadingEvents = false;
      },
      error: (err) => {
        console.error('Failed to load events', err);
        this.errorMessage = 'Could not load events. Please try again later.';
        this.isLoadingEvents = false;
      },
    });
  }

  onSubmit(form: NgForm) {
    if (form.invalid) {
      return;
    }

    this.isSubmitting = true;
    this.successMessage = null;
    this.errorMessage = null;

    this.guestService.addGuest(this.guest).subscribe({
      next: (response) => {
        this.successMessage = `Guest "${response.name}" added successfully!`;
        setTimeout(() => this.router.navigate(['/guests']), 2000);
      },
      error: (err) => {
        this.errorMessage = 'Failed to save guest. Please try again.';
        console.error(err);
        this.isSubmitting = false;
      },
    });
  }
}
