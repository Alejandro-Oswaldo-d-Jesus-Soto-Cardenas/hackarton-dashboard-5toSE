import {useState} from 'react'
import {executeJob} from '../api/jobsApi'
import {saveExecution} from '../../executions/api/executionsApi'
export function useJobSubmission(){const [busy,setBusy]=useState(false);const [result,setResult]=useState(null);const [error,setError]=useState('');async function run(job,dataset,threshold){setBusy(true);setError('');setResult(null);const record={id:crypto.randomUUID(),job:job.id,label:job.label,date:new Date().toISOString()};try{const data=await executeJob(job,dataset,threshold);setResult(data);saveExecution({...record,data})}catch(e){setError(e.message);saveExecution({...record,error:e.message})}finally{setBusy(false)}}return {busy,result,error,run}}
