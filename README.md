# Admission Analytics — Hackatón ASE245
Frontend independiente basado en la plantilla entregada: React, Vite, Tailwind, Recharts, React Router, componentes compartidos y arquitectura por feature. Sin datos simulados.

## Ejecutar
1. Levanta tu backend Spring Boot (puerto 8080) y ejecuta la transformación con Swagger o Jobs.
2. En esta carpeta, con Node.js 22.12+ (o 24 LTS): `npm ci` y `npm run dev`.
3. Abre http://localhost:5173. El proxy de Vite reenvía `/api` al backend. Para cambiar el destino, copia `.env.example` a `.env` y modifica BACKEND_URL. El enlace Swagger usa 8080 por defecto.
4. `npm run build` genera dist; para producción configura el servidor con proxy /api y fallback SPA. `npm run preview` sirve para comprobación local.

## Backend: habilitar detalle GOLD
El ZIP original solo admite SELECTIVIDAD_ESCUELA. El dashboard funciona parcialmente con ese indicador, pero requiere INGRESO_ESCUELA_MODALIDAD para KPIs, periodo y modalidad. Se incluye `backend-patch/gold-detail.patch`, un cambio acotado a JobServiceImpl.gold(). Desde la raíz del repositorio backend, ejecuta `git apply --check "RUTA_AL_FRONTEND/backend-patch/gold-detail.patch"` y si pasa, `git apply "RUTA_AL_FRONTEND/backend-patch/gold-detail.patch"`. Si tu backend ya admite ambas tablas, omite este paso. Si Codex modificó el método, integra el cambio manualmente sin reemplazar el archivo completo. Recompila el backend y vuelve a levantarlo.

## Contratos reales
- GET /api/resumen y GET /api/gold/{tabla}: lectura de publicaciones Spark (no lectura directa Oracle).
- GET /api/analisis?dataset=limpio: ejecuta perfilado, no usar para health check.
- POST /api/jobs/transformacion?dataset=limpio&umbral=0.10
- POST /api/jobs/carga-oracle
- GET /api/jobs/lectura-oracle (ejecuta el job, no polling)
- POST /api/pipeline?dataset=limpio&umbral=0.10

El backend original no expone historial persistente ni endpoint de calidad independiente. Ejecuciones registra las respuestas reales de esta pestaña con sessionStorage; Calidad muestra el resultado de la última transformación registrada. No se simulan ejecuciones. La tabla de selectividad usa el indicador global de Spark, sin filtros de periodo/modalidad. Los KPIs se calculan de las filas de detalle filtradas; las tasas usan sumas, no promedios de porcentajes. Sin credenciales en frontend. La API de jobs puede escribir/reemplazar datos: usar en entorno de laboratorio autorizado.
