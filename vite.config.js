import {defineConfig,loadEnv} from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
export default defineConfig(({mode})=>{const env=loadEnv(mode,process.cwd(),'');const target=env.BACKEND_URL||'http://127.0.0.1:8080';const proxy={'/api':{target,changeOrigin:true},'/v3/api-docs':{target,changeOrigin:true}};return {plugins:[react(),tailwindcss()],server:{port:5173,proxy},preview:{port:4173,proxy}}})
