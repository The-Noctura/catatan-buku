import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import type { ReactNode } from 'react'

// QueryClient = penyimpan hasil request (cache)
// Ditaruh diluar komponen supaya cache tidak hilang saat tampilan digambar ulang
const queryClient = new QueryClient()

// Provider = pembungkus agar semua komponen di dalamnya bisa memakai queryClient
// children = isi yang dibungkus
export function QueryProvider({ children }: { children: ReactNode }) {
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
}
