// @bun @bytecode
import{X3}from"//mnt/d/FocusCode-native/chunk-hxs6jv7n.js";function yg(e,t){if(e.isDestroyed||e.controlState===X3.EXPLICIT_SUSPENDED)return;if(typeof t==="string"){if(t==="OpenCode")t="FocusCode";else if(t.startsWith("OC | "))t="FocusCode | "+t.slice(5)}e.setTerminalTitle(t.replace(/[\u0000-\u001f\u007f-\u009f]+/g," "))}function EN(e){if(e.isDestroyed)return;yg(e,""),e.destroy()}
export{yg,EN};
