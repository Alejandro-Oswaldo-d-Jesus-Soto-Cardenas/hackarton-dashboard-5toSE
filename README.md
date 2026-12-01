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







## Conexión del Frontend con el Backend

### 1. Requisitos previos

- Node.js 22.12 o superior.
- Java y Maven.
- Git.
- Backend Spring Boot configurado.
- Oracle Database configurado para los jobs de carga y lectura.

### 2. Estructura de carpetas

Ambos proyectos deben estar dentro de una misma carpeta.

```text
HACKATON/
├── ASE245_13_AlejandroSoto_Hackaton-main/
└── admission-frontend/
```

### 3. Configuración del backend

Desde la terminal de PowerShell del frontend, ejecutar:

```powershell
powershell -ExecutionPolicy Bypass -File .\CONECTAR.ps1 -BackendPath '..\ASE245_13_AlejandroSoto_Hackaton-main'
```

Este comando habilita el endpoint de detalle GOLD necesario
para mostrar todos los indicadores del dashboard.

Si el backend ya admite ambas tablas GOLD, no es
necesario aplicar el parche.

Después, recompilar y reiniciar el backend.

### 4. Configuración del frontend

En la raíz del frontend se encuentra el archivo `.env`.

```env
BACKEND_URL=http://127.0.0.1:8080
```

Esta variable establece la dirección del backend.

Si el backend utiliza otro puerto, modificar este valor
y reiniciar Vite.

### 5. Instalación de dependencias

Desde la terminal del frontend:

```powershell
npm ci
```

### 6. Ejecutar el frontend

```powershell
npm run dev
```

Abrir en el navegador:

http://localhost:5173

### 7. Direcciones de los servicios

| Servicio | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:8080 |
| Swagger | http://localhost:8080/swagger-ui.html |

### 8. Endpoints utilizados

| Método | Endpoint |
|---|---|
| GET | /api/resumen |
| GET | /api/gold/SELECTIVIDAD_ESCUELA |
| GET | /api/gold/INGRESO_ESCUELA_MODALIDAD |
| GET | /api/analisis |
| POST | /api/jobs/transformacion |
| POST | /api/jobs/carga-oracle |
| GET | /api/jobs/lectura-oracle |
| POST | /api/pipeline |

### 9. Funcionamiento de la integración

El frontend consume las APIs REST del backend Spring Boot
mediante el proxy configurado en vite.config.js.

Los datos visualizados provienen de los resultados GOLD
generados por Apache Spark.

No se utilizan datasets locales en el frontend ni datos
estadísticos simulados.

### 10. Verificación

Antes de utilizar el dashboard:

- Verificar que el backend esté ejecutándose.
- Ejecutar el job de transformación.
- Comprobar los endpoints GOLD desde Swagger.
- Iniciar el frontend.
- Verificar que los indicadores y gráficos carguen.

### 11. Compilar para producción

```powershell
npm run build
```

Los archivos compilados se generan en la carpeta dist/.
Para desplegarlos, configurar el servidor con un proxy
hacia el backend para las rutas /api y fallback SPA.