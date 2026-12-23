import axios from 'axios'

// Ambil alamat dari env
// ?? digunakan untuk pengaman jika env undefined
const baseURL = import.meta.env.VITE_API_BASE_URL ?? 'https://localhost:5173'

export const api = axios.create({
  baseURL,
  timeout: 10000,
})
