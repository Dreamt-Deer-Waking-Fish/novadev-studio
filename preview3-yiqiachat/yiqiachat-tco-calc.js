/* 零依赖 (<4 KB) 易洽在线客服 3 年私有化买断 vs 传统 SaaS TCO 成本对比计算器 */
(function (root) {
  const state = { seats: 10, aiMsgsK: 20, years: 3, saasPerSeatYr: 2400 };
  const el = (id) => document.getElementById(id);
  const cny = (n) => "¥" + Math.round(n).toLocaleString("zh-CN");

  function render() {
    // 传统 SaaS 客服：按坐席年费 + 超额 AI 对话流量包（按约 ¥150/万条估算）
    const saasAnnual = state.seats * state.saasPerSeatYr + (state.aiMsgsK * 12) * 15;
    const saasTotal = saasAnnual * state.years;

    // 易洽私有化部署：¥5,000 一次永久买断 + 4核8G 服务器 (~¥1,800/年) + 自填 DeepSeek API Key (~¥20/万条)
    const yiqiaPrivate = 5000 + state.years * (1800 + (state.aiMsgsK * 12) * 2);

    // 易洽在线 SaaS 版（按官方价格：<=3 坐席 ¥192/年，<=10 坐席 ¥696/年，>10 按多企业版估算）
    const yiqiaSaasAnnual = state.seats <= 3 ? 192 : (state.seats <= 10 ? 696 : Math.ceil(state.seats / 10) * 696);
    const yiqiaSaasTotal = yiqiaSaasAnnual * state.years;

    const savings = Math.max(0, saasTotal - yiqiaPrivate);
    const paybackMonths = saasAnnual > (1800 + state.aiMsgsK * 12 * 2)
      ? (5000 / ((saasAnnual - (1800 + state.aiMsgsK * 12 * 2)) / 12))
      : 12;

    const maxVal = Math.max(saasTotal, yiqiaPrivate, yiqiaSaasTotal, 1);
    if (el("yq-seats-val")) el("yq-seats-val").textContent = state.seats + " 个客服坐席";
    if (el("yq-ai-val")) el("yq-ai-val").textContent = state.aiMsgsK + " 万条 / 月";
    if (el("yq-yr-val")) el("yq-yr-val").textContent = state.years + " 年周期";
    if (el("yq-saas-cost")) el("yq-saas-cost").textContent = cny(saasTotal);
    if (el("yq-priv-cost")) el("yq-priv-cost").textContent = cny(yiqiaPrivate);
    if (el("yq-cloud-cost")) el("yq-cloud-cost").textContent = cny(yiqiaSaasTotal);
    if (el("yq-saas-bar")) el("yq-saas-bar").style.width = "100%";
    if (el("yq-priv-bar")) el("yq-priv-bar").style.width = Math.max(8, Math.round((yiqiaPrivate / maxVal) * 100)) + "%";
    if (el("yq-cloud-bar")) el("yq-cloud-bar").style.width = Math.max(6, Math.round((yiqiaSaasTotal / maxVal) * 100)) + "%";
    if (el("yq-save-total")) el("yq-save-total").textContent = cny(savings);
    if (el("yq-payback")) el("yq-payback").textContent = paybackMonths.toFixed(1) + " 个月";
    if (el("yq-rec")) {
      el("yq-rec").textContent = (state.seats >= 5 || state.years >= 2)
        ? "强烈推荐：私有化永久买断 (¥5,000)"
        : "推荐起步：易洽在线 SaaS 版 (¥192/年起)";
    }
  }

  root.YiQiaTCO = {
    set seats(v) { state.seats = v; render(); },
    set aiMsgsK(v) { state.aiMsgsK = v; render(); },
    set years(v) { state.years = v; render(); },
    set saasPerSeatYr(v) { state.saasPerSeatYr = v; render(); },
    render
  };
  document.addEventListener("DOMContentLoaded", render);
})(window);
