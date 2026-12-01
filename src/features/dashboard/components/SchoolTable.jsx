import { useState } from 'react'
import Card from '../../../shared/ui/Card'
import DataTable from '../../../shared/ui/DataTable'
import Button from '../../../shared/ui/Button'
import { formatNumber } from '../../../shared/lib/format'
export default function SchoolTable({rows}) {
 const [search,setSearch]=useState('');const [page,setPage]=useState(0)
 const filtered=rows.filter(r=>String(r.descripcion??'').toLowerCase().includes(search.toLowerCase()));const last=Math.max(0,Math.ceil(filtered.length/12)-1);const current=Math.min(page,last)
 const columns=[{key:'dimension',label:'Código'},{key:'descripcion',label:'Escuela'},...[["n_registros","Filas"],["total_peso","Vacantes"],["promedio_ponderado","Nota mínima pond."],["porcentaje","Selectividad (%)"],["valor_maximo","Nota mínima máx."]].map(([key,label])=>({key,label,align:'right',render:r=>r[key]==null||r[key]===''?'—':formatNumber(Number(r[key]),['n_registros','total_peso'].includes(key)?0:2)}))]
 return <Card title="Selectividad por escuela" subtitle="Indicador GOLD global · independiente de los filtros de detalle" action={<input aria-label="Buscar escuela en selectividad" value={search} onChange={e=>{setSearch(e.target.value);setPage(0)}} placeholder="Buscar…" className="rounded-lg border border-line p-2 text-sm"/>}><DataTable columns={columns} rows={filtered.slice(current*12,current*12+12)} rowKey={r=>r.dimension}/><div className="mt-3 flex items-center justify-end gap-3 text-sm"><span>{current+1} / {last+1}</span><Button variant="secondary" disabled={!current} onClick={()=>setPage(current-1)}>Anterior</Button><Button variant="secondary" disabled={current===last} onClick={()=>setPage(current+1)}>Siguiente</Button></div></Card>
}
