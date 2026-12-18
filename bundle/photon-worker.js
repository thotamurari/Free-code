// @bun @bytecode
import{Bfe,Ufe}from"//mnt/d/FocusCode-native/chunk-7zaxjcas.js";import{parentPort as a}from"worker_threads";var e=a;if(e)Bfe().then((o)=>{e.on("message",(t)=>{e.postMessage({_tag:"Done",result:Ufe(o,t.content,t.limits)})}),e.postMessage({_tag:"Ready"})});
