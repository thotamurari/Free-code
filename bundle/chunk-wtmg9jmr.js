// @bun @bytecode
import{h,Ce}from"//mnt/d/FocusCode-native/chunk-tqj35gmp.js";var V6=(e)=>({remaining:e,dropped:0}),q6=(e)=>{if(e.remaining<=0)return e.dropped+=1,!1;return e.remaining-=1,!0},mO=(e,r,n)=>e.dropped===0?h:Ce(`${r}: dropped ${e.dropped} cache breakpoint(s); the API allows at most ${n} per request.`),qD=()=>{let e=V6(4);return(r)=>{if(r===void 0||!q6(e))return;return{type:"ephemeral",ttl:r.ttl}}},DO=(e)=>{if(e===void 0)return{};if(e==="24h")return{prompt_cache_retention:e};return{prompt_cache_options:{ttl:e}}};
export{V6,q6,mO,qD,DO};
