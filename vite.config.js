import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react()],
    base: './', // For static hosting
    server: {
        port: 5175,
        host: true
    }
})
