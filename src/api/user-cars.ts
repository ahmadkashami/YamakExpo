import { apiGet, apiPatch, apiPost } from './http-client';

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

export type UpdateMyCarRequest = {
  make?: string | null;
  model?: string | null;
  year?: string | null;
};

export type UpdateMyCarResponse = {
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

/** Authenticated partial update; send only changed editable fields. */
export function updateMyCar(id: number, payload: UpdateMyCarRequest): Promise<UpdateMyCarResponse> {
  return apiPatch<UpdateMyCarResponse, UpdateMyCarRequest>(`user-cars/${id}`, payload);
}
