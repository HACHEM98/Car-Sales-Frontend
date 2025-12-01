import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { CarService } from '@core/services/car.service';
import { FuelType, Transmission, Condition } from '@core/models/car.model';

@Component({
  selector: 'app-car-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule
  ],
  template: `
    <div class="container" style="padding: 32px 16px;">
      <h1>{{ isEdit ? 'Edit Car' : 'Add New Car' }}</h1>
      <mat-card style="max-width: 800px; margin-top: 24px;">
        <mat-card-content>
          <form [formGroup]="carForm" (ngSubmit)="onSubmit()">
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
              <mat-form-field appearance="outline">
                <mat-label>Make</mat-label>
                <input matInput formControlName="make" required>
              </mat-form-field>
              <mat-form-field appearance="outline">
                <mat-label>Model</mat-label>
                <input matInput formControlName="model" required>
              </mat-form-field>
            </div>
            <button mat-raised-button color="primary" type="submit">Save</button>
          </form>
        </mat-card-content>
      </mat-card>
    </div>
  `
})
export class CarFormComponent implements OnInit {
  carForm!: FormGroup;
  isEdit = false;
  fuelTypes = Object.values(FuelType);
  transmissions = Object.values(Transmission);
  conditions = Object.values(Condition);

  constructor(
    private fb: FormBuilder,
    private carService: CarService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.carForm = this.fb.group({
      make: ['', Validators.required],
      model: ['', Validators.required],
      year: ['', Validators.required],
      mileage: ['', Validators.required],
      price: ['', Validators.required],
      fuelType: ['', Validators.required],
      transmission: ['', Validators.required],
      condition: ['', Validators.required],
      color: ['', Validators.required],
      engineSize: [''],
      description: ['']
    });

    const carId = this.route.snapshot.paramMap.get('id');
    if (carId) {
      this.isEdit = true;
      // Load car data for editing
    }
  }

  onSubmit(): void {
    if (this.carForm.valid) {
      if (this.isEdit) {
        // Update car
      } else {
        this.carService.createCar(this.carForm.value).subscribe({
          next: () => {
            this.router.navigate(['/dealer/listings']);
          }
        });
      }
    }
  }
}
