import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_CONFIG } from '../config/api.config';
import { Car, CarCreateRequest, CarFilter, CarListResponse } from '../models/car.model';

@Injectable({
  providedIn: 'root'
})
export class CarService {
  constructor(private http: HttpClient) {}

  getAllCars(filter?: CarFilter): Observable<CarListResponse> {
    let params = new HttpParams();
    if (filter) {
      Object.keys(filter).forEach(key => {
        const value = filter[key as keyof CarFilter];
        if (value !== undefined && value !== null && value !== '') {
          params = params.append(key, value.toString());
        }
      });
    }
    return this.http.get<CarListResponse>(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.CARS.SEARCH}`,
      { params }
    );
  }

  getCarById(id: number): Observable<Car> {
    return this.http.get<Car>(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.CARS.BY_ID(id)}`
    );
  }

  createCar(car: CarCreateRequest): Observable<Car> {
    return this.http.post<Car>(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.CARS.BASE}`,
      car
    );
  }

  updateCar(id: number, car: Partial<CarCreateRequest>): Observable<Car> {
    return this.http.put<Car>(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.CARS.BY_ID(id)}`,
      car
    );
  }

  deleteCar(id: number): Observable<void> {
    return this.http.delete<void>(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.CARS.BY_ID(id)}`
    );
  }

  getCarsBySeller(sellerId: number): Observable<Car[]> {
    return this.http.get<Car[]>(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.CARS.BY_SELLER(sellerId)}`
    );
  }

  getMyListings(): Observable<Car[]> {
    return this.http.get<Car[]>(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.CARS.BY_SELLER(0)}`
    );
  }

  uploadCarImages(carId: number, images: File[]): Observable<string[]> {
    const formData = new FormData();
    images.forEach(image => {
      formData.append('images', image);
    });
    return this.http.post<string[]>(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.CARS.BY_ID(carId)}/images`,
      formData
    );
  }

  getFavorites(): Observable<Car[]> {
    return this.http.get<Car[]>(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.CARS.FAVORITES}`
    );
  }

  addToFavorites(carId: number): Observable<void> {
    return this.http.post<void>(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.CARS.ADD_FAVORITE(carId)}`,
      {}
    );
  }

  removeFromFavorites(carId: number): Observable<void> {
    return this.http.delete<void>(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.CARS.REMOVE_FAVORITE(carId)}`
    );
  }
}
