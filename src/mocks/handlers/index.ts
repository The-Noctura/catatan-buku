import { http, HttpResponse } from 'msw'

// handlers = daftar (array) aturan balasan mock
export const handlers = [
  // kalau ada get ke alamat berakhiran /uji, balas dengan JSON ini
  // * = bagian depan alamatnya bebas
  http.get('*/uji', () => {
    return HttpResponse.json({ code: 200, status: true, message: 'MSW jalan' })
  }),
]
