import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CarService } from '@core/services/car.service';
import { Car } from '@core/models/car.model';
import { CarCardComponent } from '@shared/components/car-card/car-card.component';
import { LoadingSpinnerComponent } from '@shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [CommonModule, CarCardComponent, LoadingSpinnerComponent],
  template: `
    <div class="container" style="padding: 32px 16px;">
      <h1>My Favorites</h1>
      <app-loading-spinner *ngIf="loading"></app-loading-spinner>
      <div class="cars-grid" *ngIf="!loading && favorites.length > 0">
        <app-car-card *ngFor="let car of favorites" [car]="car"></app-car-card>
      </div>
      <p *ngIf="!loading && favorites.length === 0">No favorite cars yet.</p>
    </div>
  `,
  styles: [`
    .cars-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 24px;
      margin-top: 24px;
    }
  `]
})
export class FavoritesComponent implements OnInit {
  favorites: Car[] = [];
  loading = false;

  constructor(private carService: CarService) {}

  ngOnInit(): void {
    this.loadFavorites();
  }

  loadFavorites(): void {
    this.loading = true;
    this.carService.getFavorites().subscribe({
      next: (cars) => {
        this.favorites = cars;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading favorites:', error);
        this.loading = false;
      }
    });
  }
}
