import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  // The server build (src/entry-server.tsx) only renders pages to HTML at build
  // time: bundle everything into it and leave the public files to the browser build.
  ssr: { noExternal: true },
  build: isSsrBuild ? { copyPublicDir: false } : {},
}))
