/* LogBrew vs Sentry / Better Stack / PostHog Interactive Log Volume & Free-Tier Overflow Calculator
   Zero-dependency (< 4KB) embeddable widget prepared for LogBrew (logbrew.co) by NovaDev Studio */
(function () {
  window.LogBrewCalc = {
    lang: 'en',
    gb: 45,
    seats: 5,
    render: function () {
      const en = this.lang === 'en';
      const gb = this.gb;
      const seats = this.seats;

      // LogBrew transparent pricing verified on logbrew.co/pricing: Free <=50GB ($0), Pro $25/mo (up to ~150GB), Business $80/mo (up to ~500GB)
      let lbPlan, lbCost;
      if (gb <= 50) { lbPlan = en ? 'LogBrew Free ($0/mo)' : 'LogBrew 免费版 ($0/月)'; lbCost = 0; }
      else if (gb <= 180) { lbPlan = en ? 'LogBrew Pro ($25/mo)' : 'LogBrew Pro ($25/月)'; lbCost = 25; }
      else { lbPlan = en ? 'LogBrew Business ($80/mo)' : 'LogBrew Business ($80/月)'; lbCost = 80; }

      // Estimated monthly costs once free tiers overflow (Better Stack 3GB, Sentry 5GB, PostHog 10GB)
      const sentryMo = gb <= 5 ? 0 : Math.round(26 * Math.max(1, Math.ceil(seats / 3)) + Math.max(0, gb - 5) * 0.55);
      const bsMo = gb <= 3 ? 0 : Math.round(25 + Math.max(0, gb - 3) * 0.90);
      const phMo = gb <= 10 ? 0 : Math.round(Math.max(0, gb - 10) * 0.45);
      const maxCost = Math.max(lbCost, sentryMo, bsMo, phMo, 25);

      document.getElementById('lb-gb-val').textContent = `${gb} GB / ${en ? 'mo' : '月'}`;
      document.getElementById('lb-seat-val').textContent = `${seats} ${en ? 'devs' : '位开发者'}`;

      document.getElementById('lb-ours-lbl').textContent = lbPlan + (en ? ' — Errors + Logs + Traces + Hosted MCP' : ' — 错误+日志+链路+托管 MCP 全含');
      document.getElementById('lb-ours-cost').textContent = `$${lbCost}/mo`;
      document.getElementById('lb-ours-bar').style.width = (lbCost === 0 ? 4 : Math.max(8, Math.round((lbCost / maxCost) * 100))) + '%';

      document.getElementById('lb-s-lbl').textContent = en
        ? `Sentry (5 GB free overflows at ${gb > 5 ? Math.round((gb / 5) * 10) / 10 + 'x limit' : 'within free'})`
        : `Sentry（5 GB 免费额度${gb > 5 ? '已超出 ' + Math.round((gb / 5) * 10) / 10 + ' 倍' : '未溢出'}）`;
      document.getElementById('lb-s-cost').textContent = `~$${sentryMo}/mo`;
      document.getElementById('lb-s-bar').style.width = Math.max(4, Math.round((sentryMo / maxCost) * 100)) + '%';

      document.getElementById('lb-b-lbl').textContent = en
        ? `Better Stack (3 GB free overflows at ${gb > 3 ? Math.round((gb / 3) * 10) / 10 + 'x limit' : 'within free'})`
        : `Better Stack（3 GB 免费额度${gb > 3 ? '已超出 ' + Math.round((gb / 3) * 10) / 10 + ' 倍' : '未溢出'}）`;
      document.getElementById('lb-b-cost').textContent = `~$${bsMo}/mo`;
      document.getElementById('lb-b-bar').style.width = Math.max(4, Math.round((bsMo / maxCost) * 100)) + '%';

      document.getElementById('lb-p-lbl').textContent = en
        ? `PostHog (10 GB free overflows at ${gb > 10 ? Math.round((gb / 10) * 10) / 10 + 'x limit' : 'within free'})`
        : `PostHog（10 GB 免费额度${gb > 10 ? '已超出 ' + Math.round((gb / 10) * 10) / 10 + ' 倍' : '未溢出'}）`;
      document.getElementById('lb-p-cost').textContent = `~$${phMo}/mo`;
      document.getElementById('lb-p-bar').style.width = Math.max(4, Math.round((phMo / maxCost) * 100)) + '%';

      const avgAlt = Math.round((sentryMo + bsMo) / 2);
      const annSave = Math.max(0, (avgAlt - lbCost) * 12);
      document.getElementById('lb-save-yr').textContent = `$${annSave.toLocaleString()} / ${en ? 'yr' : '年'}`;
      document.getElementById('lb-rec-tier').textContent = lbPlan;
    }
  };
})();
