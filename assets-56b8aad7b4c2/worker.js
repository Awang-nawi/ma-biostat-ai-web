/*! MA BioStat AI • Third-party licences in notices.txt */
import{execute as a}from"./engine.js";self.onmessage=({data:e})=>{try{self.postMessage({ok:!0,value:a(e.kind,e.id,e.params,e.data)})}catch(s){self.postMessage({ok:!1,message:s.message||"Unable to complete this calculation."})}};
