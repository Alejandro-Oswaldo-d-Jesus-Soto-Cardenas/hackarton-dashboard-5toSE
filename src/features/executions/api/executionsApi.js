const KEY='admission-executions-v1'
export function getExecutions(){try{return JSON.parse(sessionStorage.getItem(KEY)??'[]')}catch{return []}}
export function saveExecution(record){try{sessionStorage.setItem(KEY,JSON.stringify([record,...getExecutions()].slice(0,30)))}catch{/* response remains visible */}}
