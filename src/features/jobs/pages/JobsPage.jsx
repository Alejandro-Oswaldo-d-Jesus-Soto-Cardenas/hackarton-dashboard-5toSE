import JobForm from '../components/JobForm'
import {useJobSubmission} from '../hooks/useJobSubmission'
import Notice from '../../../shared/ui/Notice'
import Card from '../../../shared/ui/Card'
export default function JobsPage(){const s=useJobSubmission();return <div className="space-y-5"><Notice>Orden: análisis → transformación → carga Oracle → lectura Oracle. Las solicitudes esperan la finalización del job.</Notice><JobForm {...s}/>{s.error&&<Notice tone="error">{s.error}</Notice>}{s.result&&<Card title="Respuesta real del backend"><pre className="max-h-96 overflow-auto rounded-lg bg-slate-50 p-4 text-xs">{JSON.stringify(s.result,null,2)}</pre></Card>}</div>}
