// @bun @bytecode
import{ku}from"//mnt/d/FocusCode-native/chunk-0c14c8f2.js";import r from"path";function a4(o){let e=process.env.OPENCODE_DB??(["latest","dev","beta","next","prod"].includes(ku)||process.env.OPENCODE_DISABLE_CHANNEL_DB==="1"||process.env.OPENCODE_DISABLE_CHANNEL_DB==="true"?"opencode.db":`opencode-${ku.replace(/[^a-zA-Z0-9._-]/g,"-")}.db`);return e===":memory:"?e:r.resolve(o,e)}
export{a4};
