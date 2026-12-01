param([Parameter(Mandatory=$true)][string]$BackendPath)
$ErrorActionPreference = 'Stop'
$patch = Join-Path $PSScriptRoot 'backend-patch/gold-detail.patch'
Push-Location $BackendPath
try {
  if (!(Test-Path 'backend-api/src/main/java/pe/edu/vallegrande/bigdata/api/service/impl/JobServiceImpl.java')) { throw 'Selecciona la raiz del backend correcto.' }
  git apply --check $patch 2>$null
  if ($LASTEXITCODE -eq 0) {
    git apply $patch
    if ($LASTEXITCODE -ne 0) { throw 'No se pudo aplicar el parche.' }
    Write-Host 'Parche aplicado. Recompila y reinicia el backend.'
  } else {
    git apply --reverse --check $patch 2>$null
    if ($LASTEXITCODE -eq 0) { Write-Host 'El parche ya esta aplicado.' } else { throw 'El backend difiere del ZIP original. Revisa gold() manualmente; no se modifico nada.' }
  }
} finally { Pop-Location }
