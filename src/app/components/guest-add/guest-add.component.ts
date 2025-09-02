import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Guest, GuestService } from '../../services/guest.service';

@Component({
  selector: 'app-guest-add',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './guest-add.component.html',
  styleUrls: ['./guest-add.component.scss']
})
export class GuestAddComponent {
  guest: Guest = { name: '', designation: '', email: '', rsvpStatus: 'Invited' };
  successMessage: string | null = null;
  errorMessage: string | null = null;
  isSubmitting = false;

  rsvpOptions = ['Invited', 'Confirmed', 'Declined'];

  constructor(private guestService: GuestService) {}

  onSubmit(form: NgForm) {
    if (form.invalid) return;

    this.isSubmitting = true;
    this.successMessage = null;
    this.errorMessage = null;

    this.guestService.addGuest(this.guest).subscribe({
      next: (response) => {
        this.successMessage = `Guest "${response.name}" added successfully!`;
        this.guest = { name: '', designation: '', email: '', rsvpStatus: 'Invited' }; // reset
        form.resetForm({ rsvpStatus: 'Invited' });
        this.isSubmitting = false;
      },
      error: (err) => {
        this.errorMessage = 'Failed to save guest. Please try again.';
        console.error(err);
        this.isSubmitting = false;
      }
    });
  }
}
