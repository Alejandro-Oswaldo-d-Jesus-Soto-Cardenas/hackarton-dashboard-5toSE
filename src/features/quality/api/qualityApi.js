import {getExecutions} from '../../executions/api/executionsApi'
export function getQuality(){for(const r of getExecutions()){const stage=r.job==='pipeline'?r.data?.TRANSFORMATION:r.job==='transformacion'?r.data:null;if(stage?.result && typeof stage.result.received==='number')return stage.result}return null}
