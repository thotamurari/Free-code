// @bun @bytecode
var zR=(e)=>{if(e.length===1)return e[0];let n=new Uint8Array(e.reduce((r,t)=>r+t.length,0));return e.reduce((r,t)=>(n.set(t,r),r+t.length),0),n};
export{zR};
