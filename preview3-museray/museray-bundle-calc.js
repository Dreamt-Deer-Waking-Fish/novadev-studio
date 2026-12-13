/* Zero-dependency (<4 KB) Bilingual AI Subscription Consolidation & Credits Calculator for museray.ai/pricing */
(function (root) {
  const I18N = {
    en: {
      h1: "See How Much You Save Replacing <span>4 Separate AI Tools</span> with MuseRay",
      sepLbl: "Separate Subscriptions (Selected Active Tools × 12 mo)",
      recPlus: "MuseRay Plus Yearly ($9/mo · $108/yr · 1,200 cr/mo)",
      recPro: "MuseRay Pro Yearly ($24/mo · $288/yr · 4,000 cr/mo + MCP)",
      recUltra: "MuseRay Ultra Yearly ($60/mo · $720/yr · Priority Queue)"
    },
    zh: {
      h1: "算清用 MuseRay 沐光整合 <span>4 款独立 AI 订阅</span> 一年能省多少钱",
      sepLbl: "单独购买多款 AI 订阅年总账单（已勾选工具 × 12 月）",
      recPlus: "推荐 MuseRay Plus 年付（$9/月 · $108/年 · 1,200 积分/月）",
      recPro: "推荐 MuseRay Pro 年付（$24/月 · $288/年 · 4,000 积分/月 + MCP）",
      recUltra: "推荐 MuseRay Ultra 年付（$60/月 · $720/年 · 极速队列）"
    }
  };
  const state = { lang: "en", img: true, vid: true, mus: true, ups: true, videosMo: 80, imagesMo: 250 };
  const el = (id) => document.getElementById(id);
  const usd = (n) => "$" + Math.round(n).toLocaleString("en-US");

  function render() {
    const t = I18N[state.lang] || I18N.en;
    const sepMo = (state.img ? 30 : 0) + (state.vid ? 35 : 0) + (state.mus ? 10 : 0) + (state.ups ? 10 : 0);
    const sepYr = Math.max(sepMo, 10) * 12;
    // MuseRay pricing: ~10 cr/video (1200 cr = 120 vid), ~3 cr/image (1200 cr = 400 img)
    const creditsNeed = state.videosMo * 10 + state.imagesMo * 3;
    let planYr = 108, planName = t.recPlus;
    if (creditsNeed > 4000) { planYr = 720; planName = t.recUltra; }
    else if (creditsNeed > 1200) { planYr = 288; planName = t.recPro; }

    const saveYr = Math.max(0, sepYr - planYr);
    const maxV = Math.max(sepYr, planYr, 1);

    if (el("mr-h1")) el("mr-h1").innerHTML = t.h1;
    if (el("mr-vid-val")) el("mr-vid-val").textContent = state.videosMo + " videos / mo";
    if (el("mr-img-val")) el("mr-img-val").textContent = state.imagesMo + " images / mo";
    if (el("mr-sep-lbl")) el("mr-sep-lbl").textContent = t.sepLbl;
    if (el("mr-sep-cost")) el("mr-sep-cost").textContent = usd(sepYr) + " / yr";
    if (el("mr-our-lbl")) el("mr-our-lbl").textContent = planName;
    if (el("mr-our-cost")) el("mr-our-cost").textContent = usd(planYr) + " / yr";
    if (el("mr-sep-bar")) el("mr-sep-bar").style.width = Math.max(12, Math.round((sepYr / maxV) * 100)) + "%";
    if (el("mr-our-bar")) el("mr-our-bar").style.width = Math.max(10, Math.round((planYr / maxV) * 100)) + "%";
    if (el("mr-credits")) el("mr-credits").textContent = creditsNeed.toLocaleString("en-US") + " cr / mo";
    if (el("mr-save")) el("mr-save").textContent = usd(saveYr) + " / yr";
    if (el("mr-rec-short")) el("mr-rec-short").textContent = creditsNeed > 4000 ? "Ultra ($60/mo)" : (creditsNeed > 1200 ? "Pro ($24/mo)" : "Plus ($9/mo)");
  }

  root.MuseRayCalc = {
    set lang(v) { state.lang = v; render(); },
    set img(v) { state.img = v; render(); },
    set vid(v) { state.vid = v; render(); },
    set mus(v) { state.mus = v; render(); },
    set ups(v) { state.ups = v; render(); },
    set videosMo(v) { state.videosMo = v; render(); },
    set imagesMo(v) { state.imagesMo = v; render(); },
    render
  };
  document.addEventListener("DOMContentLoaded", render);
})(window);
