// @bun @bytecode
import{watch as c}from"fs";function S_(r,t){let o=process.env.OPENCODE_FILEWATCHER_DISABLE??process.env.OPENCODE_DISABLE_FILEWATCHER;if(o==="1"||o?.toLowerCase()==="true")return;try{let e=c(r,t);return e.on("error",(s)=>{e.close(),console.error("Watch failed, live-reload disabled",{target:r,error:s})}),e}catch(e){console.error("Failed to watch path, live-reload disabled",{target:r,error:e});return}}
export{S_};
