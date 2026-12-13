/* AIOpsTerm Agentless SSH/Bastion MTTR & Operations ROI Calculator (Zero-Dependency)
   Prepared for AIOpsTerm (aiopsterm.com) by NovaDev Studio */
(function () {
  window.AIOpsCalc = {
    lang: 'zh',
    servers: 60,
    incidents: 12, // per week
    engineers: 4,
    rateUsd: 45,
    render: function () {
      const zh = this.lang === 'zh';
      // Traditional jump-host/manual SSH avg 38 min/incident vs agentless AI terminal ~15 min (60% reduction)
      const savedHrsPerMo = Math.round(((this.incidents * 4.33) * (38 - 15)) / 60);
      // Agent deployment/maintenance overhead avoided (~0.25 hr/server/month for legacy remote daemons)
      const daemonHrsSaved = Math.round(this.servers * 0.25);
      const totalHrs = savedHrsPerMo + daemonHrsSaved;
      const monthlyUsd = totalHrs * this.rateUsd;
      const annualUsd = monthlyUsd * 12;
      const annualCny = Math.round(annualUsd * 7.15);

      document.getElementById('ao-srv-lbl').textContent = this.servers + (zh ? ' 台节点' : ' nodes');
      document.getElementById('ao-inc-lbl').textContent = this.incidents + (zh ? ' 次/周' : ' / wk');
      document.getElementById('ao-eng-lbl').textContent = this.engineers + (zh ? ' 人 SRE/运维' : ' engineers');

      document.getElementById('ao-hrs').textContent = `${totalHrs} ${zh ? '小时 / 月' : 'hrs / mo'}`;
      document.getElementById('ao-save').textContent = zh
        ? `¥${annualCny.toLocaleString()} / 年`
        : `$${annualUsd.toLocaleString()} / yr`;
      document.getElementById('ao-daemons').textContent = zh ? '0 个远端 Agent' : '0 Remote Daemons';

      document.getElementById('ao-breakdown').textContent = zh
        ? `包含：排障平均耗时缩短（约省 ${savedHrsPerMo} 小时/月）+ 免装远端 Agent 省去的堡垒机批量部署与安全审计工时（约省 ${daemonHrsSaved} 小时/月，按团队等效人工时薪 $${this.rateUsd}/h 估算）。`
        : `Includes faster SSH/bastion troubleshooting (~${savedHrsPerMo} hrs/mo saved) plus zero remote-daemon installation & patch overhead (~${daemonHrsSaved} hrs/mo saved at $${this.rateUsd}/hr blended engineering cost).`;
    }
  };
})();
