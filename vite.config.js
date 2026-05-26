import { defineConfig } from 'vite'
import riot from 'rollup-plugin-riot'

export default defineConfig({
  base: '/~colombra/Parcoursup/',
  plugins: [
    riot()
  ],
  resolve: {
    conditions: ['import', 'module', 'default']
  }
})
