/* Zero-dependency (<4 KB) US Commercial Trucking Broker Commission ROI Calculator for TruckLeadDB */
(function (root) {
  const PLANS = {
    state1:     { label: "1 State Yearly ($472/yr · $59/mo)", yrCost: 472, moCost: 59 },
    state6:     { label: "6 States Yearly ($693/yr · $99/mo)", yrCost: 693, moCost: 99 },
    nationwide: { label: "Nationwide Yearly ($1,194/yr · $199/mo)", yrCost: 1194, moCost: 199 }
  };
  const state = { plan: "state6", policiesYr: 6, avgPremium: 24000, commPct: 12 };
  const el = (id) => document.getElementById(id);
  const usd = (n) => "$" + Math.round(n).toLocaleString("en-US");

  function render() {
    const p = PLANS[state.plan] || PLANS.state6;
    const perPolicyComm = state.avgPremium * (state.commPct / 100);
    const yrComm = perPolicyComm * state.policiesYr;
    const roi = yrComm / p.yrCost;
    const breakEven = p.yrCost / Math.max(perPolicyComm, 1);

    if (el("tl-pol-val")) el("tl-pol-val").textContent = state.policiesYr + " bound policies / yr";
    if (el("tl-prem-val")) el("tl-prem-val").textContent = usd(state.avgPremium) + " avg annual fleet premium";
    if (el("tl-comm-val")) el("tl-comm-val").textContent = state.commPct + "% broker commission";
    if (el("tl-one-comm")) el("tl-one-comm").textContent = usd(perPolicyComm);
    if (el("tl-yr-comm")) el("tl-yr-comm").textContent = usd(yrComm);
    if (el("tl-plan-cost")) el("tl-plan-cost").textContent = usd(p.yrCost) + " / yr";
    if (el("tl-roi-x")) el("tl-roi-x").textContent = roi.toFixed(1) + "× ROI";
    if (el("tl-be")) el("tl-be").textContent = breakEven < 1 ? "< 1 policy (" + (breakEven * 100).toFixed(0) + "% of 1st bind)" : breakEven.toFixed(1) + " policies";
    const maxV = Math.max(yrComm, p.yrCost, 1);
    if (el("tl-rev-bar")) el("tl-rev-bar").style.width = "100%";
    if (el("tl-cost-bar")) el("tl-cost-bar").style.width = Math.max(4, Math.round((p.yrCost / maxV) * 100)) + "%";
  }

  root.TruckLeadROI = {
    set plan(v) { state.plan = v; render(); },
    set policiesYr(v) { state.policiesYr = v; render(); },
    set avgPremium(v) { state.avgPremium = v; render(); },
    set commPct(v) { state.commPct = v; render(); },
    render
  };
  document.addEventListener("DOMContentLoaded", render);
})(window);
