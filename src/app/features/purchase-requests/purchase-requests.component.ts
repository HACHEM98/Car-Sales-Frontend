import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { PurchaseService } from '@core/services/purchase.service';
import { PurchaseRequest, PurchaseRequestStatus } from '@core/models/purchase-request.model';

@Component({
  selector: 'app-purchase-requests',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatTableModule],
  template: `
    <div class="container" style="padding: 32px 16px;">
      <h1>Purchase Requests</h1>
      <mat-card style="margin-top: 24px;">
        <mat-card-content>
          <table mat-table [dataSource]="requests" class="full-width">
            <ng-container matColumnDef="car">
              <th mat-header-cell *matHeaderCellDef>Car</th>
              <td mat-cell *matCellDef="let request">
                {{ request.car?.make }} {{ request.car?.model }} ({{ request.car?.year }})
              </td>
            </ng-container>
            <ng-container matColumnDef="status">
              <th mat-header-cell *matHeaderCellDef>Status</th>
              <td mat-cell *matCellDef="let request">{{ request.status }}</td>
            </ng-container>
            <ng-container matColumnDef="date">
              <th mat-header-cell *matHeaderCellDef>Date</th>
              <td mat-cell *matCellDef="let request">{{ request.createdAt | date }}</td>
            </ng-container>
            <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
            <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
          </table>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .full-width {
      width: 100%;
    }
  `]
})
export class PurchaseRequestsComponent implements OnInit {
  requests: PurchaseRequest[] = [];
  displayedColumns = ['car', 'status', 'date'];

  constructor(private purchaseService: PurchaseService) {}

  ngOnInit(): void {
    this.loadRequests();
  }

  loadRequests(): void {
    this.purchaseService.getMyRequests().subscribe({
      next: (requests) => {
        this.requests = requests;
      }
    });
  }
}
