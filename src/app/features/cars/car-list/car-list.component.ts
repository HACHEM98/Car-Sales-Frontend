import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Subject, takeUntil, debounceTime, distinctUntilChanged } from 'rxjs';
import { CarService } from '@core/services/car.service';
import { Car, CarFilter, CarListResponse } from '@core/models/car.model';
import { CarCardComponent } from '@shared/components/car-card/car-card.component';
import { CarFilterComponent } from '@shared/components/car-filter/car-filter.component';
import { PaginationComponent } from '@shared/components/pagination/pagination.component';
import { LoadingSpinnerComponent } from '@shared/components/loading-spinner/loading-spinner.component';
import { MatIconModule } from '@angular/material/icon';
import { PageEvent } from '@angular/material/paginator';
import { AuthService } from '@core/services/auth.service';

@Component({
  selector: 'app-car-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    CarCardComponent,
    CarFilterComponent,
    PaginationComponent,
    LoadingSpinnerComponent,
    MatIconModule
  ],
  templateUrl: './car-list.component.html',
  styleUrls: ['./car-list.component.scss']
})
export class CarListComponent implements OnInit, OnDestroy {
  cars: Car[] = [];
  loading = false;
  filter: CarFilter = { page: 0, size: 12 };
  totalItems = 0;
  currentPage = 0;
  pageSize = 12;
  private destroy$ = new Subject<void>();
  isAuthenticated = false;

  constructor(
    private carService: CarService,
    private authService: AuthService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.isAuthenticated = this.authService.isAuthenticated();
  }

  ngOnInit(): void {
    // Get search query from route
    this.route.queryParams.subscribe(params => {
      if (params['search']) {
        this.filter.search = params['search'];
      }
      this.loadCars();
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadCars(): void {
    this.loading = true;
    this.carService.getAllCars(this.filter).subscribe({
      next: (response: CarListResponse) => {
        this.cars = response.content || [];
        this.totalItems = response.totalElements || 0;
        this.currentPage = response.currentPage || 0;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading cars:', error);
        this.loading = false;
      }
    });
  }

  onFilterChange(filter: CarFilter): void {
    this.filter = { ...filter, page: 0, size: this.pageSize };
    this.currentPage = 0;
    this.loadCars();
  }

  onPageChange(event: PageEvent): void {
    this.currentPage = event.pageIndex;
    this.pageSize = event.pageSize;
    this.filter = { ...this.filter, page: this.currentPage, size: this.pageSize };
    this.loadCars();
  }

  onFavoriteToggle(car: Car): void {
    if (this.isAuthenticated) {
      // Toggle favorite logic would go here
      // For now, just reload the list
    } else {
      this.router.navigate(['/login']);
    }
  }

  onRequestPurchase(car: Car): void {
    if (this.isAuthenticated) {
      this.router.navigate(['/purchase-requests/new'], { 
        queryParams: { carId: car.id } 
      });
    } else {
      this.router.navigate(['/login']);
    }
  }
}
