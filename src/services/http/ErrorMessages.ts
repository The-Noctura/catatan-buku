import axios from 'axios';
import type { IResponseEntity } from '../../types/api.types';

export function getErrorMessages(error: unknown): string[] {
  if (axios.isAxiosError<IResponseEntity<never>>(error)) {
    if (!error.response) return ['Tidak dapat terhubung ke server'];

    const message = error.response.data?.message;
    if (Array.isArray(message) && message.length > 0) return message;
    if (typeof message === 'string' && message !== '') return [message];
  }
  return ['Terjadi kesalahan'];
}
