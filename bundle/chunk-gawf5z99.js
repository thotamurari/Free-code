// @bun @bytecode
import{Eve,gve,lp}from"//mnt/d/FocusCode-native/chunk-10ftz2ga.js";var Gb=(e,t,r)=>{if("auth"in e&&e.auth)return e.auth;let i="apiKey"in e?e.apiKey:void 0;if(i===!1)return lp;return r((Array.isArray(t)?t:[t]).reduce((n,o)=>n.orElse(gve(o)),Eve(i,"apiKey")))},ad=(e,t)=>Gb(e,t,(r)=>r.bearer());
export{Gb,ad};
