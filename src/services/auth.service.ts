import { api } from './http/axiosInstance';
import type { IResponseEntity } from '../types/api.types';
import type { LoginData, LoginPayload } from '../features/auth/types/auth.types';

export async function login(payload: LoginPayload): Promise<IResponseEntity<LoginData>> {
  const response = await api.post<IResponseEntity<LoginData>>('/auth/login', payload);

  return response.data;
}
