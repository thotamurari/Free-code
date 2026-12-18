// @bun @bytecode
var Hre=/^[A-Za-z0-9]{9}$/,JG=(a)=>{let o=(n)=>{let e=n;for(let t of a)e=Math.imul(e^t.charCodeAt(0),16777619);return(e>>>0).toString(36)};return`${o(2166136261).padStart(7,"0")}${o(2246822519).padStart(7,"0")}`.slice(-9)},nre=(a)=>{let o=a.messages.flatMap((t)=>t.content.flatMap((r)=>r.type==="tool-call"||r.type==="tool-result"?[r.id]:[])),n=new Set(o.filter((t)=>Hre.test(t))),e=new Map;return(t)=>{if(Hre.test(t))return t;let r=e.get(t);if(r)return r;let l=0,s=JG(t);while(n.has(s))s=JG(`${t}:${++l}`);return n.add(s),e.set(t,s),s}};
export{Hre,JG,nre};
