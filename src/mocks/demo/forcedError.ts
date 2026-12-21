import { HttpResponse } from 'msw';
import type { IResponseEntity } from '../../types/api.types';
import { useDemoStore } from './demo.store';

const PESAN_ERROR: Record<400 | 401 | 500, string | string[]> = {
  400: ['title tidak boleh kosong', 'year harus berupa angka'],
  401: 'Sesi berakhir, silakan login kembali',
  500: 'Terjadi kesalahan pada server, silakan coba lagi',
};

export function forcedErrorResponse() {
  const { mode } = useDemoStore.getState();
  if (mode !== 400 && mode !== 401 && mode !== 500) return null;

  const body: IResponseEntity<never> = {
    code: mode,
    status: false,
    message: PESAN_ERROR[mode],
  };
  return HttpResponse.json(body, { status: mode });
}
