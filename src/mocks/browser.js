import { setupWorker } from 'msw/browser'
import { handlers } from './handlers.js'

// Service worker de MSW para el entorno de navegador (desarrollo y Cypress).
export const worker = setupWorker(...handlers)
