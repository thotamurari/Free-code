// @bun @bytecode
var n=/^(New session|Child session) - \d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/;function eL(t){return t.title??e(t)}function G4(t){return t===void 0||n.test(t)}function mY(t){return t.title===void 0||t.title===e({time:t.time})}function e(t){return`${t.parentID?"Child":"New"} session - ${new Date(t.time.created).toISOString()}`}
export{eL,G4,mY};
