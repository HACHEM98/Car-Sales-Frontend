import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-image-carousel',
  standalone: true,
  imports: [CommonModule, MatIconModule, MatButtonModule],
  templateUrl: './image-carousel.component.html',
  styleUrls: ['./image-carousel.component.scss']
})
export class ImageCarouselComponent implements OnChanges {
  @Input() images: string[] = [];
  @Input() height = '400px';
  
  currentIndex = 0;
  displayImages: string[] = [];

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['images']) {
      this.displayImages = this.images.length > 0 
        ? this.images 
        : ['/assets/images/no-car-image.png'];
      this.currentIndex = 0;
    }
  }

  nextImage(): void {
    this.currentIndex = (this.currentIndex + 1) % this.displayImages.length;
  }

  prevImage(): void {
    this.currentIndex = 
      this.currentIndex === 0 
        ? this.displayImages.length - 1 
        : this.currentIndex - 1;
  }

  goToImage(index: number): void {
    this.currentIndex = index;
  }
}
