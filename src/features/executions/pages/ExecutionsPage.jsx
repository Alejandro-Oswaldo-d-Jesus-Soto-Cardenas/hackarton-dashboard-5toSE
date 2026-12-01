import {useState} from 'react'
import {getExecutions} from '../api/executionsApi'
import Card from '../../../shared/ui/Card'
import Notice from '../../../shared/ui/Notice'
export default function ExecutionsPage(){const [rows]=useState(getExecutions);return <div className="space-y-4"><Notice>Historial de solicitudes realizadas desde esta pestaña. El backend original no expone un endpoint de historial persistente.</Notice>{rows.length===0&&<Notice>Ejecuta un job para registrar su respuesta.</Notice>}{rows.map(r=><Card key={r.id} title={r.label} subtitle={new Date(r.date).toLocaleString('es-PE')}><details><summary className="cursor-pointer text-sm font-semibold">{r.error?'Error de solicitud':r.data?.estado??'Ver etapas del pipeline'}</summary><pre className="mt-2 max-h-96 overflow-auto bg-slate-50 p-3 text-xs">{r.error??JSON.stringify(r.data,null,2)}</pre></details></Card>)}</div>}
