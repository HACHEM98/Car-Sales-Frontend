import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { CarService } from '@core/services/car.service';
import { AuthService } from '@core/services/auth.service';
import { Car } from '@core/models/car.model';
import { ImageCarouselComponent } from '@shared/components/image-carousel/image-carousel.component';
import { LoadingSpinnerComponent } from '@shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-car-detail',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatChipsModule,
    MatDividerModule,
    ImageCarouselComponent,
    LoadingSpinnerComponent
  ],
  templateUrl: './car-detail.component.html',
  styleUrls: ['./car-detail.component.scss']
})
export class CarDetailComponent implements OnInit {
  car: Car | null = null;
  loading = false;
  isFavorite = false;
  isAuthenticated = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private carService: CarService,
    private authService: AuthService
  ) {
    this.isAuthenticated = this.authService.isAuthenticated();
  }

  ngOnInit(): void {
    const carId = this.route.snapshot.paramMap.get('id');
    if (carId) {
      this.loadCar(+carId);
      if (this.isAuthenticated) {
        this.checkFavorite(+carId);
      }
    }
  }

  loadCar(id: number): void {
    this.loading = true;
    this.carService.getCarById(id).subscribe({
      next: (car) => {
        this.car = car;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading car:', error);
        this.loading = false;
        this.router.navigate(['/cars']);
      }
    });
  }

  checkFavorite(carId: number): void {
    // Check if car is in favorites
    // Implementation depends on backend API
  }

  toggleFavorite(): void {
    if (!this.car) return;

    if (!this.isAuthenticated) {
      this.router.navigate(['/login']);
      return;
    }

    if (this.isFavorite) {
      this.carService.removeFromFavorites(this.car.id).subscribe({
        next: () => {
          this.isFavorite = false;
        },
        error: (error) => {
          console.error('Error removing favorite:', error);
        }
      });
    } else {
      this.carService.addToFavorites(this.car.id).subscribe({
        next: () => {
          this.isFavorite = true;
        },
        error: (error) => {
          console.error('Error adding favorite:', error);
        }
      });
    }
  }

  requestPurchase(): void {
    if (!this.car) return;

    if (!this.isAuthenticated) {
      this.router.navigate(['/login']);
      return;
    }

    this.router.navigate(['/purchase-requests/new'], {
      queryParams: { carId: this.car.id }
    });
  }
}
