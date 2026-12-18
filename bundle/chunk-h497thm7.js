// @bun @bytecode
var dO="thinking-binding-controls-2026-08-01",zb=(i)=>{let n=/(?:^|[./])claude-(?<family>[a-z]+)-(?<major>\d+)(?:[.-](?<minor>\d{1,2}))?(?:$|[-:@])/.exec(i.toLowerCase())?.groups;if(!n)return;return{family:n.family,major:Number(n.major),minor:Number(n.minor??0)}},LO=(i)=>{let n=i.compatibility?.supportsThinkingBlockBinding;if(n!==void 0)return n;let r=zb(i.id);return r!==void 0&&(r.major>5||r.major===5&&r.minor>=1)};
export{dO,zb,LO};
