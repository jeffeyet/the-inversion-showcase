// Synthetic, deterministic teaching demo; no LLM calls or live data.
function evaluatePilot(data) {
  const net = data.baselineMinutes - data.aiMinutes - data.reviewMinutes;
  const baselineErrors = data.baselineErrors / data.baselineN;
  const pilotErrors = data.pilotErrors / data.pilotN;
  const evidence = [
    {id:"E1", finding:"Baseline mean handling time", minutes:data.baselineMinutes},
    {id:"E2", finding:"AI handling time plus human review", minutes:data.aiMinutes+data.reviewMinutes},
    {id:"E3", finding:"Baseline and pilot material errors", baseline:[data.baselineErrors,data.baselineN], pilot:[data.pilotErrors,data.pilotN]}
  ];
  const reviewers = [
    {role:"Productivity reviewer (simulated)", verdict:net>0?"supports":"does not support", evidence:["E1","E2"], reason:`Net time saved: ${net} minutes per case.`},
    {role:"Quality reviewer (simulated)", verdict:pilotErrors>baselineErrors?"opposes":"supports", evidence:["E3"], reason:`Material error rate: ${(baselineErrors*100).toFixed(1)}% baseline vs ${(pilotErrors*100).toFixed(1)}% pilot.`}
  ];
  const passes = net>=data.minimumNetMinutes && pilotErrors<=baselineErrors;
  return {synthetic:true,evidence,reviewers,netMinutesSaved:net,decision:passes?"Eligible for human pilot review":"Do not expand; investigate and retest",automaticApproval:false};
}

const fixture = {
  "baselineMinutes": 20,
  "aiMinutes": 10,
  "reviewMinutes": 8,
  "baselineErrors": 1,
  "baselineN": 20,
  "pilotErrors": 3,
  "pilotN": 20,
  "minimumNetMinutes": 5
};

function tests(){
  const a=evaluatePilot(fixture);
  const b=evaluatePilot({...fixture,aiMinutes:5,pilotErrors:1});
  const c=evaluatePilot({...fixture,aiMinutes:4,pilotErrors:2});
  return [
    ["Review time is included",a.netMinutesSaved===2],
    ["Conflicting reviewers retained",a.reviewers[0].verdict==="supports"&&a.reviewers[1].verdict==="opposes"],
    ["Original pilot blocked",a.decision.startsWith("Do not expand")],
    ["Improved fixture eligible for human review",b.decision.startsWith("Eligible")],
    ["Quality regression blocks expansion despite savings",c.decision.startsWith("Do not expand")],
    ["Never auto-approves",!a.automaticApproval&&!b.automaticApproval&&!c.automaticApproval]
  ];
}

const results=tests();
if(results.some(x=>!x[1])) throw Error('Test failed');
console.log(JSON.stringify({output:evaluatePilot(fixture),tests:results},null,2));
