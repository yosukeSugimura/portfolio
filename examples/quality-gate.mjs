// Independent illustrative example. No production code, data, or network access.
// Run: node examples/quality-gate.mjs
// Contract: all required checks must report exactly once and pass.
function evaluate(expected,reports){
  if(!Array.isArray(expected)||expected.length===0||expected.some(x=>typeof x!=="string"||!x.trim())||new Set(expected).size!==expected.length) return {ok:false,reason:"invalid-plan"};
  if(!Array.isArray(reports)) return {ok:false,reason:"invalid-report"};
  const seen=new Map();
  for(const report of reports){
    if(!report||!expected.includes(report.id)||seen.has(report.id)||!["passed","failed","skipped"].includes(report.status)) return {ok:false,reason:"invalid-report"};
    seen.set(report.id,report.status);
  }
  const missing=expected.filter(id=>!seen.has(id));
  if(missing.length) return {ok:false,reason:"missing-results",ids:missing};
  const unsuccessful=expected.filter(id=>seen.get(id)!=="passed");
  return unsuccessful.length?{ok:false,reason:"unsuccessful-tests",ids:unsuccessful}:{ok:true,reason:"all-required-passed"};
}

function cases(){
 const plan=["create","read"];
 const p=id=>({id,status:"passed"});
 return [
 ["all required pass",plan,[p("create"),p("read")],true,"all-required-passed"],
 ["no results",plan,[],false,"missing-results"],
 ["partial results",plan,[p("create")],false,"missing-results"],
 ["failed test",plan,[p("create"),{id:"read",status:"failed"}],false,"unsuccessful-tests"],
 ["skipped test",plan,[p("create"),{id:"read",status:"skipped"}],false,"unsuccessful-tests"],
 ["duplicate result",plan,[p("create"),p("create")],false,"invalid-report"],
 ["unexpected result",plan,[p("create"),p("other")],false,"invalid-report"],
 ["empty plan",[],[],false,"invalid-plan"],
 ["invalid report",plan,null,false,"invalid-report"],
 ["unknown status",plan,[p("create"),{id:"read",status:"unknown"}],false,"invalid-report"]
 ];
}

function verify(){
 for(const [name,plan,reports,ok,reason] of cases()){
   const actual=evaluate(plan,reports);
   if(actual.ok!==ok||actual.reason!==reason) throw new Error(name+": "+JSON.stringify(actual));
 }
 return cases().length;
}

console.log(`Verified ${verify()} cases.`);
