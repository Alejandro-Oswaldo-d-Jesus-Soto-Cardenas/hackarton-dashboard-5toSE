import Button from '../../../shared/ui/Button'
export default function DashboardFilters({detail,f}) {
 const unique=k=>[...new Set(detail.map(r=>r[k]).filter(Boolean))].sort()
 return <div className="flex flex-wrap items-end gap-3 rounded-xl border border-line bg-white p-4">
 {[["Periodo",f.period,f.setPeriod,unique('periodo')],["Modalidad",f.mode,f.setMode,unique('nomb_modalidad')]].map(([label,value,set,items])=><label key={label} className="min-w-40 text-sm text-muted">{label}<select className="mt-1 block w-full rounded-lg border border-line p-2 text-ink" value={value} onChange={e=>set(e.target.value)}><option value="">Todas</option>{items.map(x=><option key={x}>{x}</option>)}</select></label>)}
 <label className="flex-1 text-sm text-muted">Escuela<input className="mt-1 block w-full rounded-lg border border-line p-2 text-ink" placeholder="Buscar escuela…" value={f.search} onChange={e=>f.setSearch(e.target.value)}/></label><Button variant="secondary" onClick={f.clear}>Limpiar</Button></div>
}
