import AsyncView from '../../../shared/ui/AsyncView'
import Notice from '../../../shared/ui/Notice'
import Button from '../../../shared/ui/Button'
import Card from '../../../shared/ui/Card'
import { useDashboardData } from '../hooks/useDashboardData'
import { useDashboardFilters } from '../hooks/useDashboardFilters'
import { metrics } from '../hooks/useDashboardMetrics'
import DashboardFilters from '../components/DashboardFilters'
import KpiGrid from '../components/KpiGrid'
import AdmissionChart from '../components/AdmissionChart'
import SchoolTable from '../components/SchoolTable'
import { formatPercent } from '../../../shared/lib/format'
export default function DashboardPage(){const {data,loading,error,reload}=useDashboardData();return <div className="space-y-4"><Button variant="secondary" onClick={reload} disabled={loading}>Actualizar datos</Button><AsyncView loading={loading} error={error} loadingText="Consultando capa GOLD…">{data&&<Content {...data}/>}</AsyncView></div>}
function Content({schools,detail,detailError,summary}){const f=useDashboardFilters(detail);const m=metrics(f.rows);return <div className="space-y-6"><Notice>Fuente: archivos GOLD publicados por Spark, expuestos por la API REST. No es una consulta directa a Oracle.</Notice>{detail!==null?<><DashboardFilters detail={detail} f={f}/>{f.rows.length?<><KpiGrid m={m}/><div className="grid gap-6 xl:grid-cols-3"><div className="xl:col-span-2"><AdmissionChart ranking={m.ranking}/></div><Card title="Cobertura de vacantes" subtitle="Ingresantes / vacantes"><p className="text-4xl font-semibold text-brand-600">{formatPercent(m.cobertura)}</p><p className="mt-3 text-sm text-muted">{m.ingresantes} ingresantes de {m.vacantes} vacantes</p></Card></div></>:<Notice>No hay registros para estos filtros.</Notice>}</>:<Notice tone="warning">Detalle no disponible: {detailError}. Aplica el ajuste del backend incluido o ejecuta la transformación. Se conserva el indicador global.</Notice>}{summary&&<Card title="Publicación GOLD"><p className="text-sm">Registros: {summary.registros??'—'} · Escuelas/dimensiones: {summary.dimensiones??'—'}</p></Card>}<SchoolTable rows={schools}/></div>}
