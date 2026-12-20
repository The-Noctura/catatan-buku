import axios from 'axios';
import type { IResponseEntity } from '../../types/api.types';

export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError<IResponseEntity<never>>(error)) {
    const message = error.response?.data?.message;
    if (Array.isArray(message)) return message.join(', ');
    if (message) return message;
  }
  return 'Terjadi kesalahan';
}
