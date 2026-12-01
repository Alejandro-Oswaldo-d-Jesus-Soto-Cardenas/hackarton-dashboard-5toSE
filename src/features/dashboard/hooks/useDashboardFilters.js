import { useState } from 'react'
export function useDashboardFilters(detail) {
  const [period,setPeriod] = useState(''); const [mode,setMode] = useState(''); const [search,setSearch] = useState('')
  const rows = (detail ?? []).filter(r => (!period || r.periodo===period) && (!mode || r.nomb_modalidad===mode) && String(r.nomb_escuela??'').toLowerCase().includes(search.toLowerCase()))
  return {period,setPeriod,mode,setMode,search,setSearch,rows,clear:()=>{setPeriod('');setMode('');setSearch('')}}
}
