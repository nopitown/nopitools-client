import { defineConfig, loadEnv } from 'vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), [
    'LOCAL_API_URL',
    'API_DATA_DIR',
    'API_SECRET',
  ])
  for (const [key, value] of Object.entries(env)) process.env[key] ??= value
  return {
    plugins: [tanstackStart(), react(), tailwind()],
    resolve: { tsconfigPaths: true },
  }
})
