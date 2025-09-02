import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { EventService, Event } from '../../services/event.service';

@Component({
  selector: 'app-add-event',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatIconModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './add-event.component.html',
  styleUrls: ['./add-event.component.scss'],
})
export class AddEventComponent {
  event: Event = { title: '', venue: '', date: '', description: '', time: '' };
  successMessage: string | null = null;
  errorMessage: string | null = null;
  isSubmitting = false;
  minDate: Date;

  constructor(
    private eventService: EventService,
    private router: Router,
  ) {
    this.minDate = new Date();
  }

  onSubmit(form: NgForm) {
    if (form.invalid) {
      return;
    }

    this.isSubmitting = true;
    this.successMessage = null;
    this.errorMessage = null;

    // Combine date and time
    const eventDateTime = new Date(this.event.date);
    if (this.event.time) {
      const [hours, minutes] = this.event.time.split(':');
      eventDateTime.setHours(parseInt(hours, 10));
      eventDateTime.setMinutes(parseInt(minutes, 10));
    }

    const eventToSave: Event = {
      ...this.event,
      date: eventDateTime.toISOString(),
    };

    this.eventService.addEvent(eventToSave).subscribe({
      next: (response) => {
        this.successMessage = `Event "${response.title}" added successfully!`;
        setTimeout(() => this.router.navigate(['/events']), 2000);
      },
      error: (err) => {
        this.errorMessage = 'Failed to save event. Please try again.';
        console.error(err);
        this.isSubmitting = false;
      },
    });
  }
}
