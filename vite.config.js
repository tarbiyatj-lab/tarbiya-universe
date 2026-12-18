import { existsSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Drop the PDF at public/Tarbiya_Jamil_Technical_PM_CV.pdf and the CV button
// becomes a download. Until then it opens an email asking for the CV, so it never 404s.
const cvReady = existsSync(new URL('./public/Tarbiya_Jamil_Technical_PM_CV.pdf', import.meta.url))

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: { __CV_READY__: JSON.stringify(cvReady) },
})
