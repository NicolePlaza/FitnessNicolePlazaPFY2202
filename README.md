# FitTrack — App de seguimiento de entrenamientos

Aplicación en **React** donde el usuario puede ver una lista de entrenamientos
y consultar el detalle de cada uno. Los datos se obtienen desde dos APIs **mock**:

- **API REST (mock)** → listado de entrenamientos (título, duración, categoría).
- **API GraphQL (mock)** → detalle de cada entrenamiento (ejercicios, repeticiones, calorías).

Ambas APIs están simuladas con **MSW (Mock Service Worker)**, que se reutiliza
tanto en el navegador (desarrollo) como en las pruebas.


## Requisitos

- Node.js 18 o superior
- npm

## Tecnologías

- React 18 + Vite
- Jest + React Testing Library
- MSW (Mock Service Worker) — APIs REST y GraphQL simuladas
- Cypress — pruebas end-to-end
