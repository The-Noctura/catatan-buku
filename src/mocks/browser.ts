import { setupWorker } from 'msw/browser'
import { handlers } from './handlers'

// worker = pencegat request di browser
// .. handlers = keluarkan isi array satu per satu
export const worker = setupWorker(...handlers)
