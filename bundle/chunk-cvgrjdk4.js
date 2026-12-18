// @bun @bytecode
import{pathToFileURL as t}from"url";function y2(o){return import(o)}function M2(o,e){let r=Bun.resolveSync(o,e);return r.startsWith("node:")?r:t(r).href}export{y2,M2};
