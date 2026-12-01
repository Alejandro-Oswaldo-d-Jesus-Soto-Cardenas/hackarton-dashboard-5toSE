export const ratio = (a,b) => b > 0 ? a/b : null
export function metrics(rows) {
  const groups = new Map(); const total = {postulantes:0,vacantes:0,ingresantes:0}
  for (const r of rows) {
    const key = r.cod_escuela; const group = groups.get(key) ?? {key,nombre:r.nomb_escuela,postulantes:0,vacantes:0,ingresantes:0}
    for (const [k,field] of [['postulantes','postulantes'],['vacantes','cant_vacantes'],['ingresantes','ingresantes']]) {
      const n = Number(r[field]); if (r[field] == null || r[field] === '' || !Number.isFinite(n)) throw new Error(`Dato GOLD inválido: ${field}`)
      total[k]+=n; group[k]+=n
    }
    groups.set(key,group)
  }
  return { ...total, tasa:ratio(total.ingresantes,total.postulantes), cobertura:ratio(total.ingresantes,total.vacantes), ranking:[...groups.values()].sort((a,b)=>b.postulantes-a.postulantes) }
}
