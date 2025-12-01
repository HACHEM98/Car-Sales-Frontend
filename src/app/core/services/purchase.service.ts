import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_CONFIG } from '../config/api.config';
import {
  PurchaseRequest,
  PurchaseRequestCreate,
  PurchaseRequestUpdate
} from '../models/purchase-request.model';

@Injectable({
  providedIn: 'root'
})
export class PurchaseService {
  constructor(private http: HttpClient) {}

  createRequest(request: PurchaseRequestCreate): Observable<PurchaseRequest> {
    return this.http.post<PurchaseRequest>(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.PURCHASE.BASE}`,
      request
    );
  }

  getRequestById(id: number): Observable<PurchaseRequest> {
    return this.http.get<PurchaseRequest>(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.PURCHASE.BY_ID(id)}`
    );
  }

  getMyRequests(): Observable<PurchaseRequest[]> {
    return this.http.get<PurchaseRequest[]>(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.PURCHASE.BY_BUYER}`
    );
  }

  getSellerRequests(): Observable<PurchaseRequest[]> {
    return this.http.get<PurchaseRequest[]>(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.PURCHASE.BY_SELLER}`
    );
  }

  updateRequest(id: number, update: PurchaseRequestUpdate): Observable<PurchaseRequest> {
    return this.http.put<PurchaseRequest>(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.PURCHASE.BY_ID(id)}`,
      update
    );
  }

  deleteRequest(id: number): Observable<void> {
    return this.http.delete<void>(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.PURCHASE.BY_ID(id)}`
    );
  }
}
