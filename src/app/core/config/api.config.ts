import { environment } from '../../../environments/environment';

export const API_CONFIG = {
  BASE_URL: environment.apiUrl,
  ENDPOINTS: {
    AUTH: {
      LOGIN: '/auth/login',
      REGISTER: '/auth/register',
      REFRESH: '/auth/refresh',
      LOGOUT: '/auth/logout',
      ME: '/auth/me'
    },
    USERS: {
      BASE: '/users',
      PROFILE: '/users/profile',
      UPDATE: '/users/profile',
      DEALER_INFO: '/users/dealer-info'
    },
    CARS: {
      BASE: '/cars',
      SEARCH: '/cars/search',
      BY_ID: (id: number) => `/cars/${id}`,
      BY_SELLER: (sellerId: number) => `/cars/seller/${sellerId}`,
      FAVORITES: '/cars/favorites',
      ADD_FAVORITE: (carId: number) => `/cars/${carId}/favorite`,
      REMOVE_FAVORITE: (carId: number) => `/cars/${carId}/favorite`
    },
    PURCHASE: {
      BASE: '/purchase-requests',
      BY_ID: (id: number) => `/purchase-requests/${id}`,
      BY_BUYER: '/purchase-requests/buyer',
      BY_SELLER: '/purchase-requests/seller'
    },
    ADMIN: {
      USERS: '/admin/users',
      DEALERS: '/admin/dealers',
      APPROVE_DEALER: (id: number) => `/admin/dealers/${id}/approve`,
      BAN_USER: (id: number) => `/admin/users/${id}/ban`,
      UNBAN_USER: (id: number) => `/admin/users/${id}/unban`,
      DELETE_CAR: (id: number) => `/admin/cars/${id}`,
      STATS: '/admin/stats'
    }
  }
};

export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'access_token',
  REFRESH_TOKEN: 'refresh_token',
  USER: 'user'
};