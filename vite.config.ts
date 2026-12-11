import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * BASE_PATH define o subcaminho em que o site será servido.
 * - Localmente: "/" (padrão).
 * - No GitHub Pages: "/NOME-DO-REPOSITORIO/" (definido automaticamente
 *   pelo workflow .github/workflows/deploy.yml).
 */
const base = process.env.BASE_PATH ?? '/'

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
})
