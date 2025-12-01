import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_CONFIG } from '../config/api.config';
import { User, DealerInfo } from '../models/user.model';
import { Car } from '../models/car.model';

export interface AdminStats {
  totalUsers: number;
  totalDealers: number;
  totalCars: number;
  totalRequests: number;
  pendingDealers: number;
}

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  constructor(private http: HttpClient) {}

  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.ADMIN.USERS}`
    );
  }

  getPendingDealers(): Observable<User[]> {
    return this.http.get<User[]>(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.ADMIN.DEALERS}?status=pending`
    );
  }

  approveDealer(dealerId: number): Observable<void> {
    return this.http.post<void>(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.ADMIN.APPROVE_DEALER(dealerId)}`,
      {}
    );
  }

  banUser(userId: number): Observable<void> {
    return this.http.post<void>(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.ADMIN.BAN_USER(userId)}`,
      {}
    );
  }

  unbanUser(userId: number): Observable<void> {
    return this.http.post<void>(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.ADMIN.UNBAN_USER(userId)}`,
      {}
    );
  }

  deleteCar(carId: number): Observable<void> {
    return this.http.delete<void>(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.ADMIN.DELETE_CAR(carId)}`
    );
  }

  getStats(): Observable<AdminStats> {
    return this.http.get<AdminStats>(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.ADMIN.STATS}`
    );
  }
}
