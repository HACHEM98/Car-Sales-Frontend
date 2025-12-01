import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { CarService } from '@core/services/car.service';
import { Car } from '@core/models/car.model';
import { CarCardComponent } from '@shared/components/car-card/car-card.component';
import { LoadingSpinnerComponent } from '@shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    CarCardComponent,
    LoadingSpinnerComponent
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  featuredCars: Car[] = [];
  loading = false;
  searchQuery = '';

  constructor(private carService: CarService) {}

  ngOnInit(): void {
    this.loadFeaturedCars();
  }

  loadFeaturedCars(): void {
    this.loading = true;
    this.carService.getAllCars({ page: 0, size: 6 }).subscribe({
      next: (response) => {
        this.featuredCars = response.content || [];
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading featured cars:', error);
        this.loading = false;
      }
    });
  }

  onSearch(): void {
    if (this.searchQuery.trim()) {
      // Navigate to cars page with search query
      window.location.href = `/cars?search=${encodeURIComponent(this.searchQuery)}`;
    }
  }
}
