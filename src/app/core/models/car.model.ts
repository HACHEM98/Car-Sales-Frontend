export enum FuelType {
  PETROL = 'PETROL',
  DIESEL = 'DIESEL',
  ELECTRIC = 'ELECTRIC',
  HYBRID = 'HYBRID',
  CNG = 'CNG'
}

export enum Transmission {
  MANUAL = 'MANUAL',
  AUTOMATIC = 'AUTOMATIC',
  CVT = 'CVT'
}

export enum Condition {
  NEW = 'NEW',
  USED = 'USED',
  CERTIFIED_PRE_OWNED = 'CERTIFIED_PRE_OWNED'
}

export interface Car {
  id: number;
  make: string;
  model: string;
  year: number;
  mileage: number;
  price: number;
  fuelType: FuelType;
  transmission: Transmission;
  condition: Condition;
  color: string;
  engineSize: string;
  description?: string;
  images: string[];
  sellerId: number;
  sellerName?: string;
  sellerEmail?: string;
  sellerPhone?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CarCreateRequest {
  make: string;
  model: string;
  year: number;
  mileage: number;
  price: number;
  fuelType: FuelType;
  transmission: Transmission;
  condition: Condition;
  color: string;
  engineSize: string;
  description?: string;
}

export interface CarFilter {
  make?: string;
  model?: string;
  minPrice?: number;
  maxPrice?: number;
  minYear?: number;
  maxYear?: number;
  maxMileage?: number;
  fuelType?: FuelType;
  transmission?: Transmission;
  condition?: Condition;
  search?: string;
  page?: number;
  size?: number;
}

export interface CarListResponse {
  content: Car[];
  totalElements: number;
  totalPages: number;
  currentPage: number;
  size: number;
}
