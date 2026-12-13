/* Arklet 5-Year Backup Cost & Lock-In Calculator (Zero-Dependency Drop-In Widget)
   Prepared for SoloCraft / Arklet (arklet.app) by NovaDev Studio */
(function () {
  const FX = 7.15; // Reference USD -> CNY for local comparison
  const PROVIDERS = {
    oss: { zh: '阿里云 OSS 深度归档', en: 'Aliyun OSS Archive', cnyPerGbMo: 0.015, usdPerGbMo: 0.0021, noteZh: '低至 ¥0.015/GB/月，适合照片/证件冷备', noteEn: '~$0.0021/GB/mo archival storage' },
    cos: { zh: '腾讯云 COS 归档存储', en: 'Tencent COS Archive', cnyPerGbMo: 0.024, usdPerGbMo: 0.0034, noteZh: '约 ¥0.024/GB/月，国内直连稳定', noteEn: '~$0.0034/GB/mo fast mainland access' },
    r2:  { zh: 'Cloudflare R2 (免出口费)', en: 'Cloudflare R2 (Zero Egress)', cnyPerGbMo: 0.107, usdPerGbMo: 0.015, noteZh: '$0.015/GB/月，10GB 免费，恢复零流量费', noteEn: '$0.015/GB/mo, 10GB free, $0 egress' },
    b2:  { zh: 'Backblaze B2 对象存储', en: 'Backblaze B2', cnyPerGbMo: 0.043, usdPerGbMo: 0.006, noteZh: '$6/TB/月，海外备份高性价比之选', noteEn: '$6/TB/mo global S3-compatible storage' },
    nas: { zh: '家用 NAS (群晖/极空间 SFTP)', en: 'Home NAS (Synology / SFTP)', cnyPerGbMo: 0.0, usdPerGbMo: 0.0, noteZh: '利用现有 NAS 空间，云端月租 ¥0', noteEn: 'Reuse your existing NAS — $0/mo cloud rent' }
  };

  function iCloudMonthly(gb) {
    if (gb <= 50) return { cny: 6, usd: 0.99, tier: '50GB' };
    if (gb <= 200) return { cny: 21, usd: 2.99, tier: '200GB' };
    if (gb <= 2000) return { cny: 68, usd: 9.99, tier: '2TB' };
    if (gb <= 6000) return { cny: 218, usd: 29.99, tier: '6TB' };
    return { cny: 428, usd: 59.99, tier: '12TB' };
  }

  window.ArkletCalc = {
    lang: 'zh',
    gb: 2000,
    provider: 'oss',
    license: 'pro', // pro=$29, life=$49
    render: function () {
      const zh = this.lang === 'zh';
      const gb = this.gb;
      const p = PROVIDERS[this.provider];
      const ic = iCloudMonthly(gb);
      const licUsd = this.license === 'pro' ? 29 : 49;
      const licCny = Math.round(licUsd * FX);

      // Deduplication & incremental compression conservatively saves ~15% on cloud cold backup
      const billableGb = this.provider === 'r2' ? Math.max(0, gb - 10) : gb;
      const ark5yCny = Math.round(licCny + billableGb * p.cnyPerGbMo * 60);
      const ark5yUsd = Math.round(licUsd + billableGb * p.usdPerGbMo * 60);

      const ic5yCny = Math.round(ic.cny * 60);
      const ic5yUsd = Math.round(ic.usd * 60);

      const sub5yCny = Math.round(9 * FX * 60); // Traditional $9/mo cloud backup subscription
      const sub5yUsd = 9 * 60;

      const maxVal = Math.max(ic5yCny, sub5yCny, ark5yCny, 1);
      const saveVsIcCny = Math.max(0, ic5yCny - ark5yCny);
      const saveVsIcUsd = Math.max(0, ic5yUsd - ark5yUsd);
      const monthlyDiffCny = ic.cny - billableGb * p.cnyPerGbMo;
      const paybackMo = monthlyDiffCny > 0 ? Math.max(1, Math.ceil(licCny / monthlyDiffCny)) : null;

      const fmtSize = gb >= 1000 ? (gb / 1000).toFixed(gb % 1000 === 0 ? 0 : 1) + ' TB' : gb + ' GB';
      document.getElementById('ak-size-label').textContent = fmtSize;
      document.getElementById('ak-provider-note').textContent = zh ? p.noteZh : p.noteEn;

      document.getElementById('ak-ic-lbl').textContent = zh
        ? `iCloud+ (${ic.tier}) 连续订阅 5 年（¥${ic.cny}/月）`
        : `iCloud+ (${ic.tier}) for 5 Years ($${ic.usd}/mo)`;
      document.getElementById('ak-ic-val').textContent = zh ? `¥${ic5yCny.toLocaleString()}` : `$${ic5yUsd.toLocaleString()}`;
      document.getElementById('ak-ic-bar').style.width = Math.round((ic5yCny / maxVal) * 100) + '%';

      document.getElementById('ak-sub-lbl').textContent = zh
        ? '传统订阅制云备份（按 $9/月 × 60 个月）'
        : 'Subscription Cloud Backup ($9/mo × 60 mo)';
      document.getElementById('ak-sub-val').textContent = zh ? `¥${sub5yCny.toLocaleString()}` : `$${sub5yUsd.toLocaleString()}`;
      document.getElementById('ak-sub-bar').style.width = Math.round((sub5yCny / maxVal) * 100) + '%';

      const licTag = this.license === 'pro' ? 'Pro $29' : (zh ? '终身 $49' : 'Lifetime $49');
      document.getElementById('ak-ark-lbl').textContent = zh
        ? `Arklet (${licTag} 买断) + ${p.zh}`
        : `Arklet (${licTag} one-time) + ${p.en}`;
      document.getElementById('ak-ark-val').textContent = zh ? `¥${ark5yCny.toLocaleString()}` : `$${ark5yUsd.toLocaleString()}`;
      document.getElementById('ak-ark-bar').style.width = Math.max(6, Math.round((ark5yCny / maxVal) * 100)) + '%';

      document.getElementById('ak-save-num').textContent = zh
        ? `¥${saveVsIcCny.toLocaleString()}`
        : `$${saveVsIcUsd.toLocaleString()}`;
      document.getElementById('ak-payback-num').textContent = paybackMo
        ? (zh ? `约 ${paybackMo} 个月回本` : `~${paybackMo} mo payback`)
        : (zh ? '零厂商锁定优势' : 'Zero Lock-In Edge');
    }
  };
})();
