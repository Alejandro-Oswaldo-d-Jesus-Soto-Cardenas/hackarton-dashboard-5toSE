# Conectar en Windows

El backend adjunto solo ofrece SELECTIVIDAD_ESCUELA; para todos los KPIs hay que habilitar INGRESO_ESCUELA_MODALIDAD. No se necesita cambiar Spark ni Oracle.

1. Extrae admission-frontend al lado de la carpeta de tu backend.
2. Abre PowerShell en admission-frontend y ejecuta (ajusta el nombre de la carpeta backend si es diferente):

```powershell
powershell -ExecutionPolicy Bypass -File .\CONECTAR.ps1 -BackendPath '..\ASE245_13_AlejandroSoto_Hackaton-main'
```

También puedes aplicar manualmente backend-patch/gold-detail.patch desde la raíz del backend con git apply --check y git apply. No reemplaces el archivo completo.
3. Recompila y reinicia tu backend como de costumbre. Comprueba http://localhost:8080/api/gold/INGRESO_ESCUELA_MODALIDAD (requiere transformación ejecutada).
4. El archivo .env ya apunta a http://127.0.0.1:8080. Cambia BACKEND_URL si usas otro puerto.
5. Desde admission-frontend, con Node.js compatible con Vite 8:

```powershell
npm ci
npm run dev
```

Abre http://localhost:5173. Consulta README.md para más información.
