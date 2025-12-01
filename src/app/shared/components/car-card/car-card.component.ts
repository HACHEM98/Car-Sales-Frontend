import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
import { Car } from '@core/models/car.model';

@Component({
  selector: 'app-car-card',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    RouterModule
  ],
  templateUrl: './car-card.component.html',
  styleUrls: ['./car-card.component.scss']
})
export class CarCardComponent {
  @Input() car!: Car;
  @Input() showFavoriteButton = true;
  @Input() isFavorite = false;
  @Output() favoriteToggle = new EventEmitter<Car>();
  @Output() requestPurchase = new EventEmitter<Car>();

  onFavoriteToggle(event: Event): void {
    event.stopPropagation();
    this.favoriteToggle.emit(this.car);
  }

  onRequestPurchase(event: Event): void {
    event.stopPropagation();
    this.requestPurchase.emit(this.car);
  }

  getDefaultImage(): string {
    return this.car.images && this.car.images.length > 0
      ? this.car.images[0]
      : '/assets/images/no-car-image.png';
  }
}
