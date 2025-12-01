import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_CONFIG } from '../config/api.config';
import { User, DealerInfo } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  constructor(private http: HttpClient) {}

  getProfile(): Observable<User> {
    return this.http.get<User>(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.USERS.PROFILE}`
    );
  }

  updateProfile(userData: Partial<User>): Observable<User> {
    return this.http.put<User>(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.USERS.UPDATE}`,
      userData
    );
  }

  uploadAvatar(file: File): Observable<string> {
    const formData = new FormData();
    formData.append('avatar', file);
    return this.http.post<string>(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.USERS.PROFILE}/avatar`,
      formData
    );
  }

  getDealerInfo(): Observable<DealerInfo> {
    return this.http.get<DealerInfo>(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.USERS.DEALER_INFO}`
    );
  }

  updateDealerInfo(dealerInfo: Partial<DealerInfo>): Observable<DealerInfo> {
    return this.http.put<DealerInfo>(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.USERS.DEALER_INFO}`,
      dealerInfo
    );
  }
}
