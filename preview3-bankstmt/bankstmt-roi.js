/* Zero-dependency (<4 KB) Bilingual Bank Statement Page-Credit Picker & Bookkeeper ROI Calculator */
(function (root) {
  const I18N = {
    en: {
      h1: "Convert Foreign Bank PDFs to Excel in <span>10 Seconds</span> — Never Pay Monthly",
      sub: "Live /zh/ conversion landing + interactive credit-pack estimator built for bankstatementformatter.com ($6.99 / $12.99 / $24.99 never-expiring packs).",
      recFree: "Free Local Tier ($0 — up to 3 pages)",
      recStart: "Starter Pack — $6.99 (50 credits)",
      recStd: "Standard Pack — $12.99 (150 credits · Best Value)",
      recPro: "Pro Pack — $24.99 (400 credits · $0.06/page)"
    },
    zh: {
      h1: "海外银行 PDF 对账单 <span>10 秒转规范 Excel</span> — 永不过期，告别按月续费",
      sub: "专为跨境电商财务、留学生签证与海外报税人群定制的 /zh/ 中文落地页 + 按页买断计算器（完全匹配官网 $6.99 / $12.99 / $24.99 永不过期点卡）。",
      recFree: "免费本地版（$0 · 单份 3 页内免费）",
      recStart: "Starter 轻量包 — $6.99（50 永不过期点数）",
      recStd: "Standard 超值包 — $12.99（150 点数 · 最推荐）",
      recPro: "Pro 专业包 — $24.99（400 点数 · 约 $0.06/页）"
    }
  };
  const state = { lang: "zh", digPages: 60, scanPages: 20, hourlyRate: 35 };
  const el = (id) => document.getElementById(id);

  function render() {
    const t = I18N[state.lang] || I18N.zh;
    const credits = state.digPages * 1 + state.scanPages * 2;
    let packLabel = t.recFree, packPrice = 0;
    if (credits > 150) { packLabel = t.recPro; packPrice = 24.99 * Math.ceil(credits / 400); }
    else if (credits > 50) { packLabel = t.recStd; packPrice = 12.99; }
    else if (credits > 3) { packLabel = t.recStart; packPrice = 6.99; }

    // Manual keying ~4.5 min per page (dates, descriptions, debits, credits, balance reconciliation)
    const totalPages = state.digPages + state.scanPages;
    const hoursSaved = (totalPages * 4.5) / 60;
    const laborValue = hoursSaved * state.hourlyRate;
    const netSavings = Math.max(0, laborValue - packPrice);

    if (el("bs-h1")) el("bs-h1").innerHTML = t.h1;
    if (el("bs-sub")) el("bs-sub").textContent = t.sub;
    if (el("bs-dig-val")) el("bs-dig-val").textContent = state.digPages + (state.lang === "zh" ? " 页（本地 1 点/页）" : " pages (1 cr/pg)");
    if (el("bs-scan-val")) el("bs-scan-val").textContent = state.scanPages + (state.lang === "zh" ? " 页（AI OCR 2 点/页）" : " pages (2 cr/pg)");
    if (el("bs-hr-val")) el("bs-hr-val").textContent = "$" + state.hourlyRate + " / hr";
    if (el("bs-cr-need")) el("bs-cr-need").textContent = credits + " credits";
    if (el("bs-rec-pack")) el("bs-rec-pack").textContent = packLabel;
    if (el("bs-hrs")) el("bs-hrs").textContent = hoursSaved.toFixed(1) + " hrs";
    if (el("bs-net")) el("bs-net").textContent = "$" + Math.round(netSavings).toLocaleString("en-US");
  }

  root.BankStmtCalc = {
    set lang(v) { state.lang = v; render(); },
    set digPages(v) { state.digPages = v; render(); },
    set scanPages(v) { state.scanPages = v; render(); },
    set hourlyRate(v) { state.hourlyRate = v; render(); },
    render
  };
  document.addEventListener("DOMContentLoaded", render);
})(window);
