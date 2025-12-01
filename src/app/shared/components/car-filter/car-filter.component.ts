import { Component, EventEmitter, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatExpansionModule } from '@angular/material/expansion';
import { CarFilter, FuelType, Transmission, Condition } from '@core/models/car.model';

@Component({
  selector: 'app-car-filter',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatExpansionModule
  ],
  templateUrl: './car-filter.component.html',
  styleUrls: ['./car-filter.component.scss']
})
export class CarFilterComponent implements OnInit {
  @Output() filterChange = new EventEmitter<CarFilter>();

  filterForm!: FormGroup;
  
  fuelTypes = Object.values(FuelType);
  transmissions = Object.values(Transmission);
  conditions = Object.values(Condition);

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.filterForm = this.fb.group({
      search: [''],
      make: [''],
      model: [''],
      minPrice: [''],
      maxPrice: [''],
      minYear: [''],
      maxYear: [''],
      maxMileage: [''],
      fuelType: [''],
      transmission: [''],
      condition: ['']
    });

    this.filterForm.valueChanges.subscribe(() => {
      this.emitFilter();
    });
  }

  emitFilter(): void {
    const filter: CarFilter = {};
    
    Object.keys(this.filterForm.controls).forEach(key => {
      const value = this.filterForm.get(key)?.value;
      if (value !== null && value !== '' && value !== undefined) {
        if (['minPrice', 'maxPrice', 'minYear', 'maxYear', 'maxMileage'].includes(key)) {
          (filter as any)[key] = Number(value);
        } else {
          (filter as any)[key] = value;
        }
      }
    });

    this.filterChange.emit(filter);
  }

  clearFilters(): void {
    this.filterForm.reset();
  }
}
