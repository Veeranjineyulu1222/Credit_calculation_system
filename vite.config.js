
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  Object.assign(process.env, loadEnv(mode, process.cwd(), ''))

  return {
    plugins: [react()],

    server: {
      host: '0.0.0.0',
      port: 5173,
      strictPort: true,

      allowedHosts: [
        'f2c360c6-4a2f-40f3-a3e5-401a9d9712f2--5173.westus3.adcproxy.io',
        'f2c360c6-4a2f-40f3-a3e5-401a9d9712f2--5174.westus3.adcproxy.io'
      ],

      proxy: {
        '/api': {
          target: 'http://127.0.0.1:8000',
          changeOrigin: true,
          secure: false,
        }
      }
    }
  }
})

