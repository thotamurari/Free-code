// @bun @bytecode
function zse(t){let r=Object.values(t.methods).flatMap((e)=>Object.keys(e.errors??{})).find((e)=>e.startsWith("rpc."));if(r)throw Error(`RPC error names starting with "rpc." are reserved: ${r}`);return t}
export{zse};
