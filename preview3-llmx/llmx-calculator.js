/* Zero-dependency (<4 KB) drop-in Buyer Savings & Spare-Plan Supplier Payout Calculator for llmx.tw */
(function (root) {
  const MODELS = {
    claude_code: { name: "Claude Code Mix (100M = $109.82 API -> $5.49 llmx)", apiPer100M: 109.82, llmxPer100M: 5.49, supPer100M: 2.75 },
    gpt63_astra: { name: "GPT 6.3 Astra ($8 in / $40 out -> $0.40 / $2.00)", apiPer100M: 144.0, llmxPer100M: 7.20, supPer100M: 3.60 },
    gpt62_sol:   { name: "GPT 6.2 Sol ($2 in / $10 out -> $0.10 / $0.50)", apiPer100M: 36.0, llmxPer100M: 1.80, supPer100M: 0.90 }
  };
  const I18N = {
    en: {
      h1: "Calculate Your <span>95% Token Savings</span> or Spare-Plan Payout",
      mBuy: "Buyer Mode (Rent Capacity)", mSup: "Supplier Mode (Earn from Spare Plan)",
      volLbl: "Monthly Token Volume (Input + Output + Cache Mix):",
      apiLbl: "Standard Provider API Cost / mo",
      llmxLbl: "Same Tokens via llmx.tw (-95%)",
      saveMo: "Monthly Savings", saveYr: "Annual Savings", supMo: "Est. Supplier Monthly Payout",
      supNote: "At 3B tokens/mo (same mix), suppliers earn ~$82/mo with E2E encrypted TLS forwarding."
    },
    zh: {
      h1: "实时测算 <span>95% Token 账单省钱</span> 或闲置额度收益",
      mBuy: "调用方模式（按量省 95%）", mSup: "提供方模式（闲置额度变现）",
      volLbl: "每月 Token 用量（输入 + 输出 + 缓存混合）：",
      apiLbl: "官方标准 API 月账单",
      llmxLbl: "经 llmx.tw 同等用量（立省 95%）",
      saveMo: "每月立省", saveYr: "年度累计节省", supMo: "预计提供方月收益",
      supNote: "按同等混合比例跑满 30 亿 Token/月，提供方可赚约 $82/月；TLS 端到端加密不读取提示词正文。"
    }
  };
  const state = { lang: "en", mode: "buyer", model: "claude_code", millions: 250 };
  const fmt = (n) => "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const el = (id) => document.getElementById(id);

  function render() {
    const t = I18N[state.lang] || I18N.en;
    const m = MODELS[state.model] || MODELS.claude_code;
    const factor = state.millions / 100;
    const apiCost = m.apiPer100M * factor;
    const llmxCost = m.llmxPer100M * factor;
    const saved = apiCost - llmxCost;
    const supEarn = m.supPer100M * factor;

    if (el("llmx-h1")) el("llmx-h1").innerHTML = t.h1;
    if (el("llmx-tab-buy")) el("llmx-tab-buy").textContent = t.mBuy;
    if (el("llmx-tab-sup")) el("llmx-tab-sup").textContent = t.mSup;
    if (el("llmx-vol-lbl")) el("llmx-vol-lbl").textContent = t.volLbl;
    if (el("llmx-vol-val")) el("llmx-vol-val").textContent = state.millions >= 1000 ? (state.millions / 1000).toFixed(1) + "B tokens / mo" : state.millions + "M tokens / mo";
    if (el("llmx-api-lbl")) el("llmx-api-lbl").textContent = t.apiLbl;
    if (el("llmx-ours-lbl")) el("llmx-ours-lbl").textContent = t.llmxLbl;
    if (el("llmx-api-cost")) el("llmx-api-cost").textContent = fmt(apiCost);
    if (el("llmx-ours-cost")) el("llmx-ours-cost").textContent = fmt(llmxCost) + " (-95%)";
    if (el("llmx-api-bar")) el("llmx-api-bar").style.width = "100%";
    if (el("llmx-ours-bar")) el("llmx-ours-bar").style.width = "5%";
    if (el("llmx-k1-l")) el("llmx-k1-l").textContent = state.mode === "buyer" ? t.saveMo : t.supMo;
    if (el("llmx-k1-v")) el("llmx-k1-v").textContent = fmt(state.mode === "buyer" ? saved : supEarn);
    if (el("llmx-k2-l")) el("llmx-k2-l").textContent = state.mode === "buyer" ? t.saveYr : (state.lang === "zh" ? "年度预计收益" : "Est. Annual Payout");
    if (el("llmx-k2-v")) el("llmx-k2-v").textContent = fmt((state.mode === "buyer" ? saved : supEarn) * 12);
    if (el("llmx-note")) el("llmx-note").textContent = t.supNote;
  }

  root.LLMXCalc = {
    get lang() { return state.lang; }, set lang(v) { state.lang = v; render(); },
    get mode() { return state.mode; }, set mode(v) { state.mode = v; render(); },
    get model() { return state.model; }, set model(v) { state.model = v; render(); },
    get millions() { return state.millions; }, set millions(v) { state.millions = v; render(); },
    render
  };
  document.addEventListener("DOMContentLoaded", render);
})(window);
