import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';   // ✅ for *ngIf, *ngFor
import { FormsModule, NgForm } from '@angular/forms';  // ✅ for ngModel, ngForm
import { EventService, Event } from '../../services/event.service';

@Component({
  selector: 'app-add-event',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-event.component.html',
  styleUrls: ['./add-event.component.scss']
})
export class AddEventComponent {
  event: Event = { title: '', venue: '', date: '' };
  successMessage: string | null = null;
  errorMessage: string | null = null;
  isSubmitting = false;

  constructor(private eventService: EventService) {}

  onSubmit(form: NgForm) {
    if (form.invalid) return;

    this.isSubmitting = true;
    this.successMessage = null;
    this.errorMessage = null;

    this.eventService.addEvent(this.event).subscribe({
      next: (response) => {
        this.successMessage = `Event "${response.title}" added successfully!`;
        this.event = { title: '', venue: '', date: '' };
        form.resetForm();
        this.isSubmitting = false;
      },
      error: (err) => {
        this.errorMessage = 'Failed to save event. Please try again.';
        console.error(err);
        this.isSubmitting = false;
      }
    });
  }
}
