import { request } from '../../../shared/api/http'
export const getSummary = () => request('/api/resumen')
export const getSchools = () => request('/api/gold/SELECTIVIDAD_ESCUELA')
export const getDetails = () => request('/api/gold/INGRESO_ESCUELA_MODALIDAD')
export async function loadDashboard() {
  const [schools, detail, summary] = await Promise.allSettled([getSchools(), getDetails(), getSummary()])
  if (schools.status === 'rejected') throw schools.reason
  return { schools: schools.value, detail: detail.status === 'fulfilled' ? detail.value : null,
    detailError: detail.status === 'rejected' ? detail.reason.message : '', summary: summary.status === 'fulfilled' ? summary.value : null }
}
