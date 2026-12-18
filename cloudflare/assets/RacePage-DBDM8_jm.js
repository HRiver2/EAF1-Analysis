import{d as fa,l as Oa,f as Da,g as Ga,o as W,c as Z,b as v,i as St,F as Ae,h as ts,k as Va,n as es,t as D,s as Wa,j as Pe,O as Ua,u as Ya,K as Ka,z as Za,a as xa,y as Ja,v as Qa,x as At,_ as Xa}from"./index-CGOLS2iF.js";import{t as tn}from"./teams-BoJAcNT1.js";import{B as en}from"./Breadcrumbs-BDdfmbFU.js";import{D as sn}from"./DriverName-ZXe0XiBp.js";import{t as an}from"./trackOutline-DhghOtRo.js";function nn(s,at,wt="",kt={}){if(!s||!at||!at.analysis)return()=>{};const it={"Aston Martin '26":"#229971","Audi '26":"#E11D48","Haas '26":"#94A3B8","Ferrari '26":"#DC2626","Mercedes '26":"#06B6D4","Red Bull Racing '26":"#2563EB","Mclaren '26":"#F97316","McLaren '26":"#F97316","Alpine '26":"#EC4899","Williams '26":"#0284C7",RB:"#6366F1","Cadillac '26":"#CA8A04"},B=z=>it[z]||"#64748B",n=z=>String(z??"").replace(/[&<>"']/g,ot=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[ot]),Pt={Soft:"软胎",Medium:"中性胎",Hard:"硬胎",Inter:"半雨胎",Wet:"全雨胎"},J={Soft:"S",Medium:"M",Hard:"H",Inter:"I",Wet:"W"},Dt={Clear:"晴","Light Cloud":"少云",Overcast:"阴","Light Rain":"小雨","Heavy Rain":"大雨",Storm:"暴雨"},Jt={"track-limits":"赛道限制","multiple-warnings":"累计警告",collision:"碰撞相关",warning:"警告","illegal-overtake":"非法超车","pit-procedure":"进站程序",other:"其他"},lt={dry:"干地作战",wet:"湿地雨战",mixed:"干湿转换"},H={stop_count:"停站次数与窗口",pit_timing:"进站时机",tyre_life:"轮胎寿命",weather:"天气变化",pure_pace:"纯粹速度"},P=[{key:"pace_score",label:"圈速",w:20,color:"#0EA5E9"},{key:"consistency_score",label:"稳定",w:12,color:"#3B82F6"},{key:"safety_score",label:"安全",w:12,color:"#10B981"},{key:"racecraft_score",label:"缠斗",w:12,color:"#8B5CF6"},{key:"qual_score",label:"排位",w:10,color:"#EC4899"},{key:"pit_score",label:"进站",w:10,color:"#F59E0B"},{key:"tyre_score",label:"胎管",w:12,color:"#14B8A6"},{key:"ers_score",label:"ERS",w:12,color:"#6366F1"}],_t={"Pit Straight":{x:64,y:80.5,label:"Pit Straight"},"S1 区段":{x:16,y:45,label:"S1"},Hairpin:{x:31.5,y:34,label:"T6 Hairpin"},"S2 区段":{x:58,y:34,label:"S2"},"S3 区段":{x:102,y:39,label:"S3"}};let ve=0;function k({id:z,redFromFrac:ot=-1,ticks:C=[],stops:O=null}){const Q=z||`sg${++ve}`,et=150,st=150,E=118,U=139,mt=135,Gt=270,Ft=(dt,pt)=>[et+dt*Math.cos(pt*Math.PI/180),st+dt*Math.sin(pt*Math.PI/180)],Qt=(dt,pt)=>{const[se,gt]=Ft(E,dt),[ae,ge]=Ft(E,pt),ut=pt-dt>180?1:0;return`M ${se.toFixed(2)} ${gt.toFixed(2)} A ${E} ${E} 0 ${ut} 1 ${ae.toFixed(2)} ${ge.toFixed(2)}`},Vt=Qt(mt,mt+Gt),Xt=ot>0?Qt(mt+Gt*ot,mt+Gt):"",te=(O||[["0%","#0EA5E9"],["34%","#2563EB"],["66%","#7C5CFF"],["88%","#EC4899"],["100%","#EF445B"]]).map(([dt,pt])=>`<stop offset="${dt}" stop-color="${pt}"/>`).join("");let ee="";return C.length&&C.forEach((dt,pt)=>{const se=mt+pt/Math.max(1,C.length-1)*Gt,[gt,ae]=Ft(127,se),[ge,ut]=Ft(131,se),[xe,Rt]=Ft(U,se);ee+=`<line x1="${gt.toFixed(1)}" y1="${ae.toFixed(1)}" x2="${ge.toFixed(1)}" y2="${ut.toFixed(1)}" stroke="var(--ink-3)" stroke-width="1.6" stroke-linecap="round" opacity=".42"/>`,ee+=`<text x="${xe.toFixed(1)}" y="${Rt.toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-family="var(--mono)" font-size="10.5" font-weight="600" fill="var(--ink-3)">${n(dt)}</text>`}),`<svg viewBox="0 0 300 300" aria-hidden="true" data-gauge-id="${Q}">
      <defs>
        <linearGradient id="${Q}grad" gradientUnits="userSpaceOnUse" x1="56" y1="244" x2="244" y2="244">${te}</linearGradient>
      </defs>
      <path d="${Vt}" fill="none" stroke="var(--track-off)" stroke-width="13" stroke-linecap="round" pathLength="100"/>
      ${Xt?`<path d="${Xt}" fill="none" stroke="color-mix(in srgb, #EF445B 24%, var(--track-off))" stroke-width="13" stroke-linecap="round"/>`:""}
      <path class="g-arc-fill" d="${Vt}" fill="none" stroke="url(#${Q}grad)" stroke-width="13" stroke-linecap="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/>
      ${ee}
      <g class="g-ptr-wrap" style="transform:rotate(-135deg)">
        <circle cx="150" cy="48" r="4.8" fill="var(--ui)"/>
      </g>
    </svg>`}const $=new WeakMap;function Et(z,ot,C,O,Q){const et=Math.max(.02,Math.min(1,ot)),st=z.querySelector(".g-arc-fill"),E=z.querySelector(".g-ptr-wrap");if(st&&(st.style.strokeDashoffset=(100-et*100).toFixed(2)),E&&(E.style.transform=`rotate(${(-135+et*270).toFixed(2)}deg)`),C&&typeof O=="number"&&!Number.isNaN(O)){const U=$.get(C);U!=null&&U.raf&&cancelAnimationFrame(U.raf);const mt=(U==null?void 0:U.val)??O;if(window.matchMedia("(prefers-reduced-motion: reduce)").matches||Math.abs(O-mt)<1e-4){C.textContent=Q(O),$.set(C,{val:O,raf:0});return}const Ft=performance.now(),Qt=420,Vt=me=>{const te=Math.min(1,(me-Ft)/Qt),ee=1-Math.pow(1-te,3),dt=mt+(O-mt)*ee;if(C.textContent=Q(dt),te<1){const pt=requestAnimationFrame(Vt);$.set(C,{val:dt,raf:pt})}else C.textContent=Q(O),$.set(C,{val:O,raf:0})},Xt=requestAnimationFrame(Vt);$.set(C,{val:mt,raf:Xt})}else C&&Q&&(C.textContent=Q(O))}function ht(z){z&&(z.classList.remove("g-swap-anim"),z.offsetWidth,z.classList.add("g-swap-anim"))}function Lt(z){if(z==null)return"—";const ot=Math.floor(z/60),C=(z-ot*60).toFixed(3).padStart(6,"0");return`${ot}:${C}`}function he(z,ot){var As,Ps,Rs,Ns,Hs,zs,js,Is,Os,Ds,Gs,Vs,Ws,Us,Ys,Ks,Zs,Js,Qs,Xs,ta;const C=z.record,O=z.analysis,Q=O.session,et=O.overall,st=O.situation,E=O.drivers,U=z.championship,mt=new Map(E.map(t=>[t.name,t])),Gt=(Q.track_en||"LUSAIL").replace(/losail/i,"LUSAIL").toUpperCase(),Ft=/LUSAIL|LOSAIL|QATAR/i.test(Gt),Qt=(ot||"").match(/viewBox="([^"]+)"/i),Vt=Qt?Qt[1]:"0 0 121 85",Xt=(ot||"").match(/<svg[^>]*>([\s\S]*?)<\/svg>/i),me=Xt?Xt[1].replace(/fill="(?!none|url\()[^"]+"/gi,'fill="currentColor"').replace(/stroke="(?!none|url\()[^"]+"/gi,'stroke="currentColor"'):"",te=me.replace(/fill="currentColor"/g,'fill="url(#heroTrackGrad)"'),ee=C.results.slice(0,3).map((t,e)=>`
      <div class="pod-chip">
        <span class="pod-rank ${e===0?"p1":""}">P${t.pos}</span>
        <div class="pod-info">
          <b class="drv-id">${n(t.name)}</b>
          <span>${n(t.team||"")}</span>
        </div>
        <span class="pod-pts">${t.league_points??t.game_points??0} PTS</span>
      </div>`).join(""),dt=Object.entries(et.penalty_causes||{}).sort((t,e)=>e[1]-t[1]).slice(0,2).map(([t,e])=>`${Jt[t]||t} ${e}`).join(" · "),pt=s.querySelector("#hero");pt&&(pt.innerHTML=`
      ${te?`<div class="hero-bg-track" aria-hidden="true"><svg viewBox="${Vt}" fill="none"><defs><linearGradient id="heroTrackGrad" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stop-color="#0EA5E9"/><stop offset="36%" stop-color="#3B82F6"/><stop offset="70%" stop-color="#8B5CF6"/><stop offset="100%" stop-color="#EC4899"/></linearGradient></defs>${te}</svg></div>`:""}
      <div>
        <div class="eyebrow-row">
          <span class="pill is-tonal">${n(kt.leagueLabel||"RINACE")} · ROUND ${C.round??"—"}</span>
          <span class="pill">${n(Q.date)}</span>
          <span class="pill">${Q.field_size} 车 · ${Q.total_laps} 圈</span>
          <span class="pill">气温 ${Q.air_temp}°C / 地温 ${Q.track_temp}°C</span>
        </div>
        <div class="hero-h1-row">
          <h1 class="hero-h1">${n(Gt)}</h1>
          <span class="hero-cn">${n(Q.track)} · 正赛深度分析</span>
        </div>
        <p class="hero-lead">${n(st.thesis.headline)} — ${n(st.thesis.focus)}</p>
        <div class="podium-strip">${ee}</div>
      </div>
      <div class="hero-right">
        <div class="stat-orb-card">
          <div class="stat-orb orb-blue">${et.total_overtakes}</div>
          <div class="stat-orb-meta"><b>有效赛道超车</b><span>原始 ${et.raw_overtakes} · 进站让位 ${et.pit_induced_overtakes}</span></div>
        </div>
        <div class="stat-orb-card">
          <div class="stat-orb orb-rose">${et.total_collisions}</div>
          <div class="stat-orb-meta"><b>全场碰撞事件</b><span>赛道接触频繁</span></div>
        </div>
        <div class="stat-orb-card">
          <div class="stat-orb orb-amber">${et.total_penalties}</div>
          <div class="stat-orb-meta"><b>罚则事件</b><span>${n(dt)}</span></div>
        </div>
        <div class="stat-orb-card">
          <div class="stat-orb is-wide orb-purple">${n(((As=et.fastest_lap)==null?void 0:As.time)||"—")}</div>
          <div class="stat-orb-meta"><b>全场最快圈</b><span class="drv-id" style="font-size:12px;">${n(((Ps=et.fastest_lap)==null?void 0:Ps.name)||"")}</span></div>
        </div>
      </div>`);const se=C.results.map(t=>{var d;const e=mt.get(t.name),a=t.grid!=null&&!t.dnf?t.grid-t.pos:null,h=a==null?'<span class="mut">—</span>':a>0?`<span class="up">+${a}</span>`:a<0?`<span class="dn">${a}</span>`:'<span class="mut">0</span>',o=((e==null?void 0:e.stints_visual)||[]).map(r=>`<span class="tyre tyre-${J[r]||"H"}">${J[r]||r[0]}</span>`).join(" "),l=((d=et.fastest_lap)==null?void 0:d.name)===t.name;return`<tr>
        <td><span class="pos-chip">P${t.pos}</span></td>
        <td><span style="display:inline-flex;align-items:center;gap:7px;"><i class="tdot" style="background:${B(t.team)}"></i><span class="drv-id">${n(t.name)}</span></span></td>
        <td class="mut">${n(t.team||"—")}</td>
        <td class="r mono">P${t.grid??"—"}</td>
        <td class="r mono">${h}</td>
        <td>${o||'<span class="mut">—</span>'}</td>
        <td class="r mono ${l?"fl-txt":""}">${n(t.best||"—")}</td>
        <td class="r mono"><b>${t.league_points??t.game_points??0}</b></td>
      </tr>`}).join("");if(s.querySelector("#resultsCard").innerHTML=`
      <h3 class="card-h">正赛成绩总表（16 位车手）<span class="pill">按官方赛后积分</span></h3>
      <div class="tbl-wrap"><table class="rtbl">
        <thead><tr><th>名次</th><th>车手</th><th>车队</th><th class="r">发车</th><th class="r">进位</th><th>轮胎策略</th><th class="r">最快圈</th><th class="r">积分</th></tr></thead>
        <tbody>${se}</tbody>
      </table></div>`,U){const t=typeof U.leader=="object"?(Rs=U.leader)==null?void 0:Rs.name:U.leader,e=U.top||[],a=U.isFinal?0:Math.max(0,(U.roundCount||0)-(U.round||0)),h=Math.max(...((Ns=z.pointsRule)==null?void 0:Ns.table)||[25]),o=a*h,l=r=>{var c,S,x;const g=e[r];return g?r===0&&(a===0||g.after-(((c=e[1])==null?void 0:c.after)??0)>o)?{cls:"gold",label:a===0?"总冠军":"锁定总冠军"}:r===1&&(a===0||e[0].after-g.after>o&&g.after-(((S=e[2])==null?void 0:S.after)??0)>o)?{cls:"silver",label:a===0?"总亚军":"锁定总亚军"}:r===2&&(a===0||e[1].after-g.after>o&&g.after-(((x=e[3])==null?void 0:x.after)??0)>o)?{cls:"bronze",label:a===0?"总季军":"锁定总季军"}:null:null},d=e.slice(0,10).map((r,g)=>{const c=r.delta||0,S=c>0?`<span class="up">▲${c}</span>`:c<0?`<span class="dn">▼${Math.abs(c)}</span>`:'<span class="mut">—</span>',x=l(g),_=x?`<span class="pos-medal clinch-${x.cls}" title="${x.label}">P${r.pos}</span>`:`<span class="pos-chip">P${r.pos}</span>`;return`<tr class="${x?`is-clinch-${x.cls}`:""}"${x?` title="${x.label}"`:""}>
          <td>${_}</td>
          <td><span class="drv-id">${n(r.name)}</span></td>
          <td class="r mono">${S}</td>
          <td class="r mono">${r.gain?`<span class="up">+${r.gain}</span>`:'<span class="mut">0</span>'}</td>
          <td class="r mono"><b>${r.after}</b></td>
        </tr>`}).join("");s.querySelector("#champCard").innerHTML=`
        <h3 class="card-h">赛季积分榜变化 <span class="pill is-tonal">R${U.round} / ${U.roundCount}${a>0?` · 余 ${a} 站`:" · 已收官"}</span></h3>
        <div class="grid-2" style="gap:10px;margin-bottom:14px;">
          <div class="sub-card">
            <span class="mut" style="font-size:11.5px;">榜首领跑</span>
            <div style="margin-top:4px;"><span class="drv-id" style="font-size:17px;">${n(t)}</span></div>
            <div class="mono mut" style="font-size:12px;margin-top:4px;">领先第 2 名 ${U.gap} 分（剩余上限 ${o} 分）</div>
          </div>
          <div class="sub-card">
            <span class="mut" style="font-size:11.5px;">本场格局</span>
            <div style="font-size:13px;line-height:1.5;margin-top:4px;">${n(U.summary||"")}</div>
          </div>
        </div>
        <div class="tbl-wrap"><table class="rtbl">
          <thead><tr><th>位次</th><th>车手</th><th class="r">变动</th><th class="r">本场</th><th class="r">总分</th></tr></thead>
          <tbody>${d}</tbody>
        </table></div>`}else{const t=s.querySelector("#champCard");t&&(t.style.display="none");const e=s.querySelector(".grid-results");e&&(e.style.gridTemplateColumns="1fr")}const gt=[...E].filter(t=>(t.top_speed||0)>0).sort((t,e)=>e.top_speed-t.top_speed),ae=((Hs=gt[0])==null?void 0:Hs.top_speed)||355,ge=Math.min(...gt.map(t=>t.top_speed));let ut=0;s.querySelector("#speedCockpit").innerHTML=`
      <div class="gauge-panel">
        <div class="gauge-nav">
          <button type="button" class="g-arrow" id="spdPrev" aria-label="上一位车手">←</button>
          <div class="g-who" id="spdWho">
            <div class="g-who-name"><i class="tdot" id="spdDot"></i><span class="drv-id" id="spdName"></span></div>
            <div class="g-who-sub" id="spdSub"></div>
          </div>
          <button type="button" class="g-arrow" id="spdNext" aria-label="下一位车手">→</button>
        </div>
        <div class="gauge-box" id="spdGaugeBox">
          ${k({id:"spdG",redFromFrac:.81,ticks:["280","300","320","340","360"]})}
          <div class="g-center">
            <span class="g-tag" id="spdTag"></span>
            <strong class="g-val" id="spdVal"></strong>
            <span class="g-unit">KM/H · TOP SPEED</span>
            <span class="g-sub" id="spdCtx"></span>
          </div>
        </div>
        <div class="g-metrics">
          <div class="g-m"><b>${ae.toFixed(1)}</b><span>全场极速</span></div>
          <div class="g-m"><b id="spdDiff"></b><span>距榜首差</span></div>
          <div class="g-m"><b id="spdOv"></b><span>有效超车</span></div>
        </div>
      </div>
      <div>
        <h3 class="card-h">全场 ${gt.length} 位车手极速排行 <span class="pill">点击任意车手平滑切换仪表</span></h3>
        <div class="rank-grid-2" id="spdList">
          ${gt.map((t,e)=>{const a=Math.max(12,(t.top_speed-(ge-6))/(ae-(ge-6))*100);return`<button type="button" class="rank-row" data-sidx="${e}">
              <span class="rank-num">${e+1}</span>
              <span class="rank-name"><i class="tdot" style="background:${B(t.team)}"></i><span class="drv-id">${n(t.name)}</span></span>
              <span class="bar-track"><span class="bar-fill" style="width:${a.toFixed(1)}%"></span></span>
              <span class="rank-val">${t.top_speed.toFixed(1)} <span class="mut" style="font-weight:500;font-size:10.5px;">km/h</span></span>
            </button>`}).join("")}
        </div>
      </div>`;function xe(t=!0){const e=gt[ut],a=Math.max(.05,Math.min(1,(e.top_speed-280)/80)),h=(e.top_speed-ae).toFixed(1);s.querySelector("#spdDot").style.background=B(e.team),s.querySelector("#spdName").textContent=e.name,s.querySelector("#spdSub").textContent=`SPEED TRAP #${ut+1} / ${gt.length} · ${e.team||""}`,s.querySelector("#spdTag").textContent=ut===0?"SPEED KING":`${h} KM/H`,s.querySelector("#spdCtx").textContent=`完赛 P${e.finish} · 排位 P${e.qual_pos??"—"}`,s.querySelector("#spdDiff").textContent=ut===0?"0.0":h,s.querySelector("#spdOv").textContent=`${e.ov_made??0} 次`,t&&ht(s.querySelector("#spdWho")),Et(s.querySelector("#spdGaugeBox"),a,s.querySelector("#spdVal"),e.top_speed,o=>o.toFixed(1)),document.querySelectorAll("#spdList [data-sidx]").forEach(o=>o.classList.toggle("is-active",Number(o.dataset.sidx)===ut))}s.querySelector("#spdPrev").onclick=()=>{ut=(ut-1+gt.length)%gt.length,xe(!0)},s.querySelector("#spdNext").onclick=()=>{ut=(ut+1)%gt.length,xe(!0)},document.querySelectorAll("#spdList [data-sidx]").forEach(t=>{t.onclick=()=>{ut=Number(t.dataset.sidx),xe(!0)}}),xe(!1);const Rt=((zs=st.ers)==null?void 0:zs.rows)||[];let Wt=0;if(Rt.length){let t=function(e=!0){const a=Rt[Wt],h=a.eff!=null?a.eff*100:0,o=Math.max(.05,Math.min(1,(h-60)/45));s.querySelector("#ersDot").style.background=B(a.team),s.querySelector("#ersName").textContent=a.name,s.querySelector("#ersSub").textContent=`ERS #${Wt+1} / ${Rt.length} · 效率第 ${a.eff_rank??"—"} 名`,s.querySelector("#ersTag").textContent=a.eff_verdict||"ERS",s.querySelector("#ersCtx").textContent=`净耗 ${a.net>0?"+":""}${a.net.toFixed(1)} MJ · 枯竭 ${a.depleted_laps} 圈`,s.querySelector("#ersDep").textContent=`${a.deploy.toFixed(1)} MJ`,s.querySelector("#ersHar").textContent=`${a.harvest.toFixed(1)} MJ`,s.querySelector("#ersMin").textContent=`${a.min_store_mj.toFixed(2)} MJ`,e&&ht(s.querySelector("#ersWho")),Et(s.querySelector("#ersGaugeBox"),o,s.querySelector("#ersVal"),h,l=>`${l.toFixed(1)}%`),document.querySelectorAll("#ersTbody [data-eidx]").forEach(l=>l.classList.toggle("is-active",Number(l.dataset.eidx)===Wt))};s.querySelector("#ersCockpit").innerHTML=`
        <div class="gauge-panel">
          <div class="gauge-nav">
            <button type="button" class="g-arrow" id="ersPrev" aria-label="上一位">←</button>
            <div class="g-who" id="ersWho">
              <div class="g-who-name"><i class="tdot" id="ersDot"></i><span class="drv-id" id="ersName"></span></div>
              <div class="g-who-sub" id="ersSub"></div>
            </div>
            <button type="button" class="g-arrow" id="ersNext" aria-label="下一位">→</button>
          </div>
          <div class="gauge-box" id="ersGaugeBox">
            ${k({id:"ersG",ticks:["60%","72%","84%","96%","105%"],stops:[["0%","#F59E0B"],["40%","#0EA5E9"],["75%","#3B82F6"],["100%","#10B981"]]})}
            <div class="g-center">
              <span class="g-tag" id="ersTag"></span>
              <strong class="g-val" id="ersVal"></strong>
              <span class="g-unit">回收 / 部署效率</span>
              <span class="g-sub" id="ersCtx"></span>
            </div>
          </div>
          <div class="g-metrics">
            <div class="g-m"><b id="ersDep"></b><span>总部署</span></div>
            <div class="g-m"><b id="ersHar"></b><span>总回收</span></div>
            <div class="g-m"><b id="ersMin"></b><span>最低余电</span></div>
          </div>
        </div>
        <div>
          <h3 class="card-h">全场 ERS 能量遥测明细 <span class="pill">${n(st.ers.coverage_note||"全量覆盖")}</span></h3>
          <div class="tbl-wrap"><table class="rtbl">
            <thead><tr><th>车手</th><th class="r">部署 MJ</th><th class="r">回收 MJ</th><th class="r">净值</th><th class="r">峰值/圈</th><th class="r">均余电</th><th class="r">效率</th><th>评级</th></tr></thead>
            <tbody id="ersTbody">
              ${Rt.map((e,a)=>`
                <tr class="is-click" data-eidx="${a}">
                  <td><span style="display:inline-flex;align-items:center;gap:6px;"><i class="tdot" style="background:${B(e.team)}"></i><span class="drv-id">${n(e.name)}</span>${e.stale?" ⛔":""}</span></td>
                  <td class="r mono">${e.deploy.toFixed(1)}</td>
                  <td class="r mono">${e.harvest.toFixed(1)}</td>
                  <td class="r mono ${e.net>=0?"up":"dn"}">${e.net>0?"+":""}${e.net.toFixed(1)}</td>
                  <td class="r mono">${e.max_deploy.toFixed(2)}</td>
                  <td class="r mono">${e.avg_store_mj.toFixed(2)}</td>
                  <td class="r mono"><b>${e.eff!=null?(e.eff*100).toFixed(1)+"%":"—"}</b></td>
                  <td><span class="pill ${e.eff_verdict==="高效"?"is-pos":e.eff_verdict==="高耗"?"is-neg":""}" style="height:22px;font-size:11px;">${n(e.eff_verdict||"—")}</span></td>
                </tr>`).join("")}
            </tbody>
          </table></div>
        </div>`,s.querySelector("#ersPrev").onclick=()=>{Wt=(Wt-1+Rt.length)%Rt.length,t(!0)},s.querySelector("#ersNext").onclick=()=>{Wt=(Wt+1)%Rt.length,t(!0)},document.querySelectorAll("#ersTbody [data-eidx]").forEach(e=>{e.onclick=()=>{Wt=Number(e.dataset.eidx),t(!0)}}),t(!1)}const Nt=[...E].filter(t=>t.qual_pos!=null).sort((t,e)=>t.qual_pos-e.qual_pos),Re=Math.min(...Nt.map(t=>t.qual_best_ms||9e9)),Ne=Math.max(1.6,...Nt.map(t=>t.qual_best_ms?(t.qual_best_ms-Re)/1e3:0)),He=[0,1,2].map(t=>Math.min(...Nt.map(e=>{var a;return((a=e.qual_sector_bests_ms)==null?void 0:a[`sector-${t+1}`])||9e9})));let ne=0;if(Nt.length){let t=function(e=!0){var l;const a=Nt[ne],h=a.qual_best_ms?(a.qual_best_ms-Re)/1e3:Ne,o=Math.max(.06,Math.min(1,1-h/(Ne*1.05)));s.querySelector("#qDot").style.background=B(a.team),s.querySelector("#qName").textContent=a.name,s.querySelector("#qSub").textContent=`QUAL P${a.qual_pos} · 正赛完赛 P${a.finish}`,s.querySelector("#qTag").textContent=h===0?"POLE POSITION":`+${h.toFixed(3)}s`,s.querySelector("#qCtx").textContent=`排位分 ${((l=a.qual_score)==null?void 0:l.toFixed(1))??"—"} · 有效圈 ${a.qual_valid_laps??"—"}`,s.querySelector("#qSectors").innerHTML=[1,2,3].map(d=>{var S,x;const r=(S=a.qual_sector_bests_ms)==null?void 0:S[`sector-${d}`],g=((x=a.qual_sector_bests)==null?void 0:x[`sector-${d}`])||"—",c=r&&r===He[d-1];return`<div class="g-m"><b class="${c?"fl-txt":""}">${n(g)}</b><span>S${d}${c?" · 紫标":""}</span></div>`}).join(""),e&&ht(s.querySelector("#qWho")),Et(s.querySelector("#qGaugeBox"),o,s.querySelector("#qVal"),a.qual_best_ms?a.qual_best_ms/1e3:null,d=>d?Lt(d):"—"),document.querySelectorAll("#qTbody [data-qidx]").forEach(d=>d.classList.toggle("is-active",Number(d.dataset.qidx)===ne))};s.querySelector("#qualCockpit").innerHTML=`
        <div class="gauge-panel">
          <div class="gauge-nav">
            <button type="button" class="g-arrow" id="qPrev" aria-label="上一位">←</button>
            <div class="g-who" id="qWho">
              <div class="g-who-name"><i class="tdot" id="qDot"></i><span class="drv-id" id="qName"></span></div>
              <div class="g-who-sub" id="qSub"></div>
            </div>
            <button type="button" class="g-arrow" id="qNext" aria-label="下一位">→</button>
          </div>
          <div class="gauge-box" id="qGaugeBox">
            ${k({id:"qualG",ticks:[`+${Ne.toFixed(1)}s`,`+${(Ne*.5).toFixed(1)}s`,"POLE"]})}
            <div class="g-center">
              <span class="g-tag" id="qTag"></span>
              <strong class="g-val" id="qVal" style="font-size:26px;"></strong>
              <span class="g-unit">QUALIFYING BEST</span>
              <span class="g-sub" id="qCtx"></span>
            </div>
          </div>
          <div class="g-metrics" id="qSectors"></div>
        </div>
        <div>
          <h3 class="card-h">排位综合成绩与三段最快 <span class="pill is-fl">紫色 = 全场最快</span></h3>
          <div class="tbl-wrap"><table class="rtbl">
            <thead><tr><th>排位</th><th>车手</th><th class="r">最快圈</th><th class="r">距杆位</th><th class="r">S1</th><th class="r">S2</th><th class="r">S3</th></tr></thead>
            <tbody id="qTbody">
              ${Nt.map((e,a)=>{var g,c,S,x,_,L;const h=e.qual_best_ms?(e.qual_best_ms-Re)/1e3:null,o=e.qual_best_ms===Re,l=((g=e.qual_sector_bests_ms)==null?void 0:g["sector-1"])===He[0],d=((c=e.qual_sector_bests_ms)==null?void 0:c["sector-2"])===He[1],r=((S=e.qual_sector_bests_ms)==null?void 0:S["sector-3"])===He[2];return`<tr class="is-click" data-qidx="${a}">
                  <td><b class="mono">P${e.qual_pos}</b></td>
                  <td><span style="display:inline-flex;align-items:center;gap:6px;"><i class="tdot" style="background:${B(e.team)}"></i><span class="drv-id">${n(e.name)}</span></span></td>
                  <td class="r mono ${o?"fl-txt":""}">${n(e.qual_best_str||"—")}</td>
                  <td class="r mono mut">${h==null?"—":h===0?"POLE":`+${h.toFixed(3)}s`}</td>
                  <td class="r mono ${l?"fl-txt":""}">${n(((x=e.qual_sector_bests)==null?void 0:x["sector-1"])||"—")}</td>
                  <td class="r mono ${d?"fl-txt":""}">${n(((_=e.qual_sector_bests)==null?void 0:_["sector-2"])||"—")}</td>
                  <td class="r mono ${r?"fl-txt":""}">${n(((L=e.qual_sector_bests)==null?void 0:L["sector-3"])||"—")}</td>
                </tr>`}).join("")}
            </tbody>
          </table></div>
        </div>`,s.querySelector("#qPrev").onclick=()=>{ne=(ne-1+Nt.length)%Nt.length,t(!0)},s.querySelector("#qNext").onclick=()=>{ne=(ne+1)%Nt.length,t(!0)},document.querySelectorAll("#qTbody [data-qidx]").forEach(e=>{e.onclick=()=>{ne=Number(e.dataset.qidx),t(!0)}}),t(!1)}const ie=[...E].filter(t=>(t.ov_made||0)>0).sort((t,e)=>e.ov_made-t.ov_made),ze=((js=ie[0])==null?void 0:js.ov_made)||1;let Ht=0;s.querySelector("#overtakeCockpit").innerHTML=`
      <div class="gauge-panel">
        <div class="gauge-nav">
          <button type="button" class="g-arrow" id="ovPrev" aria-label="上一位">←</button>
          <div class="g-who" id="ovWho">
            <div class="g-who-name"><i class="tdot" id="ovDot"></i><span class="drv-id" id="ovName"></span></div>
            <div class="g-who-sub" id="ovSub"></div>
          </div>
          <button type="button" class="g-arrow" id="ovNext" aria-label="下一位">→</button>
        </div>
        <div class="gauge-box" id="ovGaugeBox">
          ${k({id:"ovG",ticks:["0",String(Math.round(ze*.5)),String(ze)]})}
          <div class="g-center">
            <span class="g-tag" id="ovTag"></span>
            <strong class="g-val" id="ovVal"></strong>
            <span class="g-unit">次有效超车</span>
            <span class="g-sub" id="ovCtx"></span>
          </div>
        </div>
        <div class="g-metrics">
          <div class="g-m"><b>${et.total_overtakes}</b><span>全场有效</span></div>
          <div class="g-m"><b>${et.raw_overtakes}</b><span>原始事件</span></div>
          <div class="g-m"><b>${et.pit_induced_overtakes}</b><span>进站让位</span></div>
        </div>
      </div>
      <div>
        <h3 class="card-h">全场超车归属排行 <span class="pill">点击任意车手平滑切换仪表</span></h3>
        <div class="rank-grid-2" id="ovList">
          ${ie.map((t,e)=>`
            <button type="button" class="rank-row" data-oidx="${e}">
              <span class="rank-num">${e+1}</span>
              <span class="rank-name"><i class="tdot" style="background:${B(t.team)}"></i><span class="drv-id">${n(t.name)}</span></span>
              <span class="bar-track"><span class="bar-fill" style="width:${(t.ov_made/ze*100).toFixed(1)}%"></span></span>
              <span class="rank-val">${t.ov_made} <span class="mut" style="font-size:10.5px;">/ 被超 ${t.ov_lost??0}</span></span>
            </button>`).join("")}
        </div>
      </div>`;function je(t=!0){const e=ie[Ht],a=et.total_overtakes?Math.round(e.ov_made/et.total_overtakes*100):0,h=(e.ov_made||0)-(e.ov_lost||0),o=Math.max(.06,e.ov_made/ze);s.querySelector("#ovDot").style.background=B(e.team),s.querySelector("#ovName").textContent=e.name,s.querySelector("#ovSub").textContent=`OVERTAKE #${Ht+1} / ${ie.length} · 占全场 ${a}%`,s.querySelector("#ovTag").textContent=Ht===0?"超车王":`净 ${h>=0?"+":""}${h}`,s.querySelector("#ovCtx").textContent=`被超 ${e.ov_lost??0} 次 · 缠斗分 ${e.racecraft_score??"—"}`,t&&ht(s.querySelector("#ovWho")),Et(s.querySelector("#ovGaugeBox"),o,s.querySelector("#ovVal"),e.ov_made,l=>String(Math.round(l))),document.querySelectorAll("#ovList [data-oidx]").forEach(l=>l.classList.toggle("is-active",Number(l.dataset.oidx)===Ht))}s.querySelector("#ovPrev").onclick=()=>{Ht=(Ht-1+ie.length)%ie.length,je(!0)},s.querySelector("#ovNext").onclick=()=>{Ht=(Ht+1)%ie.length,je(!0)},document.querySelectorAll("#ovList [data-oidx]").forEach(t=>{t.onclick=()=>{Ht=Number(t.dataset.oidx),je(!0)}}),je(!1);const ke=((Is=st.timeline)==null?void 0:Is.per_lap)||[];if(ke.length){const d=Math.max(10,...ke.map(c=>Math.max(c.overtake||0,c.collision||0))),r=516/ke.length;let g="";ke.forEach((c,S)=>{const x=32+S*r,_=(c.overtake||0)/d*179,L=(c.collision||0)/d*179;g+=`<rect x="${(x+2).toFixed(1)}" y="${(197-_).toFixed(1)}" width="${Math.max(4,r*.44).toFixed(1)}" height="${_.toFixed(1)}" rx="3" fill="#3B82F6"/>`,g+=`<rect x="${(x+r*.5).toFixed(1)}" y="${(197-L).toFixed(1)}" width="${Math.max(4,r*.38).toFixed(1)}" height="${L.toFixed(1)}" rx="3" fill="#F43F5E"/>`,(S%2===0||S===ke.length-1)&&(g+=`<text x="${(x+r/2).toFixed(1)}" y="215" text-anchor="middle" font-family="var(--mono)" font-size="10.5" fill="var(--ink-3)">L${c.lap}</text>`)}),s.querySelector("#rhythmCard").innerHTML=`
        <h3 class="card-h">逐圈超车与碰撞节奏 <span class="pill">蓝 = 超车 · 粉 = 碰撞</span></h3>
        <div class="chart-box"><svg viewBox="0 0 560 225">${g}</svg></div>
        <div class="grid-2" style="gap:8px;margin-top:12px;">
          ${(((Os=st.combat)==null?void 0:Os.rivalry)||[]).slice(0,6).map(c=>`
            <div class="sub-card" style="padding:9px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <span class="drv-id" style="font-size:12.5px;">${n(c.a)} <span class="mut">↔</span> ${n(c.b)}</span>
              <span class="pill is-tonal" style="height:22px;font-size:11px;">${c.n} 次</span>
            </div>`).join("")}
        </div>`}const ss=O.overtake_zones||[],le=ss.slice(0,8),as=Math.max(1,...le.map(t=>t.count||0));let _e=0;const Ut=["#2563EB","#0EA5E9","#8B5CF6","#EC4899","#F59E0B","#10B981","#F97316","#6366F1"];function ws(){const t=Ft?le.map((l,d)=>{const r=_t[l.zone]||{x:60,y:42,label:l.zone},g=Ut[d%Ut.length],c=4.2+Math.sqrt((l.count||1)/as)*5.2,S=d===_e;return`<g class="zone-pin ${S?"is-active":""}" data-zidx="${d}">
          <circle cx="${r.x}" cy="${r.y}" r="${(c+(S?4.5:2.5)).toFixed(1)}" fill="${g}" opacity="${S?.3:.16}"/>
          <circle cx="${r.x}" cy="${r.y}" r="${c.toFixed(1)}" fill="${g}" stroke="var(--surface)" stroke-width="1.4"/>
          <text x="${r.x}" y="${r.y}" text-anchor="middle" dominant-baseline="central" font-family="var(--mono)" font-size="4.6" font-weight="700" fill="#FFFFFF">${l.count}</text>
        </g>`}).join(""):"",e=le.map((l,d)=>`
        <button type="button" class="zone-list-btn ${d===_e?"is-active":""}" data-zidx="${d}">
          <span style="display:inline-flex;align-items:center;gap:6px;font-size:12.5px;font-weight:600;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
            <i class="tdot" style="background:${Ut[d%Ut.length]};flex:none;"></i>${n(l.zone)}${l.sector?` <small class="mut mono">${n(l.sector)}</small>`:""}
          </span>
          <span class="bar-track"><span class="bar-fill" style="width:${(l.count/as*100).toFixed(1)}%;background:${Ut[d%Ut.length]}"></span></span>
          <span class="mono r" style="font-size:12px;font-weight:700;">${l.count}次</span>
        </button>`).join(""),a=le[_e],o=me?`<svg id="combatMapSvg" viewBox="${Ft?"-6 -4 133 96":Vt}" preserveAspectRatio="xMidYMid meet" fill="none">
             <g class="track-base-g" style="color:var(--ink-3);opacity:.48;">${me}</g>
             <g class="zone-pins-g">${t}</g>
           </svg>`:'<div class="mut mono" style="padding:28px 0;text-align:center;font-size:12px;">暂无赛道矢量图</div>';if(s.querySelector("#combatCard").innerHTML=`
        <h3 class="card-h">2D 赛道超车热点分布图 <span class="pill is-tonal">${n(a?`${a.zone} · ${a.count} 次`:Q.track||"赛道")}${ss.length>8?` · Top 8/${ss.length}`:""}</span></h3>
        <div class="zone-map-grid">
          <div class="zone-map-box">
            ${o}
            <div class="mut mono" style="font-size:11px;text-align:center;margin-top:8px;">点按赛道圆标或右侧区段可高亮对应超车热点</div>
          </div>
          <div style="display:grid;gap:5px;">${e||'<p class="mut" style="font-size:12.5px;">本场暂无分区段超车统计。</p>'}</div>
        </div>`,!Ft&&le.length){const l=s.querySelector("#combatMapSvg"),d=l?l.querySelector(".track-base-g path"):null,r=l?l.querySelector(".zone-pins-g"):null;if(d&&r&&typeof d.getTotalLength=="function"){const g=d.getTotalLength();if(g>10){const c={S1:0,S2:0,S3:0,O:0},S={S1:0,S2:0,S3:0,O:0};le.forEach(L=>{const i=["S1","S2","S3"].includes(L.sector)?L.sector:"O";S[i]++});const x={S1:[.06,.32],S2:[.37,.65],S3:[.7,.94],O:[.15,.85]},_=le.map((L,i)=>{const A=["S1","S2","S3"].includes(L.sector)?L.sector:"O",X=c[A]++,I=Math.max(1,S[A]),[V,M]=x[A],p=I===1?(V+M)/2:V+(M-V)*(X/(I-1)),f=d.getPointAtLength(p*g),b=Ut[i%Ut.length],N=3.8+Math.sqrt((L.count||1)/as)*4.6,Y=i===_e;return`<g class="zone-pin ${Y?"is-active":""}" data-zidx="${i}">
                <circle cx="${f.x.toFixed(1)}" cy="${f.y.toFixed(1)}" r="${(N+(Y?4.2:2.2)).toFixed(1)}" fill="${b}" opacity="${Y?.34:.18}"/>
                <circle cx="${f.x.toFixed(1)}" cy="${f.y.toFixed(1)}" r="${N.toFixed(1)}" fill="${b}" stroke="var(--surface)" stroke-width="1.3"/>
                <text x="${f.x.toFixed(1)}" y="${f.y.toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-family="var(--mono)" font-size="4.4" font-weight="700" fill="#FFFFFF">${L.count}</text>
              </g>`}).join("");r.innerHTML=_}}}s.querySelectorAll("#combatCard [data-zidx]").forEach(l=>{l.onclick=()=>{_e=Number(l.dataset.zidx),ws()}})}ws();const zt=new Set(E.slice(0,6).map(t=>t.index)),Yt=Q.total_laps||20;function ks(){s.querySelector("#chartDriverChips").innerHTML=E.map(p=>`
        <button type="button" class="chip-btn ${zt.has(p.index)?"is-active":""}" data-cidx="${p.index}">
          <i class="tdot" style="background:${B(p.team)}"></i>P${p.finish} <span class="drv-id">${n(p.name)}</span>
        </button>`).join(""),document.querySelectorAll("#chartDriverChips [data-cidx]").forEach(p=>{p.onclick=()=>{const f=Number(p.dataset.cidx);zt.has(f)&&zt.size>1?zt.delete(f):zt.add(f),ks()}});const t=560,e=264,a=34,h=16,o=16,l=28,d=O.position_history||{},r=p=>a+p/Math.max(1,Yt)*(t-a-h),g=p=>o+(p-1)/Math.max(1,E.length-1)*(e-o-l);let c="";for(const p of[1,4,8,12,16]){const f=g(p);c+=`<line x1="${a}" y1="${f.toFixed(1)}" x2="${t-h}" y2="${f.toFixed(1)}" stroke="var(--track-off)" stroke-width="1"/>`,c+=`<text x="${a-6}" y="${f.toFixed(1)}" text-anchor="end" dominant-baseline="central" font-family="var(--mono)" font-size="10.5" fill="var(--ink-3)">P${p}</text>`}for(const p of[0,5,10,15,Yt])c+=`<text x="${r(p).toFixed(1)}" y="${e-8}" text-anchor="middle" font-family="var(--mono)" font-size="10.5" fill="var(--ink-3)">${p===0?"Grid":"L"+p}</text>`;let S="";E.forEach(p=>{const f=d[p.name]||d[String(p.index)]||[];if(!f.length)return;const b=zt.has(p.index),N=f.map(Y=>{const It=Y["lap-number"]??Y.lap??0,qe=Y.position??Y.pos??16;return`${r(It).toFixed(1)},${g(qe).toFixed(1)}`}).join(" ");S+=`<polyline fill="none" points="${N}" stroke="${b?B(p.team):"var(--track-off)"}" stroke-width="${b?2.6:1}" opacity="${b?.95:.4}" stroke-linejoin="round" stroke-linecap="round"/>`}),s.querySelector("#posChartCard").innerHTML=`
        <h4 class="card-h" style="margin-bottom:8px;">逐圈位置走势（Grid → L${Yt}）<span class="mut" style="font-size:11.5px;">已选 ${zt.size} 人</span></h4>
        <div class="chart-box"><svg viewBox="0 0 ${t} ${e}">${c}${S}</svg></div>`;const x=O.curves||{},_=[];E.forEach(p=>{if(!zt.has(p.index))return;(x[String(p.index)]||[]).forEach(b=>{const N=b!=null&&b.ms?b.ms/1e3:null;N&&N>75&&N<105&&_.push(N)})});const L=Math.max(82,Math.floor((_.length?Math.min(..._):84)-.5)),i=Math.min(96,Math.ceil((_.length?Math.max(..._):92)+.5)),A=p=>a+(p-1)/Math.max(1,Yt-1)*(t-a-h),X=p=>o+(p-L)/Math.max(1,i-L)*(e-o-l);let I="";for(let p=0;p<=4;p++){const f=L+p/4*(i-L),b=X(f);I+=`<line x1="${a}" y1="${b.toFixed(1)}" x2="${t-h}" y2="${b.toFixed(1)}" stroke="var(--track-off)" stroke-width="1"/>`,I+=`<text x="${a-4}" y="${b.toFixed(1)}" text-anchor="end" dominant-baseline="central" font-family="var(--mono)" font-size="10.5" fill="var(--ink-3)">${f.toFixed(1)}</text>`}for(const p of[1,5,10,15,Yt])I+=`<text x="${A(p).toFixed(1)}" y="${e-8}" text-anchor="middle" font-family="var(--mono)" font-size="10.5" fill="var(--ink-3)">L${p}</text>`;const V=X(Math.min(i,Math.max(L,st.thesis.field_median_pace||86)));I+=`<line x1="${a}" y1="${V.toFixed(1)}" x2="${t-h}" y2="${V.toFixed(1)}" stroke="var(--ui)" stroke-width="1.2" stroke-dasharray="4 4" opacity=".55"/>`;let M="";E.forEach(p=>{if(!zt.has(p.index))return;const f=x[String(p.index)]||[],b=[];f.forEach(N=>{const Y=N!=null&&N.ms?N.ms/1e3:null;Y&&Y>=L-1&&Y<=i+4&&b.push(`${A(N.lap).toFixed(1)},${X(Math.min(i,Math.max(L,Y))).toFixed(1)}`)}),b.length>1&&(M+=`<polyline fill="none" points="${b.join(" ")}" stroke="${B(p.team)}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>`)}),s.querySelector("#paceChartCard").innerHTML=`
        <h4 class="card-h" style="margin-bottom:8px;">逐圈单圈耗时（秒 · 虚线 = 全场中位 ${st.thesis.field_median_pace}s）</h4>
        <div class="chart-box"><svg viewBox="0 0 ${t} ${e}">${I}${M}</svg></div>`}ks();const ns=[{key:"pace_avg",label:"正赛均速",get:t=>t.pace_avg,fmt:t=>Lt(t),lowerBetter:!0,unit:"AVG PACE"},{key:"s1",label:"S1 平均段",get:t=>{var e,a;return(a=(e=t.race_sectors)==null?void 0:e.avg)!=null&&a[0]?t.race_sectors.avg[0]/1e3:null},fmt:t=>t.toFixed(3)+"s",lowerBetter:!0,unit:"SECTOR 1 AVG"},{key:"s2",label:"S2 平均段",get:t=>{var e,a;return(a=(e=t.race_sectors)==null?void 0:e.avg)!=null&&a[1]?t.race_sectors.avg[1]/1e3:null},fmt:t=>t.toFixed(3)+"s",lowerBetter:!0,unit:"SECTOR 2 AVG"},{key:"s3",label:"S3 平均段",get:t=>{var e,a;return(a=(e=t.race_sectors)==null?void 0:e.avg)!=null&&a[2]?t.race_sectors.avg[2]/1e3:null},fmt:t=>t.toFixed(3)+"s",lowerBetter:!0,unit:"SECTOR 3 AVG"},{key:"drift",label:"末段漂移 Drift",get:t=>t.drift,fmt:t=>`${t>0?"+":""}${t.toFixed(2)}s`,lowerBetter:!0,unit:"LATE DRIFT"}];let Ie=0,xt=0;s.querySelector("#paceCockpit").innerHTML=`
      <div class="gauge-panel">
        <div class="gauge-nav">
          <button type="button" class="g-arrow" id="pPrev">←</button>
          <div class="g-who" id="pWho">
            <div class="g-who-name"><i class="tdot" id="pDot"></i><span class="drv-id" id="pName"></span></div>
            <div class="g-who-sub" id="pSub"></div>
          </div>
          <button type="button" class="g-arrow" id="pNext">→</button>
        </div>
        <div class="gauge-box" id="pGaugeBox">
          ${k({id:"paceG",ticks:["慢","中位","最快"]})}
          <div class="g-center">
            <span class="g-tag" id="pTag"></span>
            <strong class="g-val" id="pVal" style="font-size:26px;"></strong>
            <span class="g-unit" id="pUnit"></span>
            <span class="g-sub" id="pCtx"></span>
          </div>
        </div>
        <div class="g-metrics">
          <div class="g-m"><b id="pM1"></b><span>圈速分</span></div>
          <div class="g-m"><b id="pM2"></b><span>稳定分</span></div>
          <div class="g-m"><b id="pM3"></b><span>有效样本</span></div>
        </div>
      </div>
      <div>
        <div class="chip-bar" id="pTabs"></div>
        <div class="rank-grid-2" id="pList"></div>
      </div>`;let rt=[];function _s(){var h,o;const t=ns[Ie];rt=E.map(l=>({d:l,v:t.get(l)})).filter(l=>l.v!=null).sort((l,d)=>t.lowerBetter?l.v-d.v:d.v-l.v),xt=Math.min(xt,Math.max(0,rt.length-1));const e=((h=rt[0])==null?void 0:h.v)??0,a=((o=rt[rt.length-1])==null?void 0:o.v)??1;s.querySelector("#pTabs").innerHTML=ns.map((l,d)=>`<button type="button" class="chip-btn ${d===Ie?"is-active":""}" data-ptab="${d}">${n(l.label)}</button>`).join(""),s.querySelector("#pList").innerHTML=rt.map((l,d)=>{const r=a===e?100:Math.max(14,(1-(l.v-e)/(a-e))*100);return`<button type="button" class="rank-row ${d===xt?"is-active":""}" data-pdrv="${d}">
          <span class="rank-num">${d+1}</span>
          <span class="rank-name"><i class="tdot" style="background:${B(l.d.team)}"></i><span class="drv-id">${n(l.d.name)}</span></span>
          <span class="bar-track"><span class="bar-fill" style="width:${r.toFixed(1)}%"></span></span>
          <span class="rank-val">${n(t.fmt(l.v))}</span>
        </button>`}).join(""),document.querySelectorAll("#pTabs [data-ptab]").forEach(l=>{l.onclick=()=>{Ie=Number(l.dataset.ptab),xt=0,_s(),Ce(!0)}}),document.querySelectorAll("#pList [data-pdrv]").forEach(l=>{l.onclick=()=>{xt=Number(l.dataset.pdrv),Ce(!0)}})}function Ce(t=!0){var d,r;if(!rt.length)return;const e=ns[Ie],a=rt[0].v,h=rt[rt.length-1].v,o=rt[xt],l=h===a?1:Math.max(.08,1-(o.v-a)/(h-a));s.querySelector("#pDot").style.background=B(o.d.team),s.querySelector("#pName").textContent=o.d.name,s.querySelector("#pSub").textContent=`${e.label} #${xt+1} / ${rt.length}`,s.querySelector("#pTag").textContent=xt===0?"FASTEST":`+${(o.v-a).toFixed(3)}s`,s.querySelector("#pUnit").textContent=e.unit,s.querySelector("#pCtx").textContent=`节奏波动 SD ${o.d.pace_sd!=null?o.d.pace_sd.toFixed(2)+"s":"—"}`,s.querySelector("#pM1").textContent=((d=o.d.pace_score)==null?void 0:d.toFixed(1))??"—",s.querySelector("#pM2").textContent=((r=o.d.consistency_score)==null?void 0:r.toFixed(1))??"—",s.querySelector("#pM3").textContent=`${o.d.pace_laps??"—"} 圈`,t&&ht(s.querySelector("#pWho")),Et(s.querySelector("#pGaugeBox"),l,s.querySelector("#pVal"),o.v,g=>e.fmt(g)),document.querySelectorAll("#pList [data-pdrv]").forEach(g=>g.classList.toggle("is-active",Number(g.dataset.pdrv)===xt))}s.querySelector("#pPrev").onclick=()=>{xt=(xt-1+rt.length)%rt.length,Ce(!0)},s.querySelector("#pNext").onclick=()=>{xt=(xt+1)%rt.length,Ce(!0)},_s(),Ce(!1);const ya=(O.stints_timeline||[]).map(t=>{var a;const e=(t.segments||[]).map(h=>{const o=Math.max(1,h.end-h.start+1),l=o/Yt*100,d=J[h.compound]||"H",r=o<=4?d:`${d} ${o}L`;return`<div class="stint-seg ${d}" style="width:${l.toFixed(1)}%" title="${Pt[h.compound]||h.compound} · ${o} 圈 (L${h.start}–L${h.end})">${r}</div>`}).join("");return`<div class="stint-row">
        <span style="font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;"><span class="mono mut">P${t.finish}</span> <span class="drv-id">${n(t.name)}</span></span>
        <div class="stint-bar-wrap">${e}</div>
        <span class="mono mut r" style="font-size:11.5px;">${(a=t.pit_laps)!=null&&a.length?"Pit L"+t.pit_laps.join(","):"0 停"}</span>
      </div>`}).join("");s.querySelector("#stintMapCard").innerHTML=`
      <h3 class="card-h">轮胎策略时间轴（16 位车手逐圈胎段）<span class="pill">红 S 软 · 黄 M 中 · 灰 H 硬</span></h3>
      <div class="grid-2" style="gap:4px 28px;">${ya}</div>`;const ba=(((Ds=st.strategy)==null?void 0:Ds.lap_windows)||[]).map(t=>`
      <div class="sub-card" style="padding:10px 14px;display:inline-flex;align-items:center;gap:10px;">
        <span class="pill is-tonal" style="height:24px;">L${t.lap} 首停</span>
        <b class="mono ${t.avg_net>0?"up":t.avg_net<0?"dn":""}">${t.avg_net>0?"+":""}${t.avg_net} 位</b>
        <span class="mut" style="font-size:12px;">${t.n}人 · 均P${t.avg_finish}</span>
      </div>`).join(""),$a=Object.entries(O.strategy_groups||{}).map(([t,e])=>{const a=t.replace(/Soft/g,"软胎").replace(/Medium/g,"中性胎").replace(/Hard/g,"硬胎"),h=Array.isArray(e)?e:e.members||[],o=h.map(l=>{const d=typeof l=="string"?l:l.name,r=mt.get(d);return`<span class="pill" style="height:24px;font-size:11.5px;">P${(r==null?void 0:r.finish)??"—"} <span class="drv-id">${n(d)}</span></span>`}).join(" ");return`<div class="sub-card">
        <div style="font-size:13.5px;font-weight:700;margin-bottom:8px;">${n(a)} <span class="mut mono" style="font-size:11.5px;">(${h.length}人)</span></div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;">${o}</div>
      </div>`}).join("");s.querySelector("#strategyCard").innerHTML=`
      <h3 class="card-h">首次进站窗口与策略分组（全部 ${Object.keys(O.strategy_groups||{}).length} 组）</h3>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px;">${ba}</div>
      <div class="grid-2" style="gap:12px;">${$a}</div>`;const Sa=[...E].filter(t=>t.pit_delta_settled!=null).sort((t,e)=>e.pit_delta_settled-t.pit_delta_settled).slice(0,6).map(t=>`<div style="display:flex;justify-content:space-between;padding:4px 0;font-size:12.5px;"><span class="drv-id">${n(t.name)}</span><b class="mono ${t.pit_delta_settled>0?"up":t.pit_delta_settled<0?"dn":"mut"}">${t.pit_delta_settled>0?"+":""}${t.pit_delta_settled} 位</b></div>`).join(""),is={Soft:[],Medium:[],Hard:[]};(O.stints_timeline||[]).forEach(t=>(t.segments||[]).forEach(e=>{is[e.compound]&&is[e.compound].push(e.end-e.start+1)}));const wa=Object.entries(is).map(([t,e])=>{const a=[...e].sort((o,l)=>o-l),h=a.length?a[Math.floor(a.length/2)]:0;return`<div style="display:flex;justify-content:space-between;align-items:center;padding:6px 0;font-size:13px;"><span><span class="tyre tyre-${J[t]}">${J[t]}</span> ${Pt[t]}</span><b class="mono">${h} 圈中位 · ${e.length} 段</b></div>`}).join(""),ka=[...E].filter(t=>(t.collisions||0)>0).sort((t,e)=>e.collisions-t.collisions).slice(0,6).map(t=>`<div style="display:flex;justify-content:space-between;padding:4px 0;font-size:12.5px;"><span class="drv-id">${n(t.name)}</span><b class="mono dn">${t.collisions} 起</b></div>`).join(""),_a=Object.entries(et.penalty_causes||{}).sort((t,e)=>e[1]-t[1]).map(([t,e])=>`<div style="display:flex;justify-content:space-between;padding:4px 0;font-size:12.5px;"><span>${n(Jt[t]||t)}</span><b class="mono">${e} 次</b></div>`).join("");s.querySelector("#minedBento").innerHTML=`
      <div class="card"><h4 class="card-h">进站落定得失</h4>${Sa}</div>
      <div class="card"><h4 class="card-h">轮胎段寿命</h4>${wa}</div>
      <div class="card"><h4 class="card-h">事故与碰撞榜</h4>${ka}</div>
      <div class="card"><h4 class="card-h">违规原因构成</h4>${_a}</div>`;const Ct=st.thesis;s.querySelector("#thesisCard").innerHTML=`
      <h3 class="card-h">本场主线三卡判定</h3>
      <div style="display:grid;gap:10px;">
        <div class="sub-card"><b>🎯 比赛性质 · ${lt[Ct.regime]||Ct.regime}</b><p style="margin:6px 0 0;font-size:13px;color:var(--ink-2);">${n(Ct.focus)}</p></div>
        <div class="sub-card"><b>⚖️ 胜负手 · ${H[Ct.driver_factor]||Ct.driver_factor}</b><p style="margin:6px 0 0;font-size:13px;color:var(--ink-2);">${n(Ct.headline)}</p></div>
        <div class="sub-card"><b>🌡️ 环境基准</b><p style="margin:6px 0 0;font-size:13px;color:var(--ink-2);">天气 ${Dt[Ct.weather]||Ct.weather} · 气温 ${Q.air_temp}°C / 地温 ${Q.track_temp}°C · 全场中位圈速 ${Ct.field_median_pace}s</p></div>
      </div>`;const Ca=Array.from({length:Yt},(t,e)=>`<div class="wx-cell" title="L${e+1}: 晴">${e+1}</div>`).join("");s.querySelector("#weatherCard").innerHTML=`
      <h3 class="card-h">天气与轮胎约束 <span class="pill is-pos">全程晴天 · 零变天</span></h3>
      <div class="grid-2" style="gap:10px;">
        <div class="sub-card"><span class="mut" style="font-size:11.5px;">起步胎种</span><div style="font-size:20px;font-weight:700;margin-top:4px;">${((Gs=Ct.start_kinds)==null?void 0:Gs.dry)||16} 干 / ${((Vs=Ct.start_kinds)==null?void 0:Vs.wet)||0} 雨</div></div>
        <div class="sub-card"><span class="mut" style="font-size:11.5px;">降雨预报峰值</span><div style="font-size:20px;font-weight:700;margin-top:4px;">${Ct.forecast_rain_max??0}%</div></div>
      </div>
      <div style="margin-top:14px;font-size:12px;color:var(--ink-3);font-weight:600;">逐圈天空状态色带（L1–L${Yt} · 晴）</div>
      <div class="wx-band">${Ca}</div>`;const Ma=(((Ws=st.timeline)==null?void 0:Ws.milestones)||[]).map(t=>`
      <div class="ms-card">
        <div class="ms-head"><span class="ms-lap">${n(t.lap)}</span><span class="pill" style="height:22px;font-size:11px;">${n(t.tag)}</span></div>
        <h4>${n(t.title)}</h4>
        <p>${n(t.detail)}</p>
      </div>`).join("");s.querySelector("#timelineCard").innerHTML=`
      <h3 class="card-h">正赛时间线里程碑（全部 ${(((Us=st.timeline)==null?void 0:Us.milestones)||[]).length} 个关键圈）</h3>
      <div class="grid-3">${Ma}</div>`;const Kt=st.conclusions||[];let ft=0;const ls=()=>window.innerWidth<=720?1:window.innerWidth<=980?2:3,Fa=(t,e)=>{const h=(100-(t+1)/e*100).toFixed(1);return`<svg viewBox="0 0 80 80" aria-hidden="true">
        <defs><linearGradient id="cdg${t}" gradientUnits="userSpaceOnUse" x1="12" y1="68" x2="68" y2="12"><stop offset="0%" stop-color="#0EA5E9"/><stop offset="55%" stop-color="#7C5CFF"/><stop offset="100%" stop-color="#EC4899"/></linearGradient></defs>
        <path d="M 18.8 61.2 A 30 30 0 1 1 61.2 61.2" fill="none" stroke="var(--track-off)" stroke-width="6.5" stroke-linecap="round" pathLength="100"/>
        <path d="M 18.8 61.2 A 30 30 0 1 1 61.2 61.2" fill="none" stroke="url(#cdg${t})" stroke-width="6.5" stroke-linecap="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="${h}"/>
      </svg>`};s.querySelector("#takeawaysWrap").innerHTML=`
      <div class="conc-head-bar">
        <div class="conc-dots" id="concDots"></div>
        <div style="display:inline-flex;align-items:center;gap:8px;">
          <span class="mono mut" id="concCounter" style="font-size:12px;"></span>
          <button type="button" class="g-arrow" id="concPrev" aria-label="上一组结论">←</button>
          <button type="button" class="g-arrow" id="concNext" aria-label="下一组结论">→</button>
        </div>
      </div>
      <div class="conc-viewport">
        <div class="conc-track" id="concTrack">
          ${Kt.map((t,e)=>`
            <article class="conc-slide">
              <div class="conc-top">
                <div class="conc-mini-dial">
                  ${Fa(e,Kt.length)}
                  <span class="conc-mini-num">${String(e+1).padStart(2,"0")}</span>
                </div>
                <div style="min-width:0;">
                  <span class="pill is-tonal" style="height:22px;font-size:10.5px;margin-bottom:6px;">INSIGHT ${String(e+1).padStart(2,"0")} / ${String(Kt.length).padStart(2,"0")}</span>
                  <h3 style="margin:0;font-size:15px;font-weight:700;line-height:1.35;">${n(t.headline)}</h3>
                </div>
              </div>
              <p style="margin:0;font-size:13px;color:var(--ink-2);line-height:1.65;flex:1;">${n(t.body)}</p>
              <div style="display:flex;flex-wrap:wrap;gap:6px;">
                ${(t.evidence||[]).map(a=>`<span class="pill" style="height:24px;font-size:11px;">${n(a)}</span>`).join("")}
              </div>
            </article>`).join("")}
        </div>
      </div>`;function Me(){const t=ls(),e=Math.max(0,Kt.length-t);ft=Math.max(0,Math.min(e,ft));const a=s.querySelector("#concTrack"),h=a.querySelector(".conc-slide"),o=h?h.getBoundingClientRect().width+16:0;a.style.transform=`translate3d(${(-ft*o).toFixed(1)}px, 0, 0)`,s.querySelector("#concCounter").textContent=`${ft+1}–${Math.min(Kt.length,ft+t)} / ${Kt.length}`;const l=s.querySelector("#concDots");l.innerHTML=Array.from({length:e+1},(d,r)=>`<button type="button" class="conc-dot ${r===ft?"is-active":""}" data-cpos="${r}" aria-label="跳至第 ${r+1} 组"></button>`).join(""),l.querySelectorAll("[data-cpos]").forEach(d=>{d.onclick=()=>{ft=Number(d.dataset.cpos),Me()}})}s.querySelector("#concPrev").onclick=()=>{const t=Math.max(0,Kt.length-ls());ft=ft<=0?t:ft-1,Me()},s.querySelector("#concNext").onclick=()=>{const t=Math.max(0,Kt.length-ls());ft=ft>=t?0:ft+1,Me()},window.addEventListener("resize",Me),Me();let oe=0,Oe=!1;s.querySelector("#driverCockpitWrap").innerHTML=`
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:14px;">
        <div class="chip-bar" id="drvPills" style="margin:0;flex:1;">
          ${E.map((t,e)=>`<button type="button" class="chip-btn" data-didx="${e}"><i class="tdot" style="background:${B(t.team)}"></i>P${t.finish} <span class="drv-id">${n(t.name)}</span></button>`).join("")}
        </div>
        <button type="button" class="chip-btn is-active" id="toggleAllDrv">展开全部 16 人详评</button>
      </div>
      <div class="cockpit">
        <div class="gauge-panel">
          <div class="gauge-nav">
            <button type="button" class="g-arrow" id="dPrev">←</button>
            <div class="g-who" id="dWho">
              <div class="g-who-name"><i class="tdot" id="dDot"></i><span class="drv-id" id="dName"></span></div>
              <div class="g-who-sub" id="dSub"></div>
            </div>
            <button type="button" class="g-arrow" id="dNext">→</button>
          </div>
          <div class="gauge-box" id="dGaugeBox">
            ${k({id:"drvG",ticks:["0","25","50","75","100"]})}
            <div class="g-center">
              <span class="g-tag" id="dTag"></span>
              <strong class="g-val" id="dVal"></strong>
              <span class="g-unit">综合 8 维评分</span>
              <span class="g-sub" id="dCtx"></span>
            </div>
          </div>
          <div class="dim-grid" id="dDims"></div>
        </div>
        <div id="dNarrBox"></div>
      </div>
      <div id="dAllGrid"></div>`;function De(t=!0){const e=E[oe],a=e.narrative||{},h=e.overall??e.race_score??0;s.querySelector("#dDot").style.background=B(e.team),s.querySelector("#dName").textContent=e.name,s.querySelector("#dSub").textContent=`P${e.finish} 完赛 · ${e.team||""}`,s.querySelector("#dTag").textContent=a.label||e.eval_tag||"EVAL",s.querySelector("#dCtx").textContent=`排位 P${e.qual_pos??"—"} → 正赛 P${e.finish}`,s.querySelector("#dDims").innerHTML=P.map(o=>{const l=e[o.key]??0;return`<div class="dim-item">
          <div class="dim-top"><span>${o.label} (${o.w}%)</span><b>${l.toFixed(1)}</b></div>
          <div class="bar-track"><div class="bar-fill" style="width:${Math.min(100,l).toFixed(1)}%;background:${o.color}"></div></div>
        </div>`}).join(""),s.querySelector("#dNarrBox").innerHTML=`
        <h3 style="margin:0 0 12px;font-size:20px;font-weight:700;">${n(a.headline||e.name)}</h3>
        <div class="narr-block"><h4>排位表现</h4><p>${n(a.qual_analysis||"无排位记录")}</p></div>
        <div class="narr-block"><h4>正赛逐段详评（完整保留引擎叙事）</h4><p>${n(a.race_analysis||"")}</p></div>
        <div class="narr-block"><h4>ERS 能量管理</h4><p>${n(a.ers_analysis||"")}</p></div>`,t&&(ht(s.querySelector("#dWho")),ht(s.querySelector("#dNarrBox"))),Et(s.querySelector("#dGaugeBox"),h/100,s.querySelector("#dVal"),h,o=>o.toFixed(1)),document.querySelectorAll("#drvPills [data-didx]").forEach(o=>o.classList.toggle("is-active",Number(o.dataset.didx)===oe))}s.querySelector("#dPrev").onclick=()=>{oe=(oe-1+E.length)%E.length,De(!0)},s.querySelector("#dNext").onclick=()=>{oe=(oe+1)%E.length,De(!0)},document.querySelectorAll("#drvPills [data-didx]").forEach(t=>{t.onclick=()=>{oe=Number(t.dataset.didx),De(!0)}}),s.querySelector("#toggleAllDrv").onclick=()=>{Oe=!Oe,s.querySelector("#toggleAllDrv").textContent=Oe?"收起 16 人全览":"展开全部 16 人详评",s.querySelector("#dAllGrid").innerHTML=Oe?`
        <div class="grid-2" style="margin-top:18px;gap:12px;">
          ${E.map(t=>{const e=t.narrative||{};return`<div class="sub-card">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                <span><b class="mono">P${t.finish}</b> <span class="drv-id">${n(t.name)}</span> · <span class="mut">${n(t.team||"")}</span></span>
                <span class="pill is-tonal" style="height:24px;">${(t.overall??0).toFixed(1)} 分</span>
              </div>
              <p style="margin:0 0 6px;font-size:12.5px;color:var(--ink-2);line-height:1.55;">${n(e.race_analysis||"")}</p>
              <p style="margin:0;font-size:12px;color:var(--ink-3);">${n(e.ers_analysis||"")}</p>
            </div>`}).join("")}
        </div>`:""},De(!1);let Ge=0,Ve=1;function Cs(t,e,a){const h=E[e];return`<div class="g-select" id="${t}">
        <button type="button" class="g-select-btn" aria-haspopup="listbox" aria-expanded="false">
          <i class="tdot" style="background:${a}"></i>
          <span class="drv-id">P${h.finish} ${n(h.name)}</span>
          <span class="mono mut" style="font-size:11.5px;">${(h.overall??0).toFixed(1)}</span>
          <svg class="g-select-chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>
        </button>
        <div class="g-select-menu" role="listbox">
          ${E.map((o,l)=>`
            <button type="button" class="g-select-opt ${l===e?"is-selected":""}" data-val="${l}" role="option">
              <span style="display:inline-flex;align-items:center;gap:7px;"><i class="tdot" style="background:${B(o.team)}"></i><span class="drv-id">P${o.finish} ${n(o.name)}</span></span>
              <span class="mono mut" style="font-size:11.5px;">${(o.overall??0).toFixed(1)}</span>
            </button>`).join("")}
        </div>
      </div>`}function We(){var i,A,X,I,V;const t=E[Ge],e=E[Ve],a=(((i=st.combat)==null?void 0:i.rivalry)||[]).slice(0,4).map(M=>`<button type="button" class="chip-btn" data-ra="${n(M.a)}" data-rb="${n(M.b)}"><span class="drv-id">${n(M.a)}</span> vs <span class="drv-id">${n(M.b)}</span> (${M.n})</button>`).join(""),h=160,o=150,l=104,d=(M,p)=>{const f=-Math.PI/2+M/P.length*Math.PI*2,b=Math.max(0,Math.min(100,p))/100*l;return[h+b*Math.cos(f),o+b*Math.sin(f)]};let r="",g="";for(const M of[25,50,75,100]){const p=P.map((f,b)=>d(b,M).map(N=>N.toFixed(1)).join(",")).join(" ");r+=`<polygon points="${p}" fill="none" stroke="var(--track-off)" stroke-width="1"/>`}P.forEach((M,p)=>{const[f,b]=d(p,100),[N,Y]=d(p,118);g+=`<line x1="${h}" y1="${o}" x2="${f.toFixed(1)}" y2="${b.toFixed(1)}" stroke="var(--track-off)" stroke-width="1"/>`,g+=`<text x="${N.toFixed(1)}" y="${Y.toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-size="11.5" font-weight="600" fill="var(--ink-2)">${M.label}</text>`});const c=P.map((M,p)=>d(p,t[M.key]??0).map(f=>f.toFixed(1)).join(",")).join(" "),S=P.map((M,p)=>d(p,e[M.key]??0).map(f=>f.toFixed(1)).join(",")).join(" "),_=[["综合评分",(t.overall??0).toFixed(1),(e.overall??0).toFixed(1)],["正赛完赛",`P${t.finish}`,`P${e.finish}`],["排位名次",`P${t.qual_pos??"—"}`,`P${e.qual_pos??"—"}`],["直道极速",`${((A=t.top_speed)==null?void 0:A.toFixed(1))??"—"} km/h`,`${((X=e.top_speed)==null?void 0:X.toFixed(1))??"—"} km/h`],["有效超车",`${t.ov_made??0} 次`,`${e.ov_made??0} 次`],["正赛均速",Lt(t.pace_avg),Lt(e.pace_avg)],["ERS 部署",`${((I=t.ers_total_deploy)==null?void 0:I.toFixed(1))??"—"} MJ`,`${((V=e.ers_total_deploy)==null?void 0:V.toFixed(1))??"—"} MJ`]].map(([M,p,f])=>`
        <div class="sub-card" style="padding:10px 14px;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:12px;">
          <b class="mono" style="color:#3B82F6;">${n(p)}</b>
          <span class="mut" style="font-size:12px;font-weight:600;">${M}</span>
          <b class="mono r" style="color:#EC4899;">${n(f)}</b>
        </div>`).join("");s.querySelector("#compareCard").innerHTML=`
        <div class="h2h-controls">
          ${Cs("gSelA",Ge,"#3B82F6")}
          <span class="mono mut">VS</span>
          ${Cs("gSelB",Ve,"#EC4899")}
          <span style="flex:1"></span>
          ${a}
        </div>
        <div class="cockpit">
          <div class="gauge-panel">
            <svg viewBox="0 0 320 300" style="width:100%;max-width:320px;">
              ${r}${g}
              <polygon points="${c}" fill="rgba(59,130,246,.22)" stroke="#3B82F6" stroke-width="2.4"/>
              <polygon points="${S}" fill="rgba(236,72,153,.20)" stroke="#EC4899" stroke-width="2.4"/>
            </svg>
            <div style="display:flex;gap:16px;margin-top:8px;font-size:12.5px;font-weight:600;">
              <span style="color:#3B82F6;">● <span class="drv-id" style="color:inherit;">${n(t.name)}</span></span>
              <span style="color:#EC4899;">● <span class="drv-id" style="color:inherit;">${n(e.name)}</span></span>
            </div>
          </div>
          <div style="display:grid;gap:8px;">${_}</div>
        </div>`;const L=(M,p)=>{const f=s.querySelector("#"+M);if(!f)return;const b=f.querySelector(".g-select-btn");b.onclick=N=>{N.stopPropagation(),document.querySelectorAll(".g-select.is-open").forEach(It=>{It!==f&&It.classList.remove("is-open")});const Y=f.classList.toggle("is-open");b.setAttribute("aria-expanded",String(Y))},f.querySelectorAll(".g-select-opt").forEach(N=>{N.onclick=()=>{f.classList.remove("is-open"),p(Number(N.dataset.val))}})};L("gSelA",M=>{Ge=M,We()}),L("gSelB",M=>{Ve=M,We()}),document.querySelectorAll("#compareCard [data-ra]").forEach(M=>{M.onclick=()=>{const p=E.findIndex(b=>b.name===M.dataset.ra),f=E.findIndex(b=>b.name===M.dataset.rb);p>=0&&f>=0&&(Ge=p,Ve=f,We())}})}const os=s.querySelector("#sec-telemetry"),Fe=E.filter(t=>t.tyre_corners&&Array.isArray(t.tyre_corners.perLapPct)),rs=E.filter(t=>t.fuel&&t.fuel.perLapKg!=null),cs=E.filter(t=>t.speed_profile&&t.speed_profile.median!=null),re=E.filter(t=>t.assists&&(t.assists.tc!=null||t.assists.abs!=null));if(E.filter(t=>t.brake_bias&&t.brake_bias.avg!=null),os&&!Fe.length&&!rs.length&&!cs.length&&!re.length)os.style.display="none";else if(os){const t=s.querySelector("#tyreWearCard");if(t)if(!Fe.length)t.innerHTML='<h3 class="card-h">四轮胎损热力与衰退曲线</h3><p class="mut">本场暂无逐圈胎损数据。</p>';else{let o=0;const l=()=>{const d=Fe[o]||Fe[0],r=d.tyre_corners,[g,c,S,x]=r.perLapPct||[0,0,0,0],_=Math.max(g,c,S,x,1),L=p=>{const f=p/_;return f>=.85?"#EF4444":f>=.6?"#F59E0B":"#10B981"},i=(p,f)=>`
              <div class="sub-card" style="padding:12px 14px;display:flex;align-items:center;justify-content:space-between;gap:8px;">
                <span class="mono" style="font-size:11px;font-weight:700;color:var(--ink-3);">${p}</span>
                <b class="mono" style="font-size:16px;color:${L(f)};">${f.toFixed(2)}<span style="font-size:10px;font-weight:500;"> %/圈</span></b>
              </div>`,A=r.curve||[];let X="";if(A.length>=2){const qe=Math.max(2,...A.map(G=>G[0])),Ke=Math.max(20,Math.ceil(Math.max(...A.map(G=>G[2]))/10)*10),Ee=G=>36+(G-1)/Math.max(1,qe-1)*470,de=G=>14+(1-G/Ke)*125;let fe="";for(let G=0;G<=3;G++){const Zt=Math.round(G/3*Ke),be=de(Zt);fe+=`<line x1="36" y1="${be.toFixed(1)}" x2="506" y2="${be.toFixed(1)}" stroke="var(--track-off)" stroke-width="1"/>`,fe+=`<text x="30" y="${be.toFixed(1)}" text-anchor="end" dominant-baseline="central" font-family="var(--mono)" font-size="10" fill="var(--ink-3)">${Zt}%</text>`}const Ze=A.map(G=>`${Ee(G[0]).toFixed(1)},${de(G[1]).toFixed(1)}`).join(" "),us=A.map(G=>`${Ee(G[0]).toFixed(1)},${de(G[2]).toFixed(1)}`).join(" "),pe=A[A.length-1],ye=Ee(pe[0]),Tt=de(pe[1]),nt=de(pe[2]);X=`
                <div class="chart-box" style="margin-top:12px;">
                  <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;font-size:11.5px;color:var(--ink-2);margin-bottom:6px;">
                    <span style="display:inline-flex;align-items:center;gap:6px;"><i style="width:16px;height:3px;border-radius:2px;background:#2563EB;display:inline-block;"></i><b>实线 · 四轮平均磨损</b></span>
                    <span style="display:inline-flex;align-items:center;gap:6px;"><i style="width:16px;height:0;border-top:2.5px dashed #F43F5E;display:inline-block;"></i><b>虚线 · 最重单轮峰值 (${n(r.peakCornerName||"FL")} ${r.peakCorner??"—"}%)</b></span>
                  </div>
                  <svg viewBox="0 0 520 165" style="width:100%;height:auto;display:block;">
                    ${fe}
                    <polyline fill="none" points="${us}" stroke="#F43F5E" stroke-width="2.2" stroke-dasharray="5 3" opacity="0.92"/>
                    <polyline fill="none" points="${Ze}" stroke="#2563EB" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/>
                    <circle cx="${ye.toFixed(1)}" cy="${nt.toFixed(1)}" r="3.2" fill="#F43F5E"/>
                    <circle cx="${ye.toFixed(1)}" cy="${Tt.toFixed(1)}" r="3.2" fill="#2563EB"/>
                    <text x="${(ye-4).toFixed(1)}" y="${Math.max(12,nt-6).toFixed(1)}" text-anchor="end" font-family="var(--mono)" font-size="9.5" font-weight="700" fill="#F43F5E">峰值 ${pe[2]}%</text>
                    <text x="${(ye-4).toFixed(1)}" y="${Math.min(159,Tt+12).toFixed(1)}" text-anchor="end" font-family="var(--mono)" font-size="9.5" font-weight="700" fill="#2563EB">均损 ${pe[1]}%</text>
                  </svg>
                  <div class="mut" style="font-size:11px;margin-top:4px;">锯齿回落处为进站换新胎；虚线越高说明单侧/单轮负荷越集中（爆胎风险阈值看虚线）。</div>
                </div>`}const I=Fe.slice(0,10).map((p,f)=>`
              <button type="button" class="pill ${f===o?"is-tonal":""}" data-widx="${f}" style="cursor:pointer;height:28px;font-size:11.5px;border:0;">
                <i class="tdot" style="background:${B(p.team)}"></i>${n(p.name)}
              </button>`).join(""),V=r.frontRearBias>.15?`前轮偏重 (+${r.frontRearBias}%)`:r.frontRearBias<-.15?`后轮偏重 (${r.frontRearBias}%)`:"前后均衡",M=r.leftRightBias>.15?`左侧偏重 (+${r.leftRightBias}%)`:r.leftRightBias<-.15?`右侧偏重 (${r.leftRightBias}%)`:"左右均衡";t.innerHTML=`
              <h3 class="card-h">四轮胎损热力与衰退曲线 <span class="pill is-tonal">${n(d.name)} · 峰值 ${r.peakCorner??"—"}%</span></h3>
              <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;">${I}</div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                ${i("左前 FL",g)}${i("右前 FR",c)}
                ${i("左后 RL",S)}${i("右后 RR",x)}
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;">
                <span class="pill">前后荷载：${V}</span>
                <span class="pill">左右荷载：${M}</span>
                <span class="pill">完赛均损：${r.finalAvg??"—"}%</span>
              </div>
              ${X}`,t.querySelectorAll("[data-widx]").forEach(p=>{p.onclick=()=>{o=Number(p.dataset.widx),l()}})};l()}const e=s.querySelector("#fuelCard");if(e)if(!rs.length)e.innerHTML='<h3 class="card-h">燃油策略与单圈耗油</h3><p class="mut">本场暂无燃油遥测数据。</p>';else{const o=[...rs].sort((g,c)=>(g.fuel.perLapKg??99)-(c.fuel.perLapKg??99)),l=((Ys=o[0])==null?void 0:Ys.fuel.perLapKg)??1,d=((Ks=o[o.length-1])==null?void 0:Ks.fuel.perLapKg)??2,r=o.slice(0,10).map(g=>{const c=g.fuel,S=c.endRemLaps!=null?`${c.endRemLaps>=0?"+":""}${c.endRemLaps.toFixed(2)} 圈`:`${c.endKg} kg`,x=c.minRemLaps!=null?`${c.minRemLaps>=0?"+":""}${c.minRemLaps.toFixed(2)}`:"—",_=c.minRemLaps!=null&&c.minRemLaps<-.3;return`<tr>
              <td><i class="tdot" style="background:${B(g.team)};margin-right:6px;"></i><span class="drv-id">${n(g.name)}</span></td>
              <td class="r mono">${c.startKg} kg</td>
              <td class="r mono"><b>${c.perLapKg.toFixed(3)}</b></td>
              <td class="r mono">${S}</td>
              <td class="r mono" style="color:${_?"var(--neg)":"var(--ink-3)"};font-weight:${_?"700":"500"};">${x}</td>
            </tr>`}).join("");e.innerHTML=`
            <h3 class="card-h">燃油策略与单圈耗油 <span class="pill is-tonal">最省油 ${n(((Zs=o[0])==null?void 0:Zs.name)||"—")} · ${l.toFixed(3)} kg/圈</span></h3>
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
              <span class="pill">全场最低单圈耗油 ${l.toFixed(3)} kg</span>
              <span class="pill">最高 ${d.toFixed(3)} kg</span>
            </div>
            <div class="tbl-wrap"><table class="rtbl">
              <thead><tr><th>车手</th><th class="r">起步油量</th><th class="r">kg/圈</th><th class="r">完赛余量</th><th class="r">最低余量</th></tr></thead>
              <tbody>${r}</tbody>
            </table></div>`}const a=s.querySelector("#slipstreamCard");if(a)if(!cs.length)a.innerHTML='<h3 class="card-h">常态 SM 直道极速 vs 尾流/超车模式增益</h3><p class="mut">本场暂无逐圈极速分布数据。</p>';else{const o=g=>{const c=g.speed_profile,S=new Set((g.pit_laps||[]).flatMap(I=>[I,I+1])),x=Array.isArray(c.perLap)?c.perLap:[],_=c.max||Math.max(0,...x.map(I=>I[1]||0)),L=x.filter(([I,V])=>I>1&&!S.has(I)&&V>=_*.88).map(([,I])=>I).sort((I,V)=>I-V),i=L.length?L[Math.floor(L.length/2)]:c.median,A=L.length?L[L.length-1]:c.max,X=Math.max(0,Number((A-i).toFixed(1)));return{d:g,med:i,peak:A,gain:X}},l=cs.map(o).sort((g,c)=>c.gain-g.gain||c.peak-g.peak),d=Math.max(1,((Js=l[0])==null?void 0:Js.gain)??1),r=l.slice(0,10).map(({d:g,med:c,peak:S,gain:x})=>{const _=Math.min(100,Math.max(10,x/d*100));return`<div style="display:grid;grid-template-columns:minmax(0,114px) 66px minmax(0,1fr) 86px;align-items:center;gap:10px;padding:7px 12px;border-radius:999px;background:var(--surface-2);">
              <span style="display:flex;align-items:center;gap:6px;min-width:0;"><i class="tdot" style="background:${B(g.team)}"></i><span class="drv-id" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${n(g.name)}</span></span>
              <span class="mono mut" style="font-size:11.5px;text-align:right;" title="绿旗常态 SM 中位极速">${c.toFixed(0)} km/h</span>
              <span class="bar-track"><span class="bar-fill" style="width:${_.toFixed(1)}%;background:linear-gradient(90deg,#0EA5E9,#8B5CF6);"></span></span>
              <span class="mono r" style="font-size:11.5px;font-weight:700;color:var(--accent);" title="峰值 ${S.toFixed(0)} km/h">+${x.toFixed(1)} <small class="mut" style="font-weight:500;">(${S.toFixed(0)})</small></span>
            </div>`}).join("");a.innerHTML=`
            <h3 class="card-h">常态 SM 极速 vs 尾流/超车模式增益 <span class="pill is-tonal">最大 +${d.toFixed(1)} km/h</span></h3>
            <p class="mut" style="font-size:12px;margin:0 0 12px;">2026 规则取消 DRS、全员每圈均可开 SM（直道模式）；已剔除发车首圈、进出站圈与安全车慢圈，左为常态 SM 中位极速，右为吃尾流/开超车模式的峰值额外增益。</p>
            <div style="display:grid;gap:7px;">${r}</div>`}const h=s.querySelector("#assistsCard");if(h){const o=re.filter(c=>c.assists.isNoAssist).length,l=re.filter(c=>c.assists.abs).length,d=re.filter(c=>String(c.assists.tc||"").toUpperCase()==="MEDIUM").length,r=re.filter(c=>String(c.assists.tc||"").toUpperCase()==="FULL").length,g=re.map(c=>{const S=c.assists,x=String(S.tc||"OFF").toUpperCase();return`<tr>
            <td><i class="tdot" style="background:${B(c.team)};margin-right:6px;"></i><span class="drv-id">${n(c.name)}</span></td>
            <td><span class="pill ${x==="OFF"?"is-tonal":""}" style="height:22px;font-size:10.5px;">TC ${n(x)}</span></td>
            <td><span class="pill ${S.abs?"":"is-tonal"}" style="height:22px;font-size:10.5px;">${S.abs?"ABS ON":"ABS OFF"}</span></td>
            <td class="mono mut" style="font-size:11.5px;">${n((S.mixModes||[S.fuel_mix||"Standard"]).join("/"))}</td>
          </tr>`}).join("");h.innerHTML=`
          <h3 class="card-h">车手辅助配置分布 <span class="pill is-tonal">纯手操 ${o}/${re.length||E.length}</span></h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
            <span class="pill is-tonal">纯手操 ${o} 人</span>
            <span class="pill">TC 中 ${d} · 全 ${r}</span>
            <span class="pill">ABS 开 ${l} 人</span>
          </div>
          <div class="tbl-wrap"><table class="rtbl">
            <thead><tr><th>车手</th><th>牵引力</th><th>防抱死</th><th>燃油模式</th></tr></thead>
            <tbody>${g}</tbody>
          </table></div>`}}let ce=0,Ue=null;const j=s.querySelector("#replayCard"),Ye=s.querySelector("#sec-replay"),yt=O.event_replay,ct=O.event_insights||null;let ds=null;const Ms=t=>{const e=String(t||"").toUpperCase();return e==="S"||e.includes("SOFT")?["S","#E53935","#fff"]:e==="M"||e.includes("MED")?["M","#F5B82E","#1a1200"]:e==="H"||e.includes("HARD")?["H","#CBD5E1","#0B192C"]:e==="I"||e.includes("INTER")?["I","#2E9E5B","#fff"]:e==="W"||e.includes("WET")?["W","#2563EB","#fff"]:["","transparent","inherit"]},jt=t=>{const e=Math.max(0,t),a=Math.floor(e/60),h=Math.floor(e%60),o=Math.floor((e-Math.floor(e))*10);return`${String(a).padStart(2,"0")}:${String(h).padStart(2,"0")}.${o}`},Fs=t=>{const e=Math.max(0,Math.round(t)),a=Math.floor(e/60),h=e%60;return`${a}m${String(h).padStart(2,"0")}s`},qs=t=>{if(!t||t<=0)return"—";const e=Math.floor(t/6e4),a=(t%6e4/1e3).toFixed(3).padStart(6,"0");return`${e}:${a}`};if(j&&yt&&Array.isArray(yt.events)&&yt.events.length&&Array.isArray(yt.grid)&&yt.grid.length){j.classList.add("rp-card-root");const t=new Map(E.map(u=>[u.index,u])),e=yt.grid.filter(u=>t.has(u)),a=new Map(e.map((u,m)=>[u,m+1])),h=new Map(e.map(u=>{const m=t.get(u),F=m.stints_visual&&m.stints_visual[0]||m.stints_brief&&m.stints_brief[0]&&m.stints_brief[0].compound||"";return[u,Ms(F)[0]]})),o=O.curves||{},l=new Map,d=new Map;let r=1/0;for(const u of e){const m=o[String(u)]||[],F=new Map,y=new Map;let q=1/0;for(const R of m)R&&R.lap&&R.ms>0&&(F.set(Number(R.lap),Number(R.ms)),R.ms<q&&(q=R.ms),R.ms<r&&(r=R.ms),y.set(Number(R.lap),q));l.set(u,F),d.set(u,y)}const g=yt.lap_telem||{},c=Number(yt.duration)||Math.max(1,yt.events[yt.events.length-1][0]),S=(yt.finish||[]).filter(u=>t.has(u)),x=[];let _=[...e];const L=new Set,i=new Set,A=new Map(h),X=new Map(e.map(u=>[u,0]));let I=null,V=1,M="";const p=(u,m,F,y=null,q=null)=>({t:u,lap:m,order:[..._],retired:new Set(L),pitting:new Set(i),tyres:new Map(A),ovCount:new Map(X),flHolder:I,scState:M,feedItem:F,flashA:y,flashB:q});x.push(p(0,1,{t:0,lap:1,tag:"START",tone:"tonal",txt:"五灯熄灭，正赛发车！",a:-1,b:-1}));for(const u of yt.events){const[m,F,y,q,R,vt]=u;V=Math.max(V,F||1);const Ot=((Qs=t.get(q))==null?void 0:Qs.name)||`#${q}`,w=((Xs=t.get(R))==null?void 0:Xs.name)||`#${R}`;let T=null,K=null,qt=null;if(y==="OV"){if(_.includes(q)&&_.includes(R)&&!L.has(q)&&!L.has(R)){const tt=_.indexOf(q),Mt=_.indexOf(R);tt>Mt&&(_.splice(tt,1),_.splice(Mt,0,q),vt!=="PIT"&&X.set(q,(X.get(q)||0)+1),K=q,qt=R,T={t:m,lap:F,tag:vt==="PIT"?"PIT OV":"OVERTAKE",tone:vt==="PIT"?"plain":"pos",txt:`${Ot} 超越 ${w} · ${vt==="PIT"?"进站让位":vt||"赛道超车"}`,a:q,b:R})}}else if(y==="PIT")i.add(q),T={t:m,lap:F,tag:"PIT IN",tone:"warn",txt:`${Ot} 驶入维修区`,a:q,b:-1};else if(y==="TYR")i.delete(q),vt&&A.set(q,vt),T={t:m,lap:F,tag:"TYRE",tone:"tonal",txt:`${Ot} 换上 ${vt} 胎出站`,a:q,b:-1};else if(y==="FL")I=q,T={t:m,lap:F,tag:"FASTEST",tone:"fl",txt:`${Ot} 刷出全场最快圈 ${qs(R)}`,a:q,b:-1};else if(y==="COL")T={t:m,lap:F,tag:"CONTACT",tone:"neg",txt:`${Ot} 与 ${w} 发生碰撞 (${vt})`,a:q,b:R};else if(y==="DNF"){L.add(q),i.delete(q);const tt=_.indexOf(q);tt>=0&&(_.splice(tt,1),_.push(q)),T={t:m,lap:F,tag:"DNF",tone:"neg",txt:`${Ot} 退赛 (${vt||"Retired"})`,a:q,b:-1}}else if(y==="SC"){const tt=String(vt||"");if(tt.includes("DEPLOYED")||tt.includes("RETURNING")){M=tt;const Mt=tt.startsWith("VSC"),Se=Mt?tt.includes("RETURNING")?"虚拟安全车即将结束":"虚拟安全车 (VSC) 出动":tt.includes("RETURNING")?"安全车本圈进站":"安全车 (SC) 出动";T={t:m,lap:F,tag:Mt?"VSC":"SC",tone:"warn",txt:Se,a:-1,b:-1}}else if(tt.includes("RESUME_RACE")||tt.includes("RETURNED")){const Mt=!!M;M="",Mt&&(T={t:m,lap:F,tag:"GREEN",tone:"pos",txt:"绿旗挥动，比赛恢复！",a:-1,b:-1})}}T&&x.push(p(m,V,T,K,qt))}S.length===_.length&&S.some((u,m)=>_[m]!==u)?(_=[...S],i.clear(),M="",x.push(p(c+.5,V,{t:c+.5,lap:V,tag:"FINISH",tone:"tonal",txt:"格子旗挥动 · 计入赛后罚时，官方最终名次落定",a:-1,b:-1}))):(i.clear(),M="",x.push(p(c,V,{t:c,lap:V,tag:"FINISH",tone:"tonal",txt:`格子旗挥动 · ${((ta=t.get(_[0]))==null?void 0:ta.name)||""} 率先冲线夺冠！`,a:-1,b:-1})));const b=x[x.length-1].t,N=64,Y=new Array(N).fill(0),It=new Array(N).fill(0);for(const u of yt.events){const m=Math.min(N-1,Math.max(0,Math.floor(u[0]/Math.max(1,b)*N)));u[2]==="OV"&&u[5]!=="PIT"?Y[m]++:u[2]==="COL"&&It[m]++}const qe=Math.max(1,...Y),Ke=Math.max(1,...It),Ee=(ct&&ct.sc_windows||[]).map(u=>{const m=u.tStart/Math.max(1,b)*640,F=u.tEnd/Math.max(1,b)*640,y=Math.max(18,F-m),q=u.type==="VSC";return`<rect x="${m.toFixed(1)}" y="0" width="${y.toFixed(1)}" height="34" fill="${q?"rgba(250,204,21,.42)":"rgba(245,158,11,.54)"}"/>
                <rect x="${m.toFixed(1)}" y="0" width="${y.toFixed(1)}" height="4" fill="${q?"#EAB308":"#EA580C"}"/>
                <text x="${(m+y/2).toFixed(1)}" y="13" text-anchor="middle" font-family="var(--mono)" font-size="8.5" font-weight="800" fill="${q?"#713F12":"#7C2D12"}">${u.type}</text>`}).join(""),de=Y.map((u,m)=>{const F=It[m],y=m*10+1,q=u>0?Math.max(4,Math.round(u/qe*30)):0,R=F>0?Math.max(6,Math.round(F/Ke*28)):0;return(q>0?`<rect x="${y}" y="${34-q}" width="7.5" height="${q}" rx="2.5" fill="var(--accent)" opacity=".82"/>`:"")+(R>0?`<rect x="${y+2.5}" y="${34-R}" width="3" height="${R}" rx="1.5" fill="#EF4444"/>`:"")}).join(""),fe=(ct&&ct.highlights||[]).map(u=>`<button type="button" class="rp-hl-chip" data-hlt="${u.t}" title="${n(u.desc||"")}"><span>${u.icon||"⚡"}</span><span>${n(u.label)}</span></button>`).join(""),Ze='<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.14v14l11-7-11-7z"/></svg>',us='<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1.2"/><rect x="14" y="5" width="4" height="14" rx="1.2"/></svg>',pe='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',ye='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';let Tt=!1,nt=null,G=44;j.innerHTML=`
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
            <button type="button" id="rpPlayBtn" class="rp-icon-btn is-primary" aria-label="播放 / 暂停" title="播放 / 暂停">${Ze}</button>
            <button type="button" id="rpResetBtn" class="rp-icon-btn" aria-label="回到熄灯发车" title="从头播放">${pe}</button>
            <div class="rp-mob-hide" style="display:inline-flex;gap:4px;" id="rpSpeedBtns">
              <button type="button" class="pill" data-spd="10" style="height:30px;cursor:pointer;border:0;">10×</button>
              <button type="button" class="pill is-tonal" data-spd="30" style="height:30px;cursor:pointer;border:0;">30×</button>
              <button type="button" class="pill" data-spd="60" style="height:30px;cursor:pointer;border:0;">60×</button>
              <button type="button" class="pill" data-spd="120" style="height:30px;cursor:pointer;border:0;">120×</button>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap;">
            <span class="pill is-tonal mono" id="rpClockBadge" style="height:30px;font-size:12px;">00:00.0 / ${jt(b)}</span>
            <span class="pill mono" id="rpLapBadge" style="height:30px;font-size:12px;">LAP 01</span>
            <span class="pill rp-mob-hide" id="rpEvCount" style="height:30px;font-size:11.5px;">0 / ${x.length-1} 事件</span>
            <button type="button" id="rpFocusBtn" class="rp-focus-btn" title="单屏全览全部车手（Esc 退出）">⛶ 专注全屏</button>
          </div>
        </div>
        <div id="rpScBanner" class="rp-sc-banner" role="status" aria-live="polite">
          <span id="rpScText">SAFETY CAR DEPLOYED</span>
          <span id="rpScSub" class="mono">ALL CARS HOLD POSITION</span>
        </div>
        ${fe?`<div class="rp-hl-bar rp-mob-hide" id="rpHlBar">${fe}</div>`:""}
        <div class="rp-pulse-legend rp-mob-hide">
          <div style="display:inline-flex;gap:12px;align-items:center;">
            <span><i class="rp-leg-dot" style="background:var(--accent);"></i>超车密度</span>
            <span><i class="rp-leg-dot" style="background:#EF4444;"></i>碰撞事件</span>
            <span><i class="rp-leg-dot" style="background:#F59E0B;"></i>VSC / SC 区间</span>
          </div>
          <span>点击波形任意位置可精准跳转</span>
        </div>
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
          <span class="mono mut" style="font-size:11px;">00:00</span>
          <div class="rp-pulse-wrap">
            <svg id="rpPulseSvg" class="rp-pulse-svg" viewBox="0 0 640 34" preserveAspectRatio="none" aria-label="赛事事件密度脉冲图">
              ${Ee}${de}
              <line id="rpPulseNeedle" x1="0" y1="0" x2="0" y2="34" stroke="var(--ink)" stroke-width="2.2"/>
            </svg>
            <input type="range" id="rpSlider" min="0" max="${b.toFixed(1)}" step="0.5" value="0" style="width:100%;margin:0;accent-color:var(--accent);cursor:pointer;" aria-label="比赛实时时间轴"/>
          </div>
          <span class="mono mut" style="font-size:11px;">${jt(b)}</span>
        </div>
        <div id="rpFocusHud" class="rp-focus-hud"></div>
        <div class="rp-tip-bar">
          <span>💡 点击任意车手行可锁定追踪，查看实时前后车与专属事件流</span>
        </div>
        <div class="rp-layout">
          <div class="rp-tower-wrap">
            <div class="rp-cols-head rp-grid-cols">
              <span>POS</span>
              <span>车手</span>
              <span style="text-align:center;">胎</span>
              <span style="text-align:right;">上一圈</span>
              <span>最高胎耗</span>
              <span>ERS 余电</span>
              <span style="text-align:right;">超车</span>
              <span style="text-align:right;">变化</span>
            </div>
            <div id="rpStage" style="position:relative;height:${e.length*44+8}px;overflow:hidden;">
              ${e.map(u=>{const m=t.get(u);return`<div class="rp-row rp-row-click rp-grid-cols" data-ridx="${u}" title="点击锁定追踪 ${n(m.name)}" style="position:absolute;left:0;right:0;top:0;height:38px;padding:0 12px 0 8px;border-radius:999px;background:var(--surface-2);transition:transform 0.42s cubic-bezier(0.22,1,0.36,1),background-color 0.22s ease,border-color 0.18s ease,opacity 0.25s ease;">
                  <span class="rp-pos mono" style="width:30px;height:22px;border-radius:999px;display:grid;place-items:center;font-size:11px;font-weight:800;background:var(--surface);color:var(--ink);"></span>
                  <span style="display:flex;align-items:center;gap:7px;min-width:0;">
                    <i class="tdot" style="background:${B(m.team)};flex:none;"></i>
                    <span class="drv-id" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12.5px;">${n(m.name)}</span>
                  </span>
                  <span class="rp-tyre" style="width:22px;height:22px;border-radius:50%;display:grid;place-items:center;font:800 10.5px/1 var(--mono);margin:0 auto;"></span>
                  <span class="rp-laptime" title="上一圈圈速">—</span>
                  <span class="rp-meter rp-meter-wear" title="最高单轮磨损"><span class="rp-meter-bar"><i class="rp-meter-fill rp-wear-fill" style="width:0%"></i></span><span class="rp-wear-txt" style="min-width:30px;text-align:right;">—</span></span>
                  <span class="rp-meter rp-meter-ers" title="ERS 电池余量"><span class="rp-meter-bar"><i class="rp-meter-fill rp-ers-fill" style="width:0%;background:#0EA5E9;"></i></span><span class="rp-ers-txt" style="min-width:30px;text-align:right;">—</span></span>
                  <span class="rp-ov mono" style="text-align:right;font-size:11px;color:var(--ink-3);white-space:nowrap;"></span>
                  <span class="rp-delta mono" style="text-align:right;font-size:11.5px;font-weight:700;white-space:nowrap;"></span>
                </div>`}).join("")}
            </div>
          </div>
          <div class="rp-ticker-wrap" style="margin-top:10px;">
            <div id="rpTicker" class="rp-ticker-list" style="display:grid;gap:6px;padding:12px 16px;border-radius:20px;background:var(--surface-2);min-height:64px;"></div>
          </div>
        </div>`;const Zt=new Map;j.querySelectorAll(".rp-row").forEach(u=>Zt.set(Number(u.dataset.ridx),u));const be=j.querySelector("#rpStage"),ea=j.querySelector(".rp-tower-wrap"),vs=j.querySelector("#rpSlider"),hs=j.querySelector("#rpPulseSvg"),ms=j.querySelector("#rpPulseNeedle"),Le=j.querySelector("#rpPlayBtn"),qa=j.querySelector("#rpResetBtn"),ue=j.querySelector("#rpFocusBtn"),Ea=j.querySelector("#rpClockBadge"),La=j.querySelector("#rpLapBadge"),Ta=j.querySelector("#rpEvCount"),sa=j.querySelector("#rpScBanner"),Ba=j.querySelector("#rpScText"),Aa=j.querySelector("#rpScSub"),Je=j.querySelector("#rpFocusHud"),Pa=j.querySelector("#rpTicker");let bt=0,aa=-1,na=30,$e=!1,gs=0;const xs=()=>{const u=e.length||1;if(Tt){const m=ea.querySelector(".rp-cols-head"),F=m?m.offsetHeight+4:26,y=Math.max(260,(ea.clientHeight||window.innerHeight-230)-F-6);G=Math.max(24,Math.min(42,Math.floor(y/u)));const q=Math.max(20,G-4);be.style.height=`${u*G+4}px`,Zt.forEach(R=>{R.style.height=`${q}px`,R.style.fontSize=G<30?"11px":"12.5px"})}else G=44,be.style.height=`${u*44+8}px`,Zt.forEach(m=>{m.style.height="38px",m.style.fontSize="12.5px"})},Ra=u=>{let m=0,F=x.length-1;for(;m<F;){const y=m+F+1>>1;x[y].t<=u?m=y:F=y-1}return m},$t=(u,m=!1)=>{var vt,Ot;if(bt=Math.max(0,Math.min(b,u)),vs.value=bt.toFixed(1),Ea.textContent=`${jt(bt)} / ${jt(b)}`,ms){const w=bt/Math.max(1,b)*640;ms.setAttribute("x1",w.toFixed(1)),ms.setAttribute("x2",w.toFixed(1))}const F=Ra(bt);if(!m&&F===aa)return;aa=F;const y=x[F];if(La.textContent=`LAP ${String(y.lap).padStart(2,"0")}`,Ta.textContent=`${F} / ${x.length-1} 事件`,y.scState){const w=y.scState.startsWith("VSC"),T=y.scState.includes("RETURNING");sa.className=`rp-sc-banner is-show ${w?"is-vsc":"is-sc"}`,Ba.textContent=w?T?"🟡 VIRTUAL SAFETY CAR ENDING · 虚拟安全车即将结束":"🟡 VIRTUAL SAFETY CAR · 虚拟安全车出动":T?"🟡 SAFETY CAR IN THIS LAP · 本圈安全车进站":"🟡 SAFETY CAR DEPLOYED · 安全车已出动",Aa.textContent=`LAP ${y.lap} · ${jt(bt)}`}else sa.className="rp-sc-banner";if(nt!==null&&y.order.includes(nt)){const w=y.order.indexOf(nt),T=t.get(nt),K=w>0?(vt=t.get(y.order[w-1]))==null?void 0:vt.name:"领跑全场",qt=w<y.order.length-1?(Ot=t.get(y.order[w+1]))==null?void 0:Ot.name:"队尾",tt=(g[String(nt)]||{})[String(y.lap)]||[-1,-1];Je.className="rp-focus-hud is-show",Je.innerHTML=`<span>🎯 追踪中：<b>${n((T==null?void 0:T.name)||"")}</b> · <b>P${w+1}</b> · 前车 ${n(K)} / 后车 ${n(qt)} · 超车 ${y.ovCount.get(nt)||0} 次${tt[0]>=0?` · 胎耗 ${tt[0]}%`:""}${tt[1]>=0?` · ERS ${tt[1]}%`:""}</span><button type="button" class="rp-hud-clear" id="rpHudClear">取消追踪</button>`;const Mt=Je.querySelector("#rpHudClear");Mt&&(Mt.onclick=()=>{nt=null,$t(bt,!0)})}else Je.className="rp-focus-hud";const q=Tt?16:3,R=[];for(let w=F;w>=0&&R.length<q;w--){const T=x[w].feedItem;T&&(nt!==null&&T.a!==nt&&T.b!==nt&&T.tag!=="START"&&T.tag!=="FINISH"&&T.tag!=="SC"&&T.tag!=="VSC"&&T.tag!=="GREEN"||R.push(T))}Pa.innerHTML=(R.length?R:[x[F].feedItem]).filter(Boolean).map((w,T)=>{const K=w.tone==="pos"?"color-mix(in srgb,var(--pos) 14%,transparent)":w.tone==="neg"?"color-mix(in srgb,var(--neg) 14%,transparent)":w.tone==="warn"?"color-mix(in srgb,var(--warn) 18%,transparent)":w.tone==="fl"?"var(--flp-soft)":"var(--tonal)",qt=w.tone==="pos"?"var(--pos)":w.tone==="neg"?"var(--neg)":w.tone==="warn"?"var(--warn)":w.tone==="fl"?"var(--flp)":"var(--tonal-ink)";return`<div style="display:flex;align-items:center;gap:8px;font-size:${T===0?"12.5px":"11.5px"};opacity:${T===0?"1":"0.72"};font-weight:${T===0?"600":"400"};">
            <span class="mono mut" style="font-size:10.5px;flex:none;">${jt(w.t)}·L${w.lap}</span>
            <span class="mono" style="padding:2px 7px;border-radius:999px;font-size:10px;font-weight:700;background:${K};color:${qt};flex:none;">${n(w.tag)}</span>
            <span style="color:var(--ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${n(w.txt)}</span>
          </div>`}).join(""),y.order.length,y.order.forEach((w,T)=>{var ma,ga;const K=Zt.get(w);if(!K)return;const qt=y.retired.has(w),tt=y.pitting.has(w),Mt=(y.flashA===w||y.flashB===w)&&F>0,Se=nt===w,oa=nt!==null&&!Se;K.style.transform=`translateY(${T*G}px)`,K.classList.toggle("is-focused",Se),K.classList.toggle("is-dimmed",oa&&!qt),K.style.opacity=qt?"0.38":oa?"0.48":"1",K.style.background=Se||T===0?"var(--tonal)":Mt?"color-mix(in srgb, var(--accent) 12%, var(--surface-2))":"var(--surface-2)";const ys=K.querySelector(".rp-pos");ys.textContent=qt?"DNF":`P${T+1}`,ys.style.background=T===0?"var(--accent)":"var(--surface)",ys.style.color=T===0?"#fff":"var(--ink)";const[Na,Ha,za]=Ms(y.tyres.get(w)),bs=K.querySelector(".rp-tyre");bs.textContent=Na,bs.style.background=Ha,bs.style.color=za;const Qe=y.lap>1?y.lap-1:bt>=b-1?y.lap:0,we=Qe>0&&((ma=l.get(w))==null?void 0:ma.get(Qe))||0,ra=K.querySelector(".rp-laptime");ra.textContent=we>0?qs(we):"—";const ja=we>0&&we<=r+2,Ia=Qe>0&&((ga=d.get(w))==null?void 0:ga.get(Qe))||1/0;ra.className=`rp-laptime${ja?" is-fl":we>0&&we<=Ia?" is-pb":""}`;const ca=(g[String(w)]||{})[String(y.lap)]||(g[String(w)]||{})[String(Math.max(1,y.lap-1))]||[-1,-1],Be=ca[0],$s=ca[1],Ss=K.querySelector(".rp-wear-fill"),da=K.querySelector(".rp-wear-txt");Be>=0?(Ss.style.width=`${Math.min(100,Be)}%`,Ss.style.background=Be>=65?"#EF4444":Be>=40?"#F59E0B":"#22C55E",da.textContent=`${Be}%`):(Ss.style.width="0%",da.textContent="—");const pa=K.querySelector(".rp-ers-fill"),ua=K.querySelector(".rp-ers-txt");$s>=0?(pa.style.width=`${Math.min(100,$s)}%`,ua.textContent=`${$s}%`):(pa.style.width="0%",ua.textContent="—");const va=K.querySelector(".rp-ov"),ha=y.ovCount.get(w)||0;y.flHolder===w?va.innerHTML='<span class="fl-purple" style="font-size:10px;padding:2px 6px;">FL</span>':va.textContent=ha>0?`超${ha}`:"";const Bt=K.querySelector(".rp-delta");if(tt)Bt.textContent="PIT",Bt.style.color="var(--warn)";else if(qt)Bt.textContent="OUT",Bt.style.color="var(--neg)";else{const Xe=(a.get(w)||T+1)-(T+1);Xe>0?(Bt.textContent=`▲+${Xe}`,Bt.style.color="var(--pos)"):Xe<0?(Bt.textContent=`▼${Xe}`,Bt.style.color="var(--neg)"):(Bt.textContent="—",Bt.style.color="var(--ink-3)")}})},Te=()=>{$e=!1,ce&&(cancelAnimationFrame(ce),ce=0),Le.innerHTML=Ze,Le.setAttribute("aria-label","播放")},ia=u=>{if(!$e)return;const m=Math.min(.1,(u-gs)/1e3);gs=u;const F=bt+m*na;if(F>=b){$t(b,!0),Te();return}$t(F),ce=requestAnimationFrame(ia)},fs=()=>{bt>=b-.1&&$t(0,!0),$e=!0,Le.innerHTML=us,Le.setAttribute("aria-label","暂停"),gs=performance.now(),ce=requestAnimationFrame(ia)},la=u=>{Tt=u,j.classList.toggle("is-fullscreen",u),document.documentElement.classList.toggle("rp-focus-open",u),document.body.style.overflow=u?"hidden":"",u?(ue.innerHTML=ye,ue.setAttribute("aria-label","退出专注全屏"),ue.title="退出专注全屏 (Esc)"):(ue.textContent="⛶ 专注全屏",ue.setAttribute("aria-label","进入专注全屏"),ue.title="单屏全览全部车手（Esc 退出）"),requestAnimationFrame(()=>{xs(),$t(bt,!0)})};ds=(u,m=!0,F=!0)=>{F&&!Tt?la(!0):Ye&&!Tt&&Ye.scrollIntoView({behavior:"smooth",block:"start"}),$t(Math.max(0,Number(u)||0),!0),m&&!$e&&fs()},Le.onclick=()=>{$e?Te():fs()},qa.onclick=()=>{Te(),$t(0,!0)},ue.onclick=()=>la(!Tt),vs.oninput=()=>{Te(),$t(Number(vs.value),!0)},hs&&(hs.onclick=u=>{const m=hs.getBoundingClientRect(),F=Math.max(0,Math.min(1,(u.clientX-m.left)/Math.max(1,m.width)));Te(),$t(F*b,!0)}),j.querySelectorAll("#rpSpeedBtns [data-spd]").forEach(u=>{u.onclick=()=>{na=Number(u.dataset.spd),j.querySelectorAll("#rpSpeedBtns [data-spd]").forEach(m=>m.classList.toggle("is-tonal",m===u))}}),j.querySelectorAll("#rpHlBar [data-hlt]").forEach(u=>{u.onclick=()=>{$t(Number(u.dataset.hlt),!0),$e||fs()}}),Zt.forEach((u,m)=>{u.onclick=()=>{nt=nt===m?null:m,$t(bt,!0)}}),Ue=()=>{Tt&&(xs(),$t(bt,!0))},window.addEventListener("resize",Ue),xs(),$t(0,!0)}else Ye&&(Ye.style.display="none");const ps=s.querySelector("#eventInsightsWrap"),Es=s.querySelector("#legacyCombatGrid"),Ls=s.querySelector("#rhythmCard");if(ps&&ct){Ls&&(Ls.style.display="none"),Es&&(Es.style.gridTemplateColumns="1fr");const t=(ct.battles||[]).length?(ct.battles||[]).map(i=>`
            <div class="ei-row">
              <div class="ei-row-main">
                <div class="ei-row-title">
                  <span>${n(i.aName)} vs ${n(i.bName)}</span>
                  <span class="ei-badge-pos ei-badge-up">${i.exchanges} 次互超</span>
                </div>
                <div class="ei-row-sub">L${i.lapStart}${i.lapEnd>i.lapStart?`–L${i.lapEnd}`:""} · 持续 ${i.dur}s · 胜出 <b>${n(i.winnerName)}</b>${i.zones&&i.zones.length?` · ${n(i.zones.join(" / "))}`:""}</div>
              </div>
              <button type="button" class="ei-jump" data-jump="${Math.max(0,i.tStart-2)}">▶ ${jt(i.tStart)}</button>
            </div>`).join(""):'<p class="mut" style="font-size:12.5px;margin-top:8px;">本场暂无多回合往复缠斗。</p>',e=ct.lead_timeline&&ct.lead_timeline.leaders||[],a=ct.lead_timeline&&ct.lead_timeline.changes||[],h=["#0B57D0","#7C5CFF","#EC799B","#0C8A67","#F59E0B","#64748B"],o=e.length?`<div class="ei-lead-bar">${e.map((i,A)=>`<span style="width:${Math.max(3,i.pct)}%;background:${h[A%h.length]};" title="${n(i.name)} · ${Fs(i.sec)} (${i.pct}%)"></span>`).join("")}</div>`:"",l=e.slice(0,5).map((i,A)=>`
        <div class="ei-row">
          <div class="ei-row-main">
            <div class="ei-row-title"><i class="tdot" style="background:${h[A%h.length]};"></i><span>${n(i.name)}</span></div>
            <div class="ei-row-sub">领跑 ${i.stints} 段 · 全场占比 ${i.pct}%</div>
          </div>
          <span class="mono" style="font-weight:800;font-size:13px;color:var(--ink);">${Fs(i.sec)}</span>
        </div>`).join(""),d=a.length?`<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;">${a.slice(0,4).map(i=>`<button type="button" class="ei-jump" data-jump="${Math.max(0,i.t-2)}" title="${n(i.fromName)} → ${n(i.toName)}">▶ L${i.lap} ${n(i.toName)} 登顶</button>`).join("")}</div>`:"",r=ct.start_15s||[],g=r.filter(i=>i.gain15s>0).slice(0,4),c=[...r].sort((i,A)=>i.gain15s-A.gain15s).filter(i=>i.gain15s<0).slice(0,3),S=[...g,...c].map(i=>{const A=i.gain15s>0,X=i.gainL1-i.gain15s;return`<div class="ei-row">
          <div class="ei-row-main">
            <div class="ei-row-title">
              <span>${n(i.name)}</span>
              <span class="ei-badge-pos ${A?"ei-badge-up":"ei-badge-dn"}">15s ${A?`+${i.gain15s}`:i.gain15s}</span>
            </div>
            <div class="ei-row-sub">P${i.grid} → 15s P${i.pos15s} → 首圈末 P${i.posL1}（首圈后段 ${X>=0?`+${X}`:X}）</div>
          </div>
          <button type="button" class="ei-jump" data-jump="0">▶ 看发车</button>
        </div>`}).join(""),x=[...ct.pit_cycles||[]].sort((i,A)=>A.netGain-i.netGain).slice(0,3),_=(ct.incidents||[]).slice(0,3),L=[...x.map(i=>`
          <div class="ei-row">
            <div class="ei-row-main">
              <div class="ei-row-title">
                <span>🔧 ${n(i.name)} · L${i.lap} 进站</span>
                <span class="ei-badge-pos ${i.netGain>=0?"ei-badge-up":"ei-badge-dn"}">净 ${i.netGain>=0?`+${i.netGain}`:i.netGain}</span>
                ${i.underSC?`<span class="ei-badge-pos ei-badge-sc">${i.underSC} 窗口</span>`:""}
              </div>
              <div class="ei-row-sub">进站前 P${i.posPre} → 出站 P${i.posExit} → 消化后 P${i.posSettled}${i.compound?` · 换 ${i.compound} 胎`:""}</div>
            </div>
            <button type="button" class="ei-jump" data-jump="${Math.max(0,i.t-3)}">▶ ${jt(i.t)}</button>
          </div>`),..._.map(i=>`
          <div class="ei-row">
            <div class="ei-row-main">
              <div class="ei-row-title">
                <span>💥 ${n(i.aName)} × ${n(i.bName)}</span>
                ${i.forcedPit?'<span class="ei-badge-pos ei-badge-dn">疑似受损进站</span>':""}
              </div>
              <div class="ei-row-sub">L${i.lap} · 20s 内位次损失：${n(i.aName)} -${i.aDrop} / ${n(i.bName)} -${i.bDrop}</div>
            </div>
            <button type="button" class="ei-jump" data-jump="${Math.max(0,i.t-2)}">▶ ${jt(i.t)}</button>
          </div>`)].join("");ps.innerHTML=`
        <div class="ei-grid">
          <div class="card">
            <div class="card-head"><h3>⚔️ 宿敌缠斗榜（事件级往复攻防）</h3><span class="pill is-tonal">${(ct.battles||[]).length} 场焦灼对决</span></div>
            <div class="ei-list">${t}</div>
          </div>
          <div class="card">
            <div class="card-head"><h3>👑 精确领跑时长与 P1 易主</h3><span class="pill">${a.length} 次领跑易主</span></div>
            ${o}
            <div class="ei-list">${l}</div>
            ${d}
          </div>
          <div class="card">
            <div class="card-head"><h3>🚀 发车 15 秒火箭榜 vs 首圈末</h3><span class="pill">熄灯 0–15s 实测</span></div>
            <div class="ei-list">${S}</div>
          </div>
          <div class="card">
            <div class="card-head"><h3>🔧 进站净得失与事故连锁</h3><span class="pill">Undercut / 碰撞波及</span></div>
            <div class="ei-list">${L||'<p class="mut" style="font-size:12.5px;">本场无显著进站或碰撞连锁波动。</p>'}</div>
          </div>
        </div>`,ps.querySelectorAll("[data-jump]").forEach(i=>{i.onclick=()=>{ds&&ds(Number(i.dataset.jump),!0,!0)}})}const Ts=()=>s.querySelectorAll(".g-select.is-open").forEach(t=>t.classList.remove("is-open"));document.addEventListener("click",Ts);const Bs=t=>{if(t.key==="Escape"&&(s.querySelectorAll(".g-select.is-open").forEach(e=>e.classList.remove("is-open")),j&&j.classList.contains("is-fullscreen"))){j.classList.remove("is-fullscreen"),document.documentElement.classList.remove("rp-focus-open"),document.body.style.overflow="";const e=j.querySelector("#rpFocusBtn");e&&(e.textContent="⛶ 专注全屏")}};return document.addEventListener("keydown",Bs),We(),()=>{ce&&cancelAnimationFrame(ce),Ue&&window.removeEventListener("resize",Ue),document.documentElement.classList.remove("rp-focus-open"),document.body.style.overflow="",document.removeEventListener("click",Ts),document.removeEventListener("keydown",Bs)}}return he(at,wt)}const ln={key:0,class:"wrap"},on={class:"wrap sec-nav-wrap"},rn={class:"sec-nav","aria-label":"章节导航"},cn=["href","onClick"],dn={class:"sn-fab-shell"},pn={key:0,class:"sn-fab-menu",role:"menu","aria-label":"快速跳转章节"},un={class:"sn-fab-head"},vn={class:"sn-fab-grid"},hn=["onClick"],mn=["aria-expanded"],gn={class:"sn-fab-ico","aria-hidden":"true"},xn={class:"sn-fab-lbl"},fn=fa({__name:"ProtoRaceView",props:{payload:{},leagueLabel:{},embedded:{type:Boolean}},setup(s){const at=s,wt=Pe(null),kt=Pe("sec-results"),it=Pe(!1);let B=null;const n=[{id:"sec-results",label:"成绩积分"},{id:"sec-replay",label:"实时重放"},{id:"sec-speed",label:"极速"},{id:"sec-ers",label:"ERS"},{id:"sec-qual",label:"排位"},{id:"sec-overtakes",label:"超车缠斗"},{id:"sec-charts",label:"节奏图表"},{id:"sec-strategy",label:"策略进站"},{id:"sec-telemetry",label:"深度遥测"},{id:"sec-thesis",label:"主线时间"},{id:"sec-takeaways",label:"结论"},{id:"sec-drivers",label:"车手详评"},{id:"sec-compare",label:"对决雷达"}];function Pt(){var lt;return((lt=n.find(H=>H.id===kt.value))==null?void 0:lt.label)||"章节导航"}function J(lt){var P;const H=(P=wt.value)==null?void 0:P.querySelector("#"+lt);H&&(kt.value=lt,it.value=!1,H.scrollIntoView({behavior:"smooth",block:"start"}))}function Dt(){if(!wt.value)return;const lt=window.scrollY+180;let H=n[0].id;for(const P of n){const _t=wt.value.querySelector("#"+P.id);_t&&_t.getBoundingClientRect().top+window.scrollY<=lt&&(H=P.id)}kt.value=H}async function Jt(){var P,_t,ve,k;if(B==null||B(),B=null,await Ua(),!wt.value||!((P=at.payload)!=null&&P.analysis))return;const lt=an((_t=at.payload.record)==null?void 0:_t.track_id);let H="";if(lt)try{const $=await fetch(lt);$.ok&&(H=await $.text())}catch{}try{B=nn(wt.value,at.payload,H,{leagueLabel:at.leagueLabel||((k=(ve=at.payload.record)==null?void 0:ve.league)==null?void 0:k.toUpperCase())||"RINACE"})}catch($){console.error("[ProtoRaceView]",$)}}return Oa(()=>at.payload,()=>{Jt()}),Da(()=>{Jt(),window.addEventListener("scroll",Dt,{passive:!0})}),Ga(()=>{B==null||B(),window.removeEventListener("scroll",Dt)}),(lt,H)=>(W(),Z("div",{ref_key:"rootEl",ref:wt,class:"proto-race-root"},[s.embedded?St("",!0):(W(),Z("div",ln,[...H[3]||(H[3]=[v("section",{id:"hero",class:"hero","aria-label":"赛事概览"},null,-1)])])),v("div",on,[v("nav",rn,[(W(),Z(Ae,null,ts(n,P=>v("a",{key:P.id,href:`#${P.id}`,class:es(["sn-pill",{"is-active":kt.value===P.id}]),onClick:Va(_t=>J(P.id),["prevent"])},D(P.label),11,cn)),64))])]),it.value?(W(),Z("div",{key:1,class:"sn-fab-backdrop",onClick:H[0]||(H[0]=P=>it.value=!1)})):St("",!0),v("div",dn,[it.value?(W(),Z("div",pn,[v("div",un,[H[4]||(H[4]=v("span",null,"章节导航",-1)),v("button",{type:"button",class:"sn-fab-close","aria-label":"关闭导航",onClick:H[1]||(H[1]=P=>it.value=!1)},"✕")]),v("div",vn,[(W(),Z(Ae,null,ts(n,P=>v("button",{key:P.id,type:"button",class:es(["sn-fab-item",{"is-active":kt.value===P.id}]),onClick:_t=>J(P.id)},D(P.label),11,hn)),64))])])):St("",!0),v("button",{type:"button",class:"sn-fab-btn","aria-expanded":it.value?"true":"false","aria-label":"打开章节导航",onClick:H[2]||(H[2]=P=>it.value=!it.value)},[v("span",gn,D(it.value?"✕":"☰"),1),v("span",xn,D(Pt()),1)],8,mn)]),H[5]||(H[5]=Wa('<div class="wrap"><section id="sec-results" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Results &amp; Championship</span><h2 class="sec-title">正赛成绩与本场积分变化</h2></div><p class="sec-lead">发车位置到最终名次的完整演变、轮胎策略与本场对赛季积分榜的真实冲击，横向并排呈现。</p></div><div class="grid-results"><div class="card" id="resultsCard"></div><div class="card" id="champCard"></div></div></section><section id="sec-replay" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Event-Driven Live Replay · Lights Out to Chequered Flag</span><h2 class="sec-title">基于事件的实时名次演变动画</h2></div><p class="sec-lead">依据每一条毫秒级超车、进站、换胎、最快圈与退赛事件实时还原从熄灯发车到格子旗冲线的完整位置演变。</p></div><div class="card has-rim" id="replayCard"></div></section><section id="sec-speed" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Speed Trap · Interactive Gauge</span><h2 class="sec-title">车手极速仪表盘</h2></div><p class="sec-lead">支持点击右侧榜单或使用仪表盘左右箭头（← / →）切换车手，直观读取直道尾速与全场极速差。</p></div><div class="card has-rim cockpit" id="speedCockpit"></div></section><section id="sec-ers" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Energy Management · ERS Gauge</span><h2 class="sec-title">能量管理（ERS）仪表盘</h2></div><p class="sec-lead">在部署量相当的前提下，回收越多说明能量管理越高效；支持左右切换车手检视单圈峰值与最低余电。</p></div><div class="card cockpit" id="ersCockpit"></div></section><section id="sec-qual" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Qualifying · Sector Gauge</span><h2 class="sec-title">排位赛与分段紫标仪表</h2></div><p class="sec-lead">紫色标注全场最快排位圈与 S1 / S2 / S3 最快计时段，左右切换车手对照与杆位差距。</p></div><div class="card cockpit" id="qualCockpit"></div></section><section id="sec-overtakes" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Overtakes · Rhythm · Combat</span><h2 class="sec-title">超车战、逐圈节奏与缠斗热点</h2></div><p class="sec-lead">有效赛道超车与进站让位严格拆离，左侧仪表可切换检视每位车手的超车 / 被超 / 全场占比。</p></div><div class="card cockpit" id="overtakeCockpit"></div><div id="eventInsightsWrap" style="margin-top:18px;"></div><div class="grid-2" id="legacyCombatGrid" style="margin-top:18px;"><div class="card" id="rhythmCard"></div><div class="card" id="combatCard"></div></div></section><section id="sec-charts" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Charts · Pace · Sectors</span><h2 class="sec-title">比赛进程图表与分段时间节奏</h2></div><p class="sec-lead">位置走势与逐圈圈速共用同一组关注车手开关；下方可按 S1 / S2 / S3 / 均速 / 末段漂移切换仪表。</p></div><div class="card"><div id="chartDriverChips" class="chip-bar"></div><div class="grid-2"><div class="sub-card" id="posChartCard"></div><div class="sub-card" id="paceChartCard"></div></div></div><div class="card cockpit" style="margin-top:18px;" id="paceCockpit"></div></section><section id="sec-strategy" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Strategy · Stint Map · Pit &amp; Penalties</span><h2 class="sec-title">策略分档、轮胎时间轴与进站/车损/判罚</h2></div><p class="sec-lead">保留 png-race-report 完整两层策略口径，配逐圈胎段图与四维拆解。</p></div><div class="card" id="stintMapCard"></div><div class="card" style="margin-top:18px;" id="strategyCard"></div><div class="grid-4" style="margin-top:18px;" id="minedBento"></div></section><section id="sec-telemetry" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Deep Telemetry · Wear · Fuel · Slipstream · Assists</span><h2 class="sec-title">深度遥测：四轮胎损、燃油策略、尾流增益与辅助分布</h2></div><p class="sec-lead">直接从 PnG 逐圈遥测帧挖掘的高阶维度：跨胎段四轮胎损率、逐圈耗油余量、干净空气 vs 尾流极速与辅助配置。</p></div><div class="grid-2"><div class="card" id="tyreWearCard"></div><div class="card" id="fuelCard"></div></div><div class="grid-2" style="margin-top:18px;"><div class="card" id="slipstreamCard"></div><div class="card" id="assistsCard"></div></div></section><section id="sec-thesis" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Thesis · Weather · Race Flow</span><h2 class="sec-title">本场主线、天气约束与正赛时间线</h2></div><p class="sec-lead">三张主线判定卡 + 起步胎/配方分布与逐圈天空色带 + 关键圈里程碑。</p></div><div class="grid-2"><div class="card" id="thesisCard"></div><div class="card" id="weatherCard"></div></div><div class="card" style="margin-top:18px;" id="timelineCard"></div></section><section id="sec-takeaways" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Takeaways · Gauge Carousel</span><h2 class="sec-title">本场核心结论</h2></div><p class="sec-lead">完整保留 png-race-report 引擎输出的全部带证据结论，桌面 3 联 / 移动单卡平滑左右切换。</p></div><div id="takeawaysWrap"></div></section><section id="sec-drivers" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Driver Evaluations · 8-Dim Gauge</span><h2 class="sec-title">车手详评仪表盘（全量车手）</h2></div><p class="sec-lead">左右切换车手查看 8 维综合评分环与完整排位 / 正赛 / ERS 逐段详评，也可一键展开全览。</p></div><div class="card has-rim" id="driverCockpitWrap"></div></section><section id="sec-compare" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Head to Head · 8-Dim Radar</span><h2 class="sec-title">车手对决雷达与七项硬指标</h2></div><p class="sec-lead">任选两位车手或点选本场真实缠斗对决，八维雷达叠加与七项数据并排对比。</p></div><div class="card" id="compareCard"></div></section></div>',1))],512))}}),yn={key:0,class:"wrap"},bn={key:2,class:"wrap r-err"},$n={key:3,class:"wrap ro-shell"},Sn={key:0,class:"hero ro-hero"},wn={class:"hero-left"},kn={class:"eyebrow-row"},_n={key:0,class:"pill mono"},Cn={class:"pill mono"},Mn={class:"title-row"},Fn={class:"hero-en"},qn={class:"title-side"},En={class:"title-zh"},Ln={class:"hero-lead"},Tn={class:"hero-right"},Bn={class:"stat-pod"},An={class:"stat-orb orb-blue"},Pn={class:"stat-pod"},Rn={class:"stat-orb orb-purple is-wide"},Nn={class:"sec"},Hn={class:"card"},zn={class:"tbl-wrap"},jn={class:"rtbl"},In={key:0},On={key:1,class:"r"},Dn={class:"mono"},Gn={key:0,class:"mut"},Vn={key:1,class:"r mono"},Wn={class:"pill ro-st"},Un={class:"r mono"},Yn={key:0,class:"card"},Kn={class:"card-head"},Zn={class:"pill is-tonal"},Jn={key:0,class:"ro-sum"},Qn={class:"tbl-wrap"},Xn={class:"rtbl"},ti={class:"mono"},ei={class:"r mono"},si={class:"r mono"},ai=fa({__name:"RacePage",props:{seasonKey:{},slug:{},initialPayload:{},embedded:{type:Boolean}},setup(s){const at=s,wt=Ya(),kt=At(()=>wt.value.seasons.find(k=>k.key===at.seasonKey)),it=At(()=>wt.value.races.find(k=>k.slug===at.slug)),B=Pe(null),n=At(()=>at.initialPayload??B.value),Pt=Pe("");Ka(async()=>{if(!at.initialPayload){B.value=null,Pt.value="";try{B.value=await Za(at.slug)}catch(k){Pt.value=k instanceof Error?k.message:String(k)}}});const J=At(()=>{var k;return((k=n.value)==null?void 0:k.record)??null}),Dt=At(()=>{var k;return((k=n.value)==null?void 0:k.analysis)??null}),Jt=At(()=>{var k;return((k=Dt.value)==null?void 0:k.situation)??null}),lt={FINISHED:"完赛",DNF:"退赛",DSQ:"取消资格",DNS:"未发车",DNF_RETIRED:"退赛"},H=At(()=>{var k;return(((k=J.value)==null?void 0:k.results)??[]).map($=>({...$,posLabel:$.pos??"—",gridLabel:$.grid!=null?`P${$.grid}`:"—",statusLabel:lt[String($.status??"")]??$.status??"—",ptsLabel:$.league_points??$.game_points??"—"}))}),P=At(()=>{var k;return(((k=J.value)==null?void 0:k.results)??[]).some($=>$.team)}),_t=At(()=>{var k;return(((k=J.value)==null?void 0:k.results)??[]).some($=>$.grid!=null)}),ve=At(()=>{var ht,Lt;const k=kt.value;if(k)return[{label:k.leagueName,to:`/${k.league}/`},{label:`${k.seasonName} · ${k.divisionName||"正赛"}`,to:k.seasonPath},{label:((ht=it.value)==null?void 0:ht.track)||at.slug}];const $=wt.value.leagues.find(he=>{var z;return he.id===((z=it.value)==null?void 0:z.league)});return[...$?[{label:$.name,to:$.path}]:[],{label:((Lt=it.value)==null?void 0:Lt.track)||at.slug}]});return(k,$)=>{var Et,ht,Lt,he,z,ot;return W(),Z(Ae,null,[s.embedded?St("",!0):(W(),Z("div",yn,[xa(en,{items:ve.value},null,8,["items"])])),n.value&&Dt.value&&Jt.value?(W(),Ja(fn,{key:1,payload:n.value,"league-label":kt.value?`${kt.value.leagueName} ${kt.value.seasonName}`:((ht=(Et=J.value)==null?void 0:Et.league)==null?void 0:ht.toUpperCase())||"RINACE",embedded:s.embedded},null,8,["payload","league-label","embedded"])):Pt.value?(W(),Z("p",bn,D(Pt.value),1)):J.value&&!Dt.value?(W(),Z("div",$n,[s.embedded?St("",!0):(W(),Z("section",Sn,[v("div",wn,[v("div",kn,[$[0]||($[0]=v("span",{class:"pill is-tonal"},"RACE · 官方赛果版",-1)),J.value.round!=null?(W(),Z("span",_n,"ROUND "+D(J.value.round),1)):St("",!0),v("span",Cn,D(J.value.date),1)]),v("div",Mn,[v("h1",Fn,D((J.value.track_en||J.value.track||"").toUpperCase()),1),v("div",qn,[v("span",En,D(J.value.track),1),$[1]||($[1]=v("span",{class:"title-sub mono"},"RESULT ONLY · NO TELEMETRY",-1))])]),v("p",Ln," 本站仅有"+D(((Lt=J.value.source)==null?void 0:Lt.official)||"官方结算")+"提供的最终成绩，暂无 PnG 遥测归档，因此不展示圈速/轮胎/超车遥测图表。 ",1)]),v("div",Tn,[v("div",Bn,[v("span",An,D(H.value.length),1),$[2]||($[2]=v("div",{class:"stat-meta"},[v("b",null,"参赛车手"),v("span",null,"官方完赛名单")],-1))]),v("div",Pn,[v("span",Rn,D(((he=H.value[0])==null?void 0:he.name)||"—"),1),$[3]||($[3]=v("div",{class:"stat-meta"},[v("b",null,"分站冠军"),v("span",null,"P1 WINNER")],-1))])])])),v("section",Nn,[$[9]||($[9]=v("div",{class:"sec-head"},[v("div",null,[v("span",{class:"sec-eyebrow"},"OFFICIAL RESULT"),v("h2",{class:"sec-title"},"官方正赛成绩")])],-1)),v("div",{class:es((z=n.value)!=null&&z.championship?"grid-results":"")},[v("div",Hn,[v("div",zn,[v("table",jn,[v("thead",null,[v("tr",null,[$[4]||($[4]=v("th",null,"名次",-1)),$[5]||($[5]=v("th",null,"车手",-1)),P.value?(W(),Z("th",In,"车队")):St("",!0),_t.value?(W(),Z("th",On,"发车")):St("",!0),$[6]||($[6]=v("th",null,"状态",-1)),$[7]||($[7]=v("th",{class:"r"},"积分",-1))])]),v("tbody",null,[(W(!0),Z(Ae,null,ts(H.value,C=>(W(),Z("tr",{key:C.name},[v("td",Dn,[v("b",null,D(C.posLabel),1)]),v("td",null,[xa(sn,{name:C.name,color:Qa(tn)(C.team)},null,8,["name","color"])]),P.value?(W(),Z("td",Gn,D(C.team||"—"),1)):St("",!0),_t.value?(W(),Z("td",Vn,D(C.gridLabel),1)):St("",!0),v("td",null,[v("span",Wn,D(C.statusLabel),1)]),v("td",Un,[v("b",null,D(C.ptsLabel),1)])]))),128))])])])]),(ot=n.value)!=null&&ot.championship?(W(),Z("div",Yn,[v("div",Kn,[v("h3",null,D(n.value.championship.isFinal?"赛季收官积分榜":"本场后积分榜"),1),v("span",Zn,"R"+D(n.value.championship.round),1)]),n.value.championship.summary?(W(),Z("p",Jn,D(n.value.championship.summary),1)):St("",!0),v("div",Qn,[v("table",Xn,[$[8]||($[8]=v("thead",null,[v("tr",null,[v("th",null,"#"),v("th",null,"车手"),v("th",{class:"r"},"变化"),v("th",{class:"r"},"本场"),v("th",{class:"r"},"总分")])],-1)),v("tbody",null,[(W(!0),Z(Ae,null,ts(n.value.championship.top.slice(0,12),C=>(W(),Z("tr",{key:C.name},[v("td",ti,D(C.pos),1),v("td",null,[v("b",null,D(C.name),1)]),v("td",{class:es(["r mono",C.delta>0?"pos-up":C.delta<0?"pos-dn":"mut"])},D(C.delta>0?`+${C.delta}`:C.delta<0?String(C.delta):"—"),3),v("td",ei,"+"+D(C.gain),1),v("td",si,[v("b",null,D(C.after),1)])]))),128))])])])])):St("",!0)],2)])])):St("",!0)],64)}}}),pi=Xa(ai,[["__scopeId","data-v-39cefdb8"]]);export{pi as default};
