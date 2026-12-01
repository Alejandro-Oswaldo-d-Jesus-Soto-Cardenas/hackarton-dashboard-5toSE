import {getQuality} from '../api/qualityApi'
import StatCard from '../../../shared/ui/StatCard'
import Notice from '../../../shared/ui/Notice'
import Card from '../../../shared/ui/Card'
import {formatPercent} from '../../../shared/lib/format'
export default function QualityPage(){const q=getQuality();if(!q)return <Notice>Ejecuta una transformación desde Jobs para consultar su resultado de calidad. No se ejecuta ningún job automáticamente.</Notice>;return <div className="space-y-5"><Notice tone={q.published?'good':'warning'}>{q.published?'GOLD publicado':'GOLD no publicado'} · Última transformación con resultado en esta pestaña.</Notice><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{[['Recibidos',q.received],['Aceptados',q.accepted],['Rechazados',q.rejected],['Tasa de rechazo',formatPercent(q.rejectedRatio)]].map(([label,value])=><StatCard key={label} label={label} value={value??'—'}/>)}</div><Card title="Control de calidad"><p>Tolerancia: {formatPercent(q.maxRejectedRatio)}</p><p className="mt-2 text-sm text-muted">Filas GOLD: {q.goldRows??'—'}</p><pre className="mt-4 overflow-auto bg-slate-50 p-3 text-xs">{JSON.stringify(q,null,2)}</pre></Card></div>}
