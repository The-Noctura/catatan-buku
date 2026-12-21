import { delay, http, HttpResponse } from 'msw';
import type { IResponseEntity } from '../../types/api.types';
import { forcedErrorResponse } from '../demo/forcedError';
import type { LoginData, LoginPayload } from '../../features/auth/types/auth.types';

// akun karangan untuk latihan, ganti kalau akun uji dari lead sudah ada
const AKUN_UJI: LoginPayload = { email: 'uji@contoh.com', password: 'rahasia123' };

export const authHandlers = [
  // http.post = aturan untuk request post ke /auth/login
  // <never, LoginPayLoad> = tidak ada parameter di alamat, isi body berbentuk LoginPayLoad
  http.post<never, LoginPayload>('*/auth/login', async ({ request }) => {
    await delay(1000);

    const gagalDemo = forcedErrorResponse();
    if (gagalDemo) return gagalDemo;

    // request.json() = membaca body yang dikirim
    const { email, password } = await request.json();

    // !== artinya tidak sama, || artinya atau
    if (email !== AKUN_UJI.email || password !== AKUN_UJI.password) {
      // never = response ini memang tidak punya data
      const gagal: IResponseEntity<never> = {
        code: 401,
        status: false,
        message: 'Email atau password salah',
      };
      // status = kode HTTP asli, supaya axios menganggapnya gagal
      return HttpResponse.json(gagal, { status: 401 });
    }

    const sukses: IResponseEntity<LoginData> = {
      code: 200,
      status: true,
      message: 'Berhasil',
      data: { accessToken: 'token-palsu-123' }, // tiket masuk tiruan
    };
    return HttpResponse.json(sukses);
  }),
];
