import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { AdminService } from '@core/services/admin.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule],
  template: `
    <div class="container" style="padding: 32px 16px;">
      <h1>Admin Dashboard</h1>
      <mat-card style="margin-top: 24px;">
        <mat-card-content>
          <p>Admin panel content goes here</p>
        </mat-card-content>
      </mat-card>
    </div>
  `
})
export class AdminDashboardComponent implements OnInit {
  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    // Load admin data
  }
}
