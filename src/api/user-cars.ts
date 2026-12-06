import { apiDelete, apiGet, apiPost } from './http-client';

export type MyCar = {
  id: number;
  _id: string;
  make: string | null;
  model: string | null;
  userId: string;
  year: string | null;
  type: string;
  status: string;
  createdAt: string | null;
  updatedAt: string | null;
};

export type MyCarsResponse = {
  success: boolean;
  message: string;
  data: MyCar[];
  errors: null;
};

export type CreateMyCarRequest = {
  make?: string | null;
  model?: string | null;
  year?: string | null;
  type?: string | null;
  status?: string | null;
};

export type CreateMyCarResponse = {
  success: true;
  message: string;
  data: MyCar;
  errors: null;
};

export type DeleteMyCarResponse = {
  success: true;
  message: string;
  data: MyCar;
  errors: null;
};

/** Authenticated GET /api/mobile/v1/user-cars; data is an array, not a paged list. */
export function getMyCars(): Promise<MyCarsResponse> {
  return apiGet<MyCarsResponse>('user-cars');
}

/** Authenticated POST /api/mobile/v1/user-cars; omitted fields retain server defaults. */
export function createMyCar(payload: CreateMyCarRequest): Promise<CreateMyCarResponse> {
  return apiPost<CreateMyCarResponse, CreateMyCarRequest>('user-cars', payload);
}

/** Authenticated DELETE /api/mobile/v1/user-cars/{id}; no request body or owner field. */
export function deleteMyCar(id: number): Promise<DeleteMyCarResponse> {
  return apiDelete<DeleteMyCarResponse>(`user-cars/${id}`);
}
