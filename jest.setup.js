// Configuracion que corre despues de instalar el entorno de pruebas.
import '@testing-library/jest-dom'
import { server } from './src/mocks/server.js'

// Levanta el servidor de mocks de MSW durante toda la suite de pruebas.
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }))
afterEach(() => server.resetHandlers())
afterAll(() => server.close())
