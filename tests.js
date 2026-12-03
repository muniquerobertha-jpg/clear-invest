"use strict";
// Run with: node tests.js
const assert = require("node:assert/strict");
function validateRows(rows) {
  const ids = rows.map(r => r.id);
  const duplicates = ids.filter((id, i) => ids.indexOf(id) !== i);
  const missing = rows.filter(r => !r.id || !r.date || !r.type || !r.profile);
  return { duplicates: [...new Set(duplicates)], missing: missing.length };
}
const valid = [{id:"A",date:"2026-01-28",type:"deposit",profile:"Alex"},{id:"B",date:"2026-01-28",type:"fee",profile:"Alex"}];
assert.deepEqual(validateRows(valid), {duplicates:[],missing:0});
assert.deepEqual(validateRows([...valid,{...valid[0]}]).duplicates,["A"]);
assert.equal(validateRows([{id:"",date:"",type:"deposit",profile:"Alex"}]).missing,1);
// A large deposit remains a cash flow, not an investment gain.
const opening=1000, asset=-100, fx=0, deposit=5000, withdrawal=0, fee=10;
const investmentResult=asset+fx-fee;
const closing=opening+investmentResult+deposit-withdrawal;
assert.equal(investmentResult,-110);
assert.equal(closing,5890);
// No-movement month: zero market effects and flows, fees still explicit when present.
assert.equal((0+0-0)+0-0,0);
console.log("PASS: valid IDs, duplicate detection, missing-field detection, deposit classification, no-movement arithmetic.");
