export enum PurchaseRequestStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  COMPLETED = 'COMPLETED'
}

export interface PurchaseRequest {
  id: number;
  carId: number;
  car?: {
    id: number;
    make: string;
    model: string;
    year: number;
    price: number;
    images: string[];
  };
  buyerId: number;
  buyerName?: string;
  buyerEmail?: string;
  sellerId: number;
  sellerName?: string;
  message?: string;
  status: PurchaseRequestStatus;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PurchaseRequestCreate {
  carId: number;
  message?: string;
}

export interface PurchaseRequestUpdate {
  status: PurchaseRequestStatus;
  notes?: string;
}
