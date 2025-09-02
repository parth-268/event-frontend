import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { GuestService } from '../../services/guest.service';

@Component({
  selector: 'app-guest-list',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatProgressSpinnerModule],
  templateUrl: './guest-list.component.html',
  styleUrls: ['./guest-list.component.scss'],
})
export class GuestListComponent implements OnInit {
  guests: any[] = [];
  displayedColumns: string[] = ['id', 'name', 'email', 'phone']; // table headers
  loading = true;

  constructor(private guestService: GuestService) {}

  ngOnInit() {
    this.guestService.getGuests().subscribe({
      next: (data) => {
        this.guests = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading guests', err);
        this.loading = false;
      },
    });
  }
}
