export type Role = 'ADMIN' | 'FARMER' | 'BUYER';

export interface User {
  id: number;
  fullName: string;
  email: string;
  password?: string;
  role: Role;
  location?: string;
  phoneNumber?: string;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  baseCrop?: string;
  valueAddedType?: string;
  imageUrl?: string;
  pricePerUnit: number;
  availableQuantity: number;
  farmer: User;
}

export interface Order {
  id: number;
  buyer: User;
  product: Product;
  quantity: number;
  totalPrice: number;
  status: string;
  createdAt: string;
}
