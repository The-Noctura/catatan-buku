import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { QueryProvider } from './app/providers/QueryProvider.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* queryprovider membungkus app agar semua halaman bisa memakai tanstack query */}
    <QueryProvider>
      <App />
    </QueryProvider>
  </StrictMode>,
)
