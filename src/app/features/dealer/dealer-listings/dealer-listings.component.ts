import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { CarService } from '@core/services/car.service';
import { Car } from '@core/models/car.model';
import { CarCardComponent } from '@shared/components/car-card/car-card.component';

@Component({
  selector: 'app-dealer-listings',
  standalone: true,
  imports: [CommonModule, RouterModule, MatButtonModule, MatCardModule, CarCardComponent],
  template: `
    <div class="container" style="padding: 32px 16px;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
        <h1>My Listings</h1>
        <button mat-raised-button color="primary" routerLink="/dealer/listings/new">
          Add New Listing
        </button>
      </div>
      <div class="cars-grid" *ngIf="cars.length > 0">
        <app-car-card *ngFor="let car of cars" [car]="car"></app-car-card>
      </div>
      <p *ngIf="cars.length === 0">No listings yet. Create your first listing!</p>
    </div>
  `,
  styles: [`
    .cars-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 24px;
    }
  `]
})
export class DealerListingsComponent implements OnInit {
  cars: Car[] = [];

  constructor(private carService: CarService) {}

  ngOnInit(): void {
    this.loadListings();
  }

  loadListings(): void {
    this.carService.getMyListings().subscribe({
      next: (cars) => {
        this.cars = cars;
      }
    });
  }
}
