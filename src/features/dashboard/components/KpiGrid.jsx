import { Users, GraduationCap, Armchair, Percent } from 'lucide-react'
import StatCard from '../../../shared/ui/StatCard'
import { formatNumber, formatPercent } from '../../../shared/lib/format'
export default function KpiGrid({m}) {return <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{[["Postulantes",formatNumber(m.postulantes),Users],["Vacantes",formatNumber(m.vacantes),Armchair],["Ingresantes",formatNumber(m.ingresantes),GraduationCap],["Tasa de ingreso",formatPercent(m.tasa),Percent]].map(([label,value,icon])=><StatCard key={label} {...{label,value,icon}} hint="Según filtros"/>)}</div>}
