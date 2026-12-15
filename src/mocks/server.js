import { setupServer } from 'msw/node'
import { handlers } from './handlers.js'

// Servidor de MSW para el entorno de pruebas (Jest).
export const server = setupServer(...handlers)
