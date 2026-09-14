export interface ResponseDto<T> {
  statusCode: number;
  message: string;
  data: T;
  error?: string | null;
  timestamp: number;
}

export interface PageInfo {
  size: number;
  number: number;
  totalElements: number;
  totalPages: number;
}

export interface PagedResult<T> {
  content: T[];
  page: PageInfo;
}

export interface CategoryResponse {
  id: number;
  name: string;
  order: number;
  description: string;
  imageId: number;
  orderBy: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  imageUrl: string;
  numberOfItems: number;
}

export interface GarlandResponse {
  id: number;
  name: string;
  productCode: string;
  price: number;
  description: string;
  orderBy: number;
  categoryId: number;
  imageId: number;
  isAvailable: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  materials: string[];
  imageUrl: string;
}

export interface CompanyKpiResponse {
  kpiValue: string;
  kpiLabel: string;
}

export interface CompanyResponse {
  id: number;
  name: string;
  description: string;
  shortDescription: string;
  imageId: number;
  address: string;
  phoneNumber: string;
  emailId: string;
  whatsapp: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  heroTitle: string;
  kpis: CompanyKpiResponse[];
  imageUrl: string;
}
