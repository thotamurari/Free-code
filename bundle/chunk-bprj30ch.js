// @bun @bytecode
function D4(i){if(i.endsWith(`\r
`)){let r=i.slice(0,-2);return!r.includes(`
`)&&!r.includes("\r")?r:i}if(i.endsWith(`
`)){let r=i.slice(0,-1);return!r.includes(`
`)&&!r.includes("\r")?r:i}return i}
export{D4};
