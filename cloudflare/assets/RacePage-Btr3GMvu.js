import{d as ga,l as ja,f as Ia,g as Da,o as V,c as K,b as u,i as St,F as Te,h as Xe,k as Oa,n as ts,t as O,s as Ga,j as Be,O as Va,u as Wa,K as Ua,z as Ya,a as ma,y as Ka,v as Za,x as At,_ as Ja}from"./index-DimDtbzX.js";import{t as Qa}from"./teams-BoJAcNT1.js";import{B as Xa}from"./Breadcrumbs-D3N2n8jL.js";import{D as tn}from"./DriverName-XJE5hwog.js";import{t as en}from"./trackOutline-DhghOtRo.js";function sn(s,st,wt="",kt={}){if(!s||!st||!st.analysis)return()=>{};const it={"Aston Martin '26":"#229971","Audi '26":"#E11D48","Haas '26":"#94A3B8","Ferrari '26":"#DC2626","Mercedes '26":"#06B6D4","Red Bull Racing '26":"#2563EB","Mclaren '26":"#F97316","McLaren '26":"#F97316","Alpine '26":"#EC4899","Williams '26":"#0284C7",RB:"#6366F1","Cadillac '26":"#CA8A04"},T=H=>it[H]||"#64748B",n=H=>String(H??"").replace(/[&<>"']/g,ot=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[ot]),Pt={Soft:"软胎",Medium:"中性胎",Hard:"硬胎",Inter:"半雨胎",Wet:"全雨胎"},Z={Soft:"S",Medium:"M",Hard:"H",Inter:"I",Wet:"W"},Gt={Clear:"晴","Light Cloud":"少云",Overcast:"阴","Light Rain":"小雨","Heavy Rain":"大雨",Storm:"暴雨"},Jt={"track-limits":"赛道限制","multiple-warnings":"累计警告",collision:"碰撞相关",warning:"警告","illegal-overtake":"非法超车","pit-procedure":"进站程序",other:"其他"},lt={dry:"干地作战",wet:"湿地雨战",mixed:"干湿转换"},N={stop_count:"停站次数与窗口",pit_timing:"进站时机",tyre_life:"轮胎寿命",weather:"天气变化",pure_pace:"纯粹速度"},B=[{key:"pace_score",label:"圈速",w:20,color:"#0EA5E9"},{key:"consistency_score",label:"稳定",w:12,color:"#3B82F6"},{key:"safety_score",label:"安全",w:12,color:"#10B981"},{key:"racecraft_score",label:"缠斗",w:12,color:"#8B5CF6"},{key:"qual_score",label:"排位",w:10,color:"#EC4899"},{key:"pit_score",label:"进站",w:10,color:"#F59E0B"},{key:"tyre_score",label:"胎管",w:12,color:"#14B8A6"},{key:"ers_score",label:"ERS",w:12,color:"#6366F1"}],_t={"Pit Straight":{x:64,y:80.5,label:"Pit Straight"},"S1 区段":{x:16,y:45,label:"S1"},Hairpin:{x:31.5,y:34,label:"T6 Hairpin"},"S2 区段":{x:58,y:34,label:"S2"},"S3 区段":{x:102,y:39,label:"S3"}};let pe=0;function w({id:H,redFromFrac:ot=-1,ticks:k=[],stops:j=null}){const W=H||`sg${++pe}`,Q=150,X=150,q=118,U=139,mt=135,Vt=270,Ft=(dt,pt)=>[Q+dt*Math.cos(pt*Math.PI/180),X+dt*Math.sin(pt*Math.PI/180)],Qt=(dt,pt)=>{const[se,gt]=Ft(q,dt),[ae,he]=Ft(q,pt),ut=pt-dt>180?1:0;return`M ${se.toFixed(2)} ${gt.toFixed(2)} A ${q} ${q} 0 ${ut} 1 ${ae.toFixed(2)} ${he.toFixed(2)}`},Wt=Qt(mt,mt+Vt),Xt=ot>0?Qt(mt+Vt*ot,mt+Vt):"",te=(j||[["0%","#0EA5E9"],["34%","#2563EB"],["66%","#7C5CFF"],["88%","#EC4899"],["100%","#EF445B"]]).map(([dt,pt])=>`<stop offset="${dt}" stop-color="${pt}"/>`).join("");let ee="";return k.length&&k.forEach((dt,pt)=>{const se=mt+pt/Math.max(1,k.length-1)*Vt,[gt,ae]=Ft(127,se),[he,ut]=Ft(131,se),[me,Rt]=Ft(U,se);ee+=`<line x1="${gt.toFixed(1)}" y1="${ae.toFixed(1)}" x2="${he.toFixed(1)}" y2="${ut.toFixed(1)}" stroke="var(--ink-3)" stroke-width="1.6" stroke-linecap="round" opacity=".42"/>`,ee+=`<text x="${me.toFixed(1)}" y="${Rt.toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-family="var(--mono)" font-size="10.5" font-weight="600" fill="var(--ink-3)">${n(dt)}</text>`}),`<svg viewBox="0 0 300 300" aria-hidden="true" data-gauge-id="${W}">
      <defs>
        <linearGradient id="${W}grad" gradientUnits="userSpaceOnUse" x1="56" y1="244" x2="244" y2="244">${te}</linearGradient>
      </defs>
      <path d="${Wt}" fill="none" stroke="var(--track-off)" stroke-width="13" stroke-linecap="round" pathLength="100"/>
      ${Xt?`<path d="${Xt}" fill="none" stroke="color-mix(in srgb, #EF445B 24%, var(--track-off))" stroke-width="13" stroke-linecap="round"/>`:""}
      <path class="g-arc-fill" d="${Wt}" fill="none" stroke="url(#${W}grad)" stroke-width="13" stroke-linecap="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/>
      ${ee}
      <g class="g-ptr-wrap" style="transform:rotate(-135deg)">
        <circle cx="150" cy="48" r="4.8" fill="var(--ui)"/>
      </g>
    </svg>`}const b=new WeakMap;function Lt(H,ot,k,j,W){const Q=Math.max(.02,Math.min(1,ot)),X=H.querySelector(".g-arc-fill"),q=H.querySelector(".g-ptr-wrap");if(X&&(X.style.strokeDashoffset=(100-Q*100).toFixed(2)),q&&(q.style.transform=`rotate(${(-135+Q*270).toFixed(2)}deg)`),k&&typeof j=="number"&&!Number.isNaN(j)){const U=b.get(k);U!=null&&U.raf&&cancelAnimationFrame(U.raf);const mt=(U==null?void 0:U.val)??j;if(window.matchMedia("(prefers-reduced-motion: reduce)").matches||Math.abs(j-mt)<1e-4){k.textContent=W(j),b.set(k,{val:j,raf:0});return}const Ft=performance.now(),Qt=420,Wt=ve=>{const te=Math.min(1,(ve-Ft)/Qt),ee=1-Math.pow(1-te,3),dt=mt+(j-mt)*ee;if(k.textContent=W(dt),te<1){const pt=requestAnimationFrame(Wt);b.set(k,{val:dt,raf:pt})}else k.textContent=W(j),b.set(k,{val:j,raf:0})},Xt=requestAnimationFrame(Wt);b.set(k,{val:mt,raf:Xt})}else k&&W&&(k.textContent=W(j))}function ht(H){H&&(H.classList.remove("g-swap-anim"),H.offsetWidth,H.classList.add("g-swap-anim"))}function Tt(H){if(H==null)return"—";const ot=Math.floor(H/60),k=(H-ot*60).toFixed(3).padStart(6,"0");return`${ot}:${k}`}function ue(H,ot){var Bs,As,Ps,Rs,Ns,Hs,zs,js,Is,Ds,Os,Gs,Vs,Ws,Us,Ys,Ks,Zs,Js,Qs,Xs;const k=H.record,j=H.analysis,W=j.session,Q=j.overall,X=j.situation,q=j.drivers,U=H.championship,mt=new Map(q.map(t=>[t.name,t])),Vt=(W.track_en||"LUSAIL").replace(/losail/i,"LUSAIL").toUpperCase(),Ft=/LUSAIL|LOSAIL|QATAR/i.test(Vt),Qt=(ot||"").match(/viewBox="([^"]+)"/i),Wt=Qt?Qt[1]:"0 0 121 85",Xt=(ot||"").match(/<svg[^>]*>([\s\S]*?)<\/svg>/i),ve=Xt?Xt[1]:"",te=ve.replace(/fill="currentColor"/g,'fill="url(#heroTrackGrad)"'),ee=k.results.slice(0,3).map((t,e)=>`
      <div class="pod-chip">
        <span class="pod-rank ${e===0?"p1":""}">P${t.pos}</span>
        <div class="pod-info">
          <b class="drv-id">${n(t.name)}</b>
          <span>${n(t.team||"")}</span>
        </div>
        <span class="pod-pts">${t.league_points??t.game_points??0} PTS</span>
      </div>`).join(""),dt=Object.entries(Q.penalty_causes||{}).sort((t,e)=>e[1]-t[1]).slice(0,2).map(([t,e])=>`${Jt[t]||t} ${e}`).join(" · "),pt=s.querySelector("#hero");pt&&(pt.innerHTML=`
      ${te?`<div class="hero-bg-track" aria-hidden="true"><svg viewBox="${Wt}" fill="none"><defs><linearGradient id="heroTrackGrad" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stop-color="#0EA5E9"/><stop offset="36%" stop-color="#3B82F6"/><stop offset="70%" stop-color="#8B5CF6"/><stop offset="100%" stop-color="#EC4899"/></linearGradient></defs>${te}</svg></div>`:""}
      <div>
        <div class="eyebrow-row">
          <span class="pill is-tonal">${n(kt.leagueLabel||"RINACE")} · ROUND ${k.round??"—"}</span>
          <span class="pill">${n(W.date)}</span>
          <span class="pill">${W.field_size} 车 · ${W.total_laps} 圈</span>
          <span class="pill">气温 ${W.air_temp}°C / 地温 ${W.track_temp}°C</span>
        </div>
        <div class="hero-h1-row">
          <h1 class="hero-h1">${n(Vt)}</h1>
          <span class="hero-cn">${n(W.track)} · 正赛深度分析</span>
        </div>
        <p class="hero-lead">${n(X.thesis.headline)} — ${n(X.thesis.focus)}</p>
        <div class="podium-strip">${ee}</div>
      </div>
      <div class="hero-right">
        <div class="stat-orb-card">
          <div class="stat-orb orb-blue">${Q.total_overtakes}</div>
          <div class="stat-orb-meta"><b>有效赛道超车</b><span>原始 ${Q.raw_overtakes} · 进站让位 ${Q.pit_induced_overtakes}</span></div>
        </div>
        <div class="stat-orb-card">
          <div class="stat-orb orb-rose">${Q.total_collisions}</div>
          <div class="stat-orb-meta"><b>全场碰撞事件</b><span>赛道接触频繁</span></div>
        </div>
        <div class="stat-orb-card">
          <div class="stat-orb orb-amber">${Q.total_penalties}</div>
          <div class="stat-orb-meta"><b>罚则事件</b><span>${n(dt)}</span></div>
        </div>
        <div class="stat-orb-card">
          <div class="stat-orb is-wide orb-purple">${n(((Bs=Q.fastest_lap)==null?void 0:Bs.time)||"—")}</div>
          <div class="stat-orb-meta"><b>全场最快圈</b><span class="drv-id" style="font-size:12px;">${n(((As=Q.fastest_lap)==null?void 0:As.name)||"")}</span></div>
        </div>
      </div>`);const se=k.results.map(t=>{var h;const e=mt.get(t.name),a=t.grid!=null&&!t.dnf?t.grid-t.pos:null,p=a==null?'<span class="mut">—</span>':a>0?`<span class="up">+${a}</span>`:a<0?`<span class="dn">${a}</span>`:'<span class="mut">0</span>',i=((e==null?void 0:e.stints_visual)||[]).map(c=>`<span class="tyre tyre-${Z[c]||"H"}">${Z[c]||c[0]}</span>`).join(" "),o=((h=Q.fastest_lap)==null?void 0:h.name)===t.name;return`<tr>
        <td><span class="pos-chip">P${t.pos}</span></td>
        <td><span style="display:inline-flex;align-items:center;gap:7px;"><i class="tdot" style="background:${T(t.team)}"></i><span class="drv-id">${n(t.name)}</span></span></td>
        <td class="mut">${n(t.team||"—")}</td>
        <td class="r mono">P${t.grid??"—"}</td>
        <td class="r mono">${p}</td>
        <td>${i||'<span class="mut">—</span>'}</td>
        <td class="r mono ${o?"fl-txt":""}">${n(t.best||"—")}</td>
        <td class="r mono"><b>${t.league_points??t.game_points??0}</b></td>
      </tr>`}).join("");if(s.querySelector("#resultsCard").innerHTML=`
      <h3 class="card-h">正赛成绩总表（16 位车手）<span class="pill">按官方赛后积分</span></h3>
      <div class="tbl-wrap"><table class="rtbl">
        <thead><tr><th>名次</th><th>车手</th><th>车队</th><th class="r">发车</th><th class="r">进位</th><th>轮胎策略</th><th class="r">最快圈</th><th class="r">积分</th></tr></thead>
        <tbody>${se}</tbody>
      </table></div>`,U){const t=typeof U.leader=="object"?(Ps=U.leader)==null?void 0:Ps.name:U.leader,e=U.top||[],a=U.isFinal?0:Math.max(0,(U.roundCount||0)-(U.round||0)),p=Math.max(...((Rs=H.pointsRule)==null?void 0:Rs.table)||[25]),i=a*p,o=c=>{var r,C,x;const g=e[c];return g?c===0&&(a===0||g.after-(((r=e[1])==null?void 0:r.after)??0)>i)?{cls:"gold",label:a===0?"总冠军":"锁定总冠军"}:c===1&&(a===0||e[0].after-g.after>i&&g.after-(((C=e[2])==null?void 0:C.after)??0)>i)?{cls:"silver",label:a===0?"总亚军":"锁定总亚军"}:c===2&&(a===0||e[1].after-g.after>i&&g.after-(((x=e[3])==null?void 0:x.after)??0)>i)?{cls:"bronze",label:a===0?"总季军":"锁定总季军"}:null:null},h=e.slice(0,10).map((c,g)=>{const r=c.delta||0,C=r>0?`<span class="up">▲${r}</span>`:r<0?`<span class="dn">▼${Math.abs(r)}</span>`:'<span class="mut">—</span>',x=o(g),M=x?`<span class="pos-medal clinch-${x.cls}" title="${x.label}">P${c.pos}</span>`:`<span class="pos-chip">P${c.pos}</span>`;return`<tr class="${x?`is-clinch-${x.cls}`:""}"${x?` title="${x.label}"`:""}>
          <td>${M}</td>
          <td><span class="drv-id">${n(c.name)}</span></td>
          <td class="r mono">${C}</td>
          <td class="r mono">${c.gain?`<span class="up">+${c.gain}</span>`:'<span class="mut">0</span>'}</td>
          <td class="r mono"><b>${c.after}</b></td>
        </tr>`}).join("");s.querySelector("#champCard").innerHTML=`
        <h3 class="card-h">赛季积分榜变化 <span class="pill is-tonal">R${U.round} / ${U.roundCount}${a>0?` · 余 ${a} 站`:" · 已收官"}</span></h3>
        <div class="grid-2" style="gap:10px;margin-bottom:14px;">
          <div class="sub-card">
            <span class="mut" style="font-size:11.5px;">榜首领跑</span>
            <div style="margin-top:4px;"><span class="drv-id" style="font-size:17px;">${n(t)}</span></div>
            <div class="mono mut" style="font-size:12px;margin-top:4px;">领先第 2 名 ${U.gap} 分（剩余上限 ${i} 分）</div>
          </div>
          <div class="sub-card">
            <span class="mut" style="font-size:11.5px;">本场格局</span>
            <div style="font-size:13px;line-height:1.5;margin-top:4px;">${n(U.summary||"")}</div>
          </div>
        </div>
        <div class="tbl-wrap"><table class="rtbl">
          <thead><tr><th>位次</th><th>车手</th><th class="r">变动</th><th class="r">本场</th><th class="r">总分</th></tr></thead>
          <tbody>${h}</tbody>
        </table></div>`}else{const t=s.querySelector("#champCard");t&&(t.style.display="none");const e=s.querySelector(".grid-results");e&&(e.style.gridTemplateColumns="1fr")}const gt=[...q].filter(t=>(t.top_speed||0)>0).sort((t,e)=>e.top_speed-t.top_speed),ae=((Ns=gt[0])==null?void 0:Ns.top_speed)||355,he=Math.min(...gt.map(t=>t.top_speed));let ut=0;s.querySelector("#speedCockpit").innerHTML=`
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
          ${w({id:"spdG",redFromFrac:.81,ticks:["280","300","320","340","360"]})}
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
          ${gt.map((t,e)=>{const a=Math.max(12,(t.top_speed-(he-6))/(ae-(he-6))*100);return`<button type="button" class="rank-row" data-sidx="${e}">
              <span class="rank-num">${e+1}</span>
              <span class="rank-name"><i class="tdot" style="background:${T(t.team)}"></i><span class="drv-id">${n(t.name)}</span></span>
              <span class="bar-track"><span class="bar-fill" style="width:${a.toFixed(1)}%"></span></span>
              <span class="rank-val">${t.top_speed.toFixed(1)} <span class="mut" style="font-weight:500;font-size:10.5px;">km/h</span></span>
            </button>`}).join("")}
        </div>
      </div>`;function me(t=!0){const e=gt[ut],a=Math.max(.05,Math.min(1,(e.top_speed-280)/80)),p=(e.top_speed-ae).toFixed(1);s.querySelector("#spdDot").style.background=T(e.team),s.querySelector("#spdName").textContent=e.name,s.querySelector("#spdSub").textContent=`SPEED TRAP #${ut+1} / ${gt.length} · ${e.team||""}`,s.querySelector("#spdTag").textContent=ut===0?"SPEED KING":`${p} KM/H`,s.querySelector("#spdCtx").textContent=`完赛 P${e.finish} · 排位 P${e.qual_pos??"—"}`,s.querySelector("#spdDiff").textContent=ut===0?"0.0":p,s.querySelector("#spdOv").textContent=`${e.ov_made??0} 次`,t&&ht(s.querySelector("#spdWho")),Lt(s.querySelector("#spdGaugeBox"),a,s.querySelector("#spdVal"),e.top_speed,i=>i.toFixed(1)),document.querySelectorAll("#spdList [data-sidx]").forEach(i=>i.classList.toggle("is-active",Number(i.dataset.sidx)===ut))}s.querySelector("#spdPrev").onclick=()=>{ut=(ut-1+gt.length)%gt.length,me(!0)},s.querySelector("#spdNext").onclick=()=>{ut=(ut+1)%gt.length,me(!0)},document.querySelectorAll("#spdList [data-sidx]").forEach(t=>{t.onclick=()=>{ut=Number(t.dataset.sidx),me(!0)}}),me(!1);const Rt=((Hs=X.ers)==null?void 0:Hs.rows)||[];let Ut=0;if(Rt.length){let t=function(e=!0){const a=Rt[Ut],p=a.eff!=null?a.eff*100:0,i=Math.max(.05,Math.min(1,(p-60)/45));s.querySelector("#ersDot").style.background=T(a.team),s.querySelector("#ersName").textContent=a.name,s.querySelector("#ersSub").textContent=`ERS #${Ut+1} / ${Rt.length} · 效率第 ${a.eff_rank??"—"} 名`,s.querySelector("#ersTag").textContent=a.eff_verdict||"ERS",s.querySelector("#ersCtx").textContent=`净耗 ${a.net>0?"+":""}${a.net.toFixed(1)} MJ · 枯竭 ${a.depleted_laps} 圈`,s.querySelector("#ersDep").textContent=`${a.deploy.toFixed(1)} MJ`,s.querySelector("#ersHar").textContent=`${a.harvest.toFixed(1)} MJ`,s.querySelector("#ersMin").textContent=`${a.min_store_mj.toFixed(2)} MJ`,e&&ht(s.querySelector("#ersWho")),Lt(s.querySelector("#ersGaugeBox"),i,s.querySelector("#ersVal"),p,o=>`${o.toFixed(1)}%`),document.querySelectorAll("#ersTbody [data-eidx]").forEach(o=>o.classList.toggle("is-active",Number(o.dataset.eidx)===Ut))};s.querySelector("#ersCockpit").innerHTML=`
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
            ${w({id:"ersG",ticks:["60%","72%","84%","96%","105%"],stops:[["0%","#F59E0B"],["40%","#0EA5E9"],["75%","#3B82F6"],["100%","#10B981"]]})}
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
          <h3 class="card-h">全场 ERS 能量遥测明细 <span class="pill">${n(X.ers.coverage_note||"全量覆盖")}</span></h3>
          <div class="tbl-wrap"><table class="rtbl">
            <thead><tr><th>车手</th><th class="r">部署 MJ</th><th class="r">回收 MJ</th><th class="r">净值</th><th class="r">峰值/圈</th><th class="r">均余电</th><th class="r">效率</th><th>评级</th></tr></thead>
            <tbody id="ersTbody">
              ${Rt.map((e,a)=>`
                <tr class="is-click" data-eidx="${a}">
                  <td><span style="display:inline-flex;align-items:center;gap:6px;"><i class="tdot" style="background:${T(e.team)}"></i><span class="drv-id">${n(e.name)}</span>${e.stale?" ⛔":""}</span></td>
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
        </div>`,s.querySelector("#ersPrev").onclick=()=>{Ut=(Ut-1+Rt.length)%Rt.length,t(!0)},s.querySelector("#ersNext").onclick=()=>{Ut=(Ut+1)%Rt.length,t(!0)},document.querySelectorAll("#ersTbody [data-eidx]").forEach(e=>{e.onclick=()=>{Ut=Number(e.dataset.eidx),t(!0)}}),t(!1)}const Nt=[...q].filter(t=>t.qual_pos!=null).sort((t,e)=>t.qual_pos-e.qual_pos),Ae=Math.min(...Nt.map(t=>t.qual_best_ms||9e9)),Pe=Math.max(1.6,...Nt.map(t=>t.qual_best_ms?(t.qual_best_ms-Ae)/1e3:0)),Re=[0,1,2].map(t=>Math.min(...Nt.map(e=>{var a;return((a=e.qual_sector_bests_ms)==null?void 0:a[`sector-${t+1}`])||9e9})));let ne=0;if(Nt.length){let t=function(e=!0){var o;const a=Nt[ne],p=a.qual_best_ms?(a.qual_best_ms-Ae)/1e3:Pe,i=Math.max(.06,Math.min(1,1-p/(Pe*1.05)));s.querySelector("#qDot").style.background=T(a.team),s.querySelector("#qName").textContent=a.name,s.querySelector("#qSub").textContent=`QUAL P${a.qual_pos} · 正赛完赛 P${a.finish}`,s.querySelector("#qTag").textContent=p===0?"POLE POSITION":`+${p.toFixed(3)}s`,s.querySelector("#qCtx").textContent=`排位分 ${((o=a.qual_score)==null?void 0:o.toFixed(1))??"—"} · 有效圈 ${a.qual_valid_laps??"—"}`,s.querySelector("#qSectors").innerHTML=[1,2,3].map(h=>{var C,x;const c=(C=a.qual_sector_bests_ms)==null?void 0:C[`sector-${h}`],g=((x=a.qual_sector_bests)==null?void 0:x[`sector-${h}`])||"—",r=c&&c===Re[h-1];return`<div class="g-m"><b class="${r?"fl-txt":""}">${n(g)}</b><span>S${h}${r?" · 紫标":""}</span></div>`}).join(""),e&&ht(s.querySelector("#qWho")),Lt(s.querySelector("#qGaugeBox"),i,s.querySelector("#qVal"),a.qual_best_ms?a.qual_best_ms/1e3:null,h=>h?Tt(h):"—"),document.querySelectorAll("#qTbody [data-qidx]").forEach(h=>h.classList.toggle("is-active",Number(h.dataset.qidx)===ne))};s.querySelector("#qualCockpit").innerHTML=`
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
            ${w({id:"qualG",ticks:[`+${Pe.toFixed(1)}s`,`+${(Pe*.5).toFixed(1)}s`,"POLE"]})}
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
              ${Nt.map((e,a)=>{var g,r,C,x,M,A;const p=e.qual_best_ms?(e.qual_best_ms-Ae)/1e3:null,i=e.qual_best_ms===Ae,o=((g=e.qual_sector_bests_ms)==null?void 0:g["sector-1"])===Re[0],h=((r=e.qual_sector_bests_ms)==null?void 0:r["sector-2"])===Re[1],c=((C=e.qual_sector_bests_ms)==null?void 0:C["sector-3"])===Re[2];return`<tr class="is-click" data-qidx="${a}">
                  <td><b class="mono">P${e.qual_pos}</b></td>
                  <td><span style="display:inline-flex;align-items:center;gap:6px;"><i class="tdot" style="background:${T(e.team)}"></i><span class="drv-id">${n(e.name)}</span></span></td>
                  <td class="r mono ${i?"fl-txt":""}">${n(e.qual_best_str||"—")}</td>
                  <td class="r mono mut">${p==null?"—":p===0?"POLE":`+${p.toFixed(3)}s`}</td>
                  <td class="r mono ${o?"fl-txt":""}">${n(((x=e.qual_sector_bests)==null?void 0:x["sector-1"])||"—")}</td>
                  <td class="r mono ${h?"fl-txt":""}">${n(((M=e.qual_sector_bests)==null?void 0:M["sector-2"])||"—")}</td>
                  <td class="r mono ${c?"fl-txt":""}">${n(((A=e.qual_sector_bests)==null?void 0:A["sector-3"])||"—")}</td>
                </tr>`}).join("")}
            </tbody>
          </table></div>
        </div>`,s.querySelector("#qPrev").onclick=()=>{ne=(ne-1+Nt.length)%Nt.length,t(!0)},s.querySelector("#qNext").onclick=()=>{ne=(ne+1)%Nt.length,t(!0)},document.querySelectorAll("#qTbody [data-qidx]").forEach(e=>{e.onclick=()=>{ne=Number(e.dataset.qidx),t(!0)}}),t(!1)}const ie=[...q].filter(t=>(t.ov_made||0)>0).sort((t,e)=>e.ov_made-t.ov_made),Ne=((zs=ie[0])==null?void 0:zs.ov_made)||1;let Ht=0;s.querySelector("#overtakeCockpit").innerHTML=`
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
          ${w({id:"ovG",ticks:["0",String(Math.round(Ne*.5)),String(Ne)]})}
          <div class="g-center">
            <span class="g-tag" id="ovTag"></span>
            <strong class="g-val" id="ovVal"></strong>
            <span class="g-unit">次有效超车</span>
            <span class="g-sub" id="ovCtx"></span>
          </div>
        </div>
        <div class="g-metrics">
          <div class="g-m"><b>${Q.total_overtakes}</b><span>全场有效</span></div>
          <div class="g-m"><b>${Q.raw_overtakes}</b><span>原始事件</span></div>
          <div class="g-m"><b>${Q.pit_induced_overtakes}</b><span>进站让位</span></div>
        </div>
      </div>
      <div>
        <h3 class="card-h">全场超车归属排行 <span class="pill">点击任意车手平滑切换仪表</span></h3>
        <div class="rank-grid-2" id="ovList">
          ${ie.map((t,e)=>`
            <button type="button" class="rank-row" data-oidx="${e}">
              <span class="rank-num">${e+1}</span>
              <span class="rank-name"><i class="tdot" style="background:${T(t.team)}"></i><span class="drv-id">${n(t.name)}</span></span>
              <span class="bar-track"><span class="bar-fill" style="width:${(t.ov_made/Ne*100).toFixed(1)}%"></span></span>
              <span class="rank-val">${t.ov_made} <span class="mut" style="font-size:10.5px;">/ 被超 ${t.ov_lost??0}</span></span>
            </button>`).join("")}
        </div>
      </div>`;function He(t=!0){const e=ie[Ht],a=Q.total_overtakes?Math.round(e.ov_made/Q.total_overtakes*100):0,p=(e.ov_made||0)-(e.ov_lost||0),i=Math.max(.06,e.ov_made/Ne);s.querySelector("#ovDot").style.background=T(e.team),s.querySelector("#ovName").textContent=e.name,s.querySelector("#ovSub").textContent=`OVERTAKE #${Ht+1} / ${ie.length} · 占全场 ${a}%`,s.querySelector("#ovTag").textContent=Ht===0?"超车王":`净 ${p>=0?"+":""}${p}`,s.querySelector("#ovCtx").textContent=`被超 ${e.ov_lost??0} 次 · 缠斗分 ${e.racecraft_score??"—"}`,t&&ht(s.querySelector("#ovWho")),Lt(s.querySelector("#ovGaugeBox"),i,s.querySelector("#ovVal"),e.ov_made,o=>String(Math.round(o))),document.querySelectorAll("#ovList [data-oidx]").forEach(o=>o.classList.toggle("is-active",Number(o.dataset.oidx)===Ht))}s.querySelector("#ovPrev").onclick=()=>{Ht=(Ht-1+ie.length)%ie.length,He(!0)},s.querySelector("#ovNext").onclick=()=>{Ht=(Ht+1)%ie.length,He(!0)},document.querySelectorAll("#ovList [data-oidx]").forEach(t=>{t.onclick=()=>{Ht=Number(t.dataset.oidx),He(!0)}}),He(!1);const we=((js=X.timeline)==null?void 0:js.per_lap)||[];if(we.length){const h=Math.max(10,...we.map(r=>Math.max(r.overtake||0,r.collision||0))),c=516/we.length;let g="";we.forEach((r,C)=>{const x=32+C*c,M=(r.overtake||0)/h*179,A=(r.collision||0)/h*179;g+=`<rect x="${(x+2).toFixed(1)}" y="${(197-M).toFixed(1)}" width="${Math.max(4,c*.44).toFixed(1)}" height="${M.toFixed(1)}" rx="3" fill="#3B82F6"/>`,g+=`<rect x="${(x+c*.5).toFixed(1)}" y="${(197-A).toFixed(1)}" width="${Math.max(4,c*.38).toFixed(1)}" height="${A.toFixed(1)}" rx="3" fill="#F43F5E"/>`,(C%2===0||C===we.length-1)&&(g+=`<text x="${(x+c/2).toFixed(1)}" y="215" text-anchor="middle" font-family="var(--mono)" font-size="10.5" fill="var(--ink-3)">L${r.lap}</text>`)}),s.querySelector("#rhythmCard").innerHTML=`
        <h3 class="card-h">逐圈超车与碰撞节奏 <span class="pill">蓝 = 超车 · 粉 = 碰撞</span></h3>
        <div class="chart-box"><svg viewBox="0 0 560 225">${g}</svg></div>
        <div class="grid-2" style="gap:8px;margin-top:12px;">
          ${(((Is=X.combat)==null?void 0:Is.rivalry)||[]).slice(0,6).map(r=>`
            <div class="sub-card" style="padding:9px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <span class="drv-id" style="font-size:12.5px;">${n(r.a)} <span class="mut">↔</span> ${n(r.b)}</span>
              <span class="pill is-tonal" style="height:22px;font-size:11px;">${r.n} 次</span>
            </div>`).join("")}
        </div>`}const ze=j.overtake_zones||[],$s=Math.max(1,...ze.map(t=>t.count||0));let je=0;const ge=["#2563EB","#0EA5E9","#8B5CF6","#EC4899","#F59E0B"];function Ss(){const t=Ft?ze.map((i,o)=>{const h=_t[i.zone]||{x:60,y:42,label:i.zone},c=ge[o%ge.length],g=4.2+Math.sqrt((i.count||1)/$s)*5.2,r=o===je;return`<g class="zone-pin ${r?"is-active":""}" data-zidx="${o}">
          <circle cx="${h.x}" cy="${h.y}" r="${(g+(r?4.5:2.5)).toFixed(1)}" fill="${c}" opacity="${r?.3:.16}"/>
          <circle cx="${h.x}" cy="${h.y}" r="${g.toFixed(1)}" fill="${c}" stroke="var(--surface)" stroke-width="1.4"/>
          <text x="${h.x}" y="${h.y}" text-anchor="middle" dominant-baseline="central" font-family="var(--mono)" font-size="4.6" font-weight="700" fill="#FFFFFF">${i.count}</text>
        </g>`}).join(""):"",e=ze.map((i,o)=>`
        <button type="button" class="zone-list-btn ${o===je?"is-active":""}" data-zidx="${o}">
          <span style="display:inline-flex;align-items:center;gap:6px;font-size:12.5px;font-weight:600;">
            <i class="tdot" style="background:${ge[o%ge.length]}"></i>${n(i.zone)}
          </span>
          <span class="bar-track"><span class="bar-fill" style="width:${(i.count/$s*100).toFixed(1)}%;background:${ge[o%ge.length]}"></span></span>
          <span class="mono r" style="font-size:12px;font-weight:700;">${i.count}次</span>
        </button>`).join(""),a=ze[je],p=ve?`<svg viewBox="${Ft?"-6 -4 133 96":Wt}" preserveAspectRatio="xMidYMid meet" fill="none">
             <g style="color:var(--ink-3);opacity:.45;">${ve}</g>
             ${t}
           </svg>`:'<div class="mut mono" style="padding:28px 0;text-align:center;font-size:12px;">暂无赛道矢量图</div>';s.querySelector("#combatCard").innerHTML=`
        <h3 class="card-h">2D 赛道超车热点分布图 <span class="pill is-tonal">${n(a?`${a.zone} · ${a.count} 次`:W.track||"赛道")}</span></h3>
        <div class="zone-map-grid">
          <div class="zone-map-box">
            ${p}
            <div class="mut mono" style="font-size:11px;text-align:center;margin-top:8px;">${Ft?"点按圆标或右侧区段高亮对应弯道（顺时针行驶）":`${n(W.track||"")} · 右侧列出本场各区段超车分布`}</div>
          </div>
          <div style="display:grid;gap:5px;">${e||'<p class="mut" style="font-size:12.5px;">本场暂无分区段超车统计。</p>'}</div>
        </div>`,document.querySelectorAll("#combatCard [data-zidx]").forEach(i=>{i.onclick=()=>{je=Number(i.dataset.zidx),Ss()}})}Ss();const zt=new Set(q.slice(0,6).map(t=>t.index)),Yt=W.total_laps||20;function ws(){s.querySelector("#chartDriverChips").innerHTML=q.map(v=>`
        <button type="button" class="chip-btn ${zt.has(v.index)?"is-active":""}" data-cidx="${v.index}">
          <i class="tdot" style="background:${T(v.team)}"></i>P${v.finish} <span class="drv-id">${n(v.name)}</span>
        </button>`).join(""),document.querySelectorAll("#chartDriverChips [data-cidx]").forEach(v=>{v.onclick=()=>{const y=Number(v.dataset.cidx);zt.has(y)&&zt.size>1?zt.delete(y):zt.add(y),ws()}});const t=560,e=264,a=34,p=16,i=16,o=28,h=j.position_history||{},c=v=>a+v/Math.max(1,Yt)*(t-a-p),g=v=>i+(v-1)/Math.max(1,q.length-1)*(e-i-o);let r="";for(const v of[1,4,8,12,16]){const y=g(v);r+=`<line x1="${a}" y1="${y.toFixed(1)}" x2="${t-p}" y2="${y.toFixed(1)}" stroke="var(--track-off)" stroke-width="1"/>`,r+=`<text x="${a-6}" y="${y.toFixed(1)}" text-anchor="end" dominant-baseline="central" font-family="var(--mono)" font-size="10.5" fill="var(--ink-3)">P${v}</text>`}for(const v of[0,5,10,15,Yt])r+=`<text x="${c(v).toFixed(1)}" y="${e-8}" text-anchor="middle" font-family="var(--mono)" font-size="10.5" fill="var(--ink-3)">${v===0?"Grid":"L"+v}</text>`;let C="";q.forEach(v=>{const y=h[v.name]||h[String(v.index)]||[];if(!y.length)return;const $=zt.has(v.index),I=y.map(at=>{const It=at["lap-number"]??at.lap??0,xe=at.position??at.pos??16;return`${c(It).toFixed(1)},${g(xe).toFixed(1)}`}).join(" ");C+=`<polyline fill="none" points="${I}" stroke="${$?T(v.team):"var(--track-off)"}" stroke-width="${$?2.6:1}" opacity="${$?.95:.4}" stroke-linejoin="round" stroke-linecap="round"/>`}),s.querySelector("#posChartCard").innerHTML=`
        <h4 class="card-h" style="margin-bottom:8px;">逐圈位置走势（Grid → L${Yt}）<span class="mut" style="font-size:11.5px;">已选 ${zt.size} 人</span></h4>
        <div class="chart-box"><svg viewBox="0 0 ${t} ${e}">${r}${C}</svg></div>`;const x=j.curves||{},M=[];q.forEach(v=>{if(!zt.has(v.index))return;(x[String(v.index)]||[]).forEach($=>{const I=$!=null&&$.ms?$.ms/1e3:null;I&&I>75&&I<105&&M.push(I)})});const A=Math.max(82,Math.floor((M.length?Math.min(...M):84)-.5)),l=Math.min(96,Math.ceil((M.length?Math.max(...M):92)+.5)),R=v=>a+(v-1)/Math.max(1,Yt-1)*(t-a-p),tt=v=>i+(v-A)/Math.max(1,l-A)*(e-i-o);let D="";for(let v=0;v<=4;v++){const y=A+v/4*(l-A),$=tt(y);D+=`<line x1="${a}" y1="${$.toFixed(1)}" x2="${t-p}" y2="${$.toFixed(1)}" stroke="var(--track-off)" stroke-width="1"/>`,D+=`<text x="${a-4}" y="${$.toFixed(1)}" text-anchor="end" dominant-baseline="central" font-family="var(--mono)" font-size="10.5" fill="var(--ink-3)">${y.toFixed(1)}</text>`}for(const v of[1,5,10,15,Yt])D+=`<text x="${R(v).toFixed(1)}" y="${e-8}" text-anchor="middle" font-family="var(--mono)" font-size="10.5" fill="var(--ink-3)">L${v}</text>`;const et=tt(Math.min(l,Math.max(A,X.thesis.field_median_pace||86)));D+=`<line x1="${a}" y1="${et.toFixed(1)}" x2="${t-p}" y2="${et.toFixed(1)}" stroke="var(--ui)" stroke-width="1.2" stroke-dasharray="4 4" opacity=".55"/>`;let F="";q.forEach(v=>{if(!zt.has(v.index))return;const y=x[String(v.index)]||[],$=[];y.forEach(I=>{const at=I!=null&&I.ms?I.ms/1e3:null;at&&at>=A-1&&at<=l+4&&$.push(`${R(I.lap).toFixed(1)},${tt(Math.min(l,Math.max(A,at))).toFixed(1)}`)}),$.length>1&&(F+=`<polyline fill="none" points="${$.join(" ")}" stroke="${T(v.team)}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>`)}),s.querySelector("#paceChartCard").innerHTML=`
        <h4 class="card-h" style="margin-bottom:8px;">逐圈单圈耗时（秒 · 虚线 = 全场中位 ${X.thesis.field_median_pace}s）</h4>
        <div class="chart-box"><svg viewBox="0 0 ${t} ${e}">${D}${F}</svg></div>`}ws();const es=[{key:"pace_avg",label:"正赛均速",get:t=>t.pace_avg,fmt:t=>Tt(t),lowerBetter:!0,unit:"AVG PACE"},{key:"s1",label:"S1 平均段",get:t=>{var e,a;return(a=(e=t.race_sectors)==null?void 0:e.avg)!=null&&a[0]?t.race_sectors.avg[0]/1e3:null},fmt:t=>t.toFixed(3)+"s",lowerBetter:!0,unit:"SECTOR 1 AVG"},{key:"s2",label:"S2 平均段",get:t=>{var e,a;return(a=(e=t.race_sectors)==null?void 0:e.avg)!=null&&a[1]?t.race_sectors.avg[1]/1e3:null},fmt:t=>t.toFixed(3)+"s",lowerBetter:!0,unit:"SECTOR 2 AVG"},{key:"s3",label:"S3 平均段",get:t=>{var e,a;return(a=(e=t.race_sectors)==null?void 0:e.avg)!=null&&a[2]?t.race_sectors.avg[2]/1e3:null},fmt:t=>t.toFixed(3)+"s",lowerBetter:!0,unit:"SECTOR 3 AVG"},{key:"drift",label:"末段漂移 Drift",get:t=>t.drift,fmt:t=>`${t>0?"+":""}${t.toFixed(2)}s`,lowerBetter:!0,unit:"LATE DRIFT"}];let Ie=0,xt=0;s.querySelector("#paceCockpit").innerHTML=`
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
          ${w({id:"paceG",ticks:["慢","中位","最快"]})}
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
      </div>`;let rt=[];function ks(){var p,i;const t=es[Ie];rt=q.map(o=>({d:o,v:t.get(o)})).filter(o=>o.v!=null).sort((o,h)=>t.lowerBetter?o.v-h.v:h.v-o.v),xt=Math.min(xt,Math.max(0,rt.length-1));const e=((p=rt[0])==null?void 0:p.v)??0,a=((i=rt[rt.length-1])==null?void 0:i.v)??1;s.querySelector("#pTabs").innerHTML=es.map((o,h)=>`<button type="button" class="chip-btn ${h===Ie?"is-active":""}" data-ptab="${h}">${n(o.label)}</button>`).join(""),s.querySelector("#pList").innerHTML=rt.map((o,h)=>{const c=a===e?100:Math.max(14,(1-(o.v-e)/(a-e))*100);return`<button type="button" class="rank-row ${h===xt?"is-active":""}" data-pdrv="${h}">
          <span class="rank-num">${h+1}</span>
          <span class="rank-name"><i class="tdot" style="background:${T(o.d.team)}"></i><span class="drv-id">${n(o.d.name)}</span></span>
          <span class="bar-track"><span class="bar-fill" style="width:${c.toFixed(1)}%"></span></span>
          <span class="rank-val">${n(t.fmt(o.v))}</span>
        </button>`}).join(""),document.querySelectorAll("#pTabs [data-ptab]").forEach(o=>{o.onclick=()=>{Ie=Number(o.dataset.ptab),xt=0,ks(),ke(!0)}}),document.querySelectorAll("#pList [data-pdrv]").forEach(o=>{o.onclick=()=>{xt=Number(o.dataset.pdrv),ke(!0)}})}function ke(t=!0){var h,c;if(!rt.length)return;const e=es[Ie],a=rt[0].v,p=rt[rt.length-1].v,i=rt[xt],o=p===a?1:Math.max(.08,1-(i.v-a)/(p-a));s.querySelector("#pDot").style.background=T(i.d.team),s.querySelector("#pName").textContent=i.d.name,s.querySelector("#pSub").textContent=`${e.label} #${xt+1} / ${rt.length}`,s.querySelector("#pTag").textContent=xt===0?"FASTEST":`+${(i.v-a).toFixed(3)}s`,s.querySelector("#pUnit").textContent=e.unit,s.querySelector("#pCtx").textContent=`节奏波动 SD ${i.d.pace_sd!=null?i.d.pace_sd.toFixed(2)+"s":"—"}`,s.querySelector("#pM1").textContent=((h=i.d.pace_score)==null?void 0:h.toFixed(1))??"—",s.querySelector("#pM2").textContent=((c=i.d.consistency_score)==null?void 0:c.toFixed(1))??"—",s.querySelector("#pM3").textContent=`${i.d.pace_laps??"—"} 圈`,t&&ht(s.querySelector("#pWho")),Lt(s.querySelector("#pGaugeBox"),o,s.querySelector("#pVal"),i.v,g=>e.fmt(g)),document.querySelectorAll("#pList [data-pdrv]").forEach(g=>g.classList.toggle("is-active",Number(g.dataset.pdrv)===xt))}s.querySelector("#pPrev").onclick=()=>{xt=(xt-1+rt.length)%rt.length,ke(!0)},s.querySelector("#pNext").onclick=()=>{xt=(xt+1)%rt.length,ke(!0)},ks(),ke(!1);const xa=(j.stints_timeline||[]).map(t=>{var a;const e=(t.segments||[]).map(p=>{const i=Math.max(1,p.end-p.start+1),o=i/Yt*100,h=Z[p.compound]||"H",c=i<=4?h:`${h} ${i}L`;return`<div class="stint-seg ${h}" style="width:${o.toFixed(1)}%" title="${Pt[p.compound]||p.compound} · ${i} 圈 (L${p.start}–L${p.end})">${c}</div>`}).join("");return`<div class="stint-row">
        <span style="font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;"><span class="mono mut">P${t.finish}</span> <span class="drv-id">${n(t.name)}</span></span>
        <div class="stint-bar-wrap">${e}</div>
        <span class="mono mut r" style="font-size:11.5px;">${(a=t.pit_laps)!=null&&a.length?"Pit L"+t.pit_laps.join(","):"0 停"}</span>
      </div>`}).join("");s.querySelector("#stintMapCard").innerHTML=`
      <h3 class="card-h">轮胎策略时间轴（16 位车手逐圈胎段）<span class="pill">红 S 软 · 黄 M 中 · 灰 H 硬</span></h3>
      <div class="grid-2" style="gap:4px 28px;">${xa}</div>`;const fa=(((Ds=X.strategy)==null?void 0:Ds.lap_windows)||[]).map(t=>`
      <div class="sub-card" style="padding:10px 14px;display:inline-flex;align-items:center;gap:10px;">
        <span class="pill is-tonal" style="height:24px;">L${t.lap} 首停</span>
        <b class="mono ${t.avg_net>0?"up":t.avg_net<0?"dn":""}">${t.avg_net>0?"+":""}${t.avg_net} 位</b>
        <span class="mut" style="font-size:12px;">${t.n}人 · 均P${t.avg_finish}</span>
      </div>`).join(""),ya=Object.entries(j.strategy_groups||{}).map(([t,e])=>{const a=t.replace(/Soft/g,"软胎").replace(/Medium/g,"中性胎").replace(/Hard/g,"硬胎"),p=Array.isArray(e)?e:e.members||[],i=p.map(o=>{const h=typeof o=="string"?o:o.name,c=mt.get(h);return`<span class="pill" style="height:24px;font-size:11.5px;">P${(c==null?void 0:c.finish)??"—"} <span class="drv-id">${n(h)}</span></span>`}).join(" ");return`<div class="sub-card">
        <div style="font-size:13.5px;font-weight:700;margin-bottom:8px;">${n(a)} <span class="mut mono" style="font-size:11.5px;">(${p.length}人)</span></div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;">${i}</div>
      </div>`}).join("");s.querySelector("#strategyCard").innerHTML=`
      <h3 class="card-h">首次进站窗口与策略分组（全部 ${Object.keys(j.strategy_groups||{}).length} 组）</h3>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px;">${fa}</div>
      <div class="grid-2" style="gap:12px;">${ya}</div>`;const ba=[...q].filter(t=>t.pit_delta_settled!=null).sort((t,e)=>e.pit_delta_settled-t.pit_delta_settled).slice(0,6).map(t=>`<div style="display:flex;justify-content:space-between;padding:4px 0;font-size:12.5px;"><span class="drv-id">${n(t.name)}</span><b class="mono ${t.pit_delta_settled>0?"up":t.pit_delta_settled<0?"dn":"mut"}">${t.pit_delta_settled>0?"+":""}${t.pit_delta_settled} 位</b></div>`).join(""),ss={Soft:[],Medium:[],Hard:[]};(j.stints_timeline||[]).forEach(t=>(t.segments||[]).forEach(e=>{ss[e.compound]&&ss[e.compound].push(e.end-e.start+1)}));const $a=Object.entries(ss).map(([t,e])=>{const a=[...e].sort((i,o)=>i-o),p=a.length?a[Math.floor(a.length/2)]:0;return`<div style="display:flex;justify-content:space-between;align-items:center;padding:6px 0;font-size:13px;"><span><span class="tyre tyre-${Z[t]}">${Z[t]}</span> ${Pt[t]}</span><b class="mono">${p} 圈中位 · ${e.length} 段</b></div>`}).join(""),Sa=[...q].filter(t=>(t.collisions||0)>0).sort((t,e)=>e.collisions-t.collisions).slice(0,6).map(t=>`<div style="display:flex;justify-content:space-between;padding:4px 0;font-size:12.5px;"><span class="drv-id">${n(t.name)}</span><b class="mono dn">${t.collisions} 起</b></div>`).join(""),wa=Object.entries(Q.penalty_causes||{}).sort((t,e)=>e[1]-t[1]).map(([t,e])=>`<div style="display:flex;justify-content:space-between;padding:4px 0;font-size:12.5px;"><span>${n(Jt[t]||t)}</span><b class="mono">${e} 次</b></div>`).join("");s.querySelector("#minedBento").innerHTML=`
      <div class="card"><h4 class="card-h">进站落定得失</h4>${ba}</div>
      <div class="card"><h4 class="card-h">轮胎段寿命</h4>${$a}</div>
      <div class="card"><h4 class="card-h">事故与碰撞榜</h4>${Sa}</div>
      <div class="card"><h4 class="card-h">违规原因构成</h4>${wa}</div>`;const Ct=X.thesis;s.querySelector("#thesisCard").innerHTML=`
      <h3 class="card-h">本场主线三卡判定</h3>
      <div style="display:grid;gap:10px;">
        <div class="sub-card"><b>🎯 比赛性质 · ${lt[Ct.regime]||Ct.regime}</b><p style="margin:6px 0 0;font-size:13px;color:var(--ink-2);">${n(Ct.focus)}</p></div>
        <div class="sub-card"><b>⚖️ 胜负手 · ${N[Ct.driver_factor]||Ct.driver_factor}</b><p style="margin:6px 0 0;font-size:13px;color:var(--ink-2);">${n(Ct.headline)}</p></div>
        <div class="sub-card"><b>🌡️ 环境基准</b><p style="margin:6px 0 0;font-size:13px;color:var(--ink-2);">天气 ${Gt[Ct.weather]||Ct.weather} · 气温 ${W.air_temp}°C / 地温 ${W.track_temp}°C · 全场中位圈速 ${Ct.field_median_pace}s</p></div>
      </div>`;const ka=Array.from({length:Yt},(t,e)=>`<div class="wx-cell" title="L${e+1}: 晴">${e+1}</div>`).join("");s.querySelector("#weatherCard").innerHTML=`
      <h3 class="card-h">天气与轮胎约束 <span class="pill is-pos">全程晴天 · 零变天</span></h3>
      <div class="grid-2" style="gap:10px;">
        <div class="sub-card"><span class="mut" style="font-size:11.5px;">起步胎种</span><div style="font-size:20px;font-weight:700;margin-top:4px;">${((Os=Ct.start_kinds)==null?void 0:Os.dry)||16} 干 / ${((Gs=Ct.start_kinds)==null?void 0:Gs.wet)||0} 雨</div></div>
        <div class="sub-card"><span class="mut" style="font-size:11.5px;">降雨预报峰值</span><div style="font-size:20px;font-weight:700;margin-top:4px;">${Ct.forecast_rain_max??0}%</div></div>
      </div>
      <div style="margin-top:14px;font-size:12px;color:var(--ink-3);font-weight:600;">逐圈天空状态色带（L1–L${Yt} · 晴）</div>
      <div class="wx-band">${ka}</div>`;const _a=(((Vs=X.timeline)==null?void 0:Vs.milestones)||[]).map(t=>`
      <div class="ms-card">
        <div class="ms-head"><span class="ms-lap">${n(t.lap)}</span><span class="pill" style="height:22px;font-size:11px;">${n(t.tag)}</span></div>
        <h4>${n(t.title)}</h4>
        <p>${n(t.detail)}</p>
      </div>`).join("");s.querySelector("#timelineCard").innerHTML=`
      <h3 class="card-h">正赛时间线里程碑（全部 ${(((Ws=X.timeline)==null?void 0:Ws.milestones)||[]).length} 个关键圈）</h3>
      <div class="grid-3">${_a}</div>`;const Kt=X.conclusions||[];let ft=0;const as=()=>window.innerWidth<=720?1:window.innerWidth<=980?2:3,Ca=(t,e)=>{const p=(100-(t+1)/e*100).toFixed(1);return`<svg viewBox="0 0 80 80" aria-hidden="true">
        <defs><linearGradient id="cdg${t}" gradientUnits="userSpaceOnUse" x1="12" y1="68" x2="68" y2="12"><stop offset="0%" stop-color="#0EA5E9"/><stop offset="55%" stop-color="#7C5CFF"/><stop offset="100%" stop-color="#EC4899"/></linearGradient></defs>
        <path d="M 18.8 61.2 A 30 30 0 1 1 61.2 61.2" fill="none" stroke="var(--track-off)" stroke-width="6.5" stroke-linecap="round" pathLength="100"/>
        <path d="M 18.8 61.2 A 30 30 0 1 1 61.2 61.2" fill="none" stroke="url(#cdg${t})" stroke-width="6.5" stroke-linecap="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="${p}"/>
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
                  ${Ca(e,Kt.length)}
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
      </div>`;function _e(){const t=as(),e=Math.max(0,Kt.length-t);ft=Math.max(0,Math.min(e,ft));const a=s.querySelector("#concTrack"),p=a.querySelector(".conc-slide"),i=p?p.getBoundingClientRect().width+16:0;a.style.transform=`translate3d(${(-ft*i).toFixed(1)}px, 0, 0)`,s.querySelector("#concCounter").textContent=`${ft+1}–${Math.min(Kt.length,ft+t)} / ${Kt.length}`;const o=s.querySelector("#concDots");o.innerHTML=Array.from({length:e+1},(h,c)=>`<button type="button" class="conc-dot ${c===ft?"is-active":""}" data-cpos="${c}" aria-label="跳至第 ${c+1} 组"></button>`).join(""),o.querySelectorAll("[data-cpos]").forEach(h=>{h.onclick=()=>{ft=Number(h.dataset.cpos),_e()}})}s.querySelector("#concPrev").onclick=()=>{const t=Math.max(0,Kt.length-as());ft=ft<=0?t:ft-1,_e()},s.querySelector("#concNext").onclick=()=>{const t=Math.max(0,Kt.length-as());ft=ft>=t?0:ft+1,_e()},window.addEventListener("resize",_e),_e();let le=0,De=!1;s.querySelector("#driverCockpitWrap").innerHTML=`
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:14px;">
        <div class="chip-bar" id="drvPills" style="margin:0;flex:1;">
          ${q.map((t,e)=>`<button type="button" class="chip-btn" data-didx="${e}"><i class="tdot" style="background:${T(t.team)}"></i>P${t.finish} <span class="drv-id">${n(t.name)}</span></button>`).join("")}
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
            ${w({id:"drvG",ticks:["0","25","50","75","100"]})}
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
      <div id="dAllGrid"></div>`;function Oe(t=!0){const e=q[le],a=e.narrative||{},p=e.overall??e.race_score??0;s.querySelector("#dDot").style.background=T(e.team),s.querySelector("#dName").textContent=e.name,s.querySelector("#dSub").textContent=`P${e.finish} 完赛 · ${e.team||""}`,s.querySelector("#dTag").textContent=a.label||e.eval_tag||"EVAL",s.querySelector("#dCtx").textContent=`排位 P${e.qual_pos??"—"} → 正赛 P${e.finish}`,s.querySelector("#dDims").innerHTML=B.map(i=>{const o=e[i.key]??0;return`<div class="dim-item">
          <div class="dim-top"><span>${i.label} (${i.w}%)</span><b>${o.toFixed(1)}</b></div>
          <div class="bar-track"><div class="bar-fill" style="width:${Math.min(100,o).toFixed(1)}%;background:${i.color}"></div></div>
        </div>`}).join(""),s.querySelector("#dNarrBox").innerHTML=`
        <h3 style="margin:0 0 12px;font-size:20px;font-weight:700;">${n(a.headline||e.name)}</h3>
        <div class="narr-block"><h4>排位表现</h4><p>${n(a.qual_analysis||"无排位记录")}</p></div>
        <div class="narr-block"><h4>正赛逐段详评（完整保留引擎叙事）</h4><p>${n(a.race_analysis||"")}</p></div>
        <div class="narr-block"><h4>ERS 能量管理</h4><p>${n(a.ers_analysis||"")}</p></div>`,t&&(ht(s.querySelector("#dWho")),ht(s.querySelector("#dNarrBox"))),Lt(s.querySelector("#dGaugeBox"),p/100,s.querySelector("#dVal"),p,i=>i.toFixed(1)),document.querySelectorAll("#drvPills [data-didx]").forEach(i=>i.classList.toggle("is-active",Number(i.dataset.didx)===le))}s.querySelector("#dPrev").onclick=()=>{le=(le-1+q.length)%q.length,Oe(!0)},s.querySelector("#dNext").onclick=()=>{le=(le+1)%q.length,Oe(!0)},document.querySelectorAll("#drvPills [data-didx]").forEach(t=>{t.onclick=()=>{le=Number(t.dataset.didx),Oe(!0)}}),s.querySelector("#toggleAllDrv").onclick=()=>{De=!De,s.querySelector("#toggleAllDrv").textContent=De?"收起 16 人全览":"展开全部 16 人详评",s.querySelector("#dAllGrid").innerHTML=De?`
        <div class="grid-2" style="margin-top:18px;gap:12px;">
          ${q.map(t=>{const e=t.narrative||{};return`<div class="sub-card">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                <span><b class="mono">P${t.finish}</b> <span class="drv-id">${n(t.name)}</span> · <span class="mut">${n(t.team||"")}</span></span>
                <span class="pill is-tonal" style="height:24px;">${(t.overall??0).toFixed(1)} 分</span>
              </div>
              <p style="margin:0 0 6px;font-size:12.5px;color:var(--ink-2);line-height:1.55;">${n(e.race_analysis||"")}</p>
              <p style="margin:0;font-size:12px;color:var(--ink-3);">${n(e.ers_analysis||"")}</p>
            </div>`}).join("")}
        </div>`:""},Oe(!1);let Ge=0,Ve=1;function _s(t,e,a){const p=q[e];return`<div class="g-select" id="${t}">
        <button type="button" class="g-select-btn" aria-haspopup="listbox" aria-expanded="false">
          <i class="tdot" style="background:${a}"></i>
          <span class="drv-id">P${p.finish} ${n(p.name)}</span>
          <span class="mono mut" style="font-size:11.5px;">${(p.overall??0).toFixed(1)}</span>
          <svg class="g-select-chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>
        </button>
        <div class="g-select-menu" role="listbox">
          ${q.map((i,o)=>`
            <button type="button" class="g-select-opt ${o===e?"is-selected":""}" data-val="${o}" role="option">
              <span style="display:inline-flex;align-items:center;gap:7px;"><i class="tdot" style="background:${T(i.team)}"></i><span class="drv-id">P${i.finish} ${n(i.name)}</span></span>
              <span class="mono mut" style="font-size:11.5px;">${(i.overall??0).toFixed(1)}</span>
            </button>`).join("")}
        </div>
      </div>`}function We(){var l,R,tt,D,et;const t=q[Ge],e=q[Ve],a=(((l=X.combat)==null?void 0:l.rivalry)||[]).slice(0,4).map(F=>`<button type="button" class="chip-btn" data-ra="${n(F.a)}" data-rb="${n(F.b)}"><span class="drv-id">${n(F.a)}</span> vs <span class="drv-id">${n(F.b)}</span> (${F.n})</button>`).join(""),p=160,i=150,o=104,h=(F,v)=>{const y=-Math.PI/2+F/B.length*Math.PI*2,$=Math.max(0,Math.min(100,v))/100*o;return[p+$*Math.cos(y),i+$*Math.sin(y)]};let c="",g="";for(const F of[25,50,75,100]){const v=B.map((y,$)=>h($,F).map(I=>I.toFixed(1)).join(",")).join(" ");c+=`<polygon points="${v}" fill="none" stroke="var(--track-off)" stroke-width="1"/>`}B.forEach((F,v)=>{const[y,$]=h(v,100),[I,at]=h(v,118);g+=`<line x1="${p}" y1="${i}" x2="${y.toFixed(1)}" y2="${$.toFixed(1)}" stroke="var(--track-off)" stroke-width="1"/>`,g+=`<text x="${I.toFixed(1)}" y="${at.toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-size="11.5" font-weight="600" fill="var(--ink-2)">${F.label}</text>`});const r=B.map((F,v)=>h(v,t[F.key]??0).map(y=>y.toFixed(1)).join(",")).join(" "),C=B.map((F,v)=>h(v,e[F.key]??0).map(y=>y.toFixed(1)).join(",")).join(" "),M=[["综合评分",(t.overall??0).toFixed(1),(e.overall??0).toFixed(1)],["正赛完赛",`P${t.finish}`,`P${e.finish}`],["排位名次",`P${t.qual_pos??"—"}`,`P${e.qual_pos??"—"}`],["直道极速",`${((R=t.top_speed)==null?void 0:R.toFixed(1))??"—"} km/h`,`${((tt=e.top_speed)==null?void 0:tt.toFixed(1))??"—"} km/h`],["有效超车",`${t.ov_made??0} 次`,`${e.ov_made??0} 次`],["正赛均速",Tt(t.pace_avg),Tt(e.pace_avg)],["ERS 部署",`${((D=t.ers_total_deploy)==null?void 0:D.toFixed(1))??"—"} MJ`,`${((et=e.ers_total_deploy)==null?void 0:et.toFixed(1))??"—"} MJ`]].map(([F,v,y])=>`
        <div class="sub-card" style="padding:10px 14px;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:12px;">
          <b class="mono" style="color:#3B82F6;">${n(v)}</b>
          <span class="mut" style="font-size:12px;font-weight:600;">${F}</span>
          <b class="mono r" style="color:#EC4899;">${n(y)}</b>
        </div>`).join("");s.querySelector("#compareCard").innerHTML=`
        <div class="h2h-controls">
          ${_s("gSelA",Ge,"#3B82F6")}
          <span class="mono mut">VS</span>
          ${_s("gSelB",Ve,"#EC4899")}
          <span style="flex:1"></span>
          ${a}
        </div>
        <div class="cockpit">
          <div class="gauge-panel">
            <svg viewBox="0 0 320 300" style="width:100%;max-width:320px;">
              ${c}${g}
              <polygon points="${r}" fill="rgba(59,130,246,.22)" stroke="#3B82F6" stroke-width="2.4"/>
              <polygon points="${C}" fill="rgba(236,72,153,.20)" stroke="#EC4899" stroke-width="2.4"/>
            </svg>
            <div style="display:flex;gap:16px;margin-top:8px;font-size:12.5px;font-weight:600;">
              <span style="color:#3B82F6;">● <span class="drv-id" style="color:inherit;">${n(t.name)}</span></span>
              <span style="color:#EC4899;">● <span class="drv-id" style="color:inherit;">${n(e.name)}</span></span>
            </div>
          </div>
          <div style="display:grid;gap:8px;">${M}</div>
        </div>`;const A=(F,v)=>{const y=s.querySelector("#"+F);if(!y)return;const $=y.querySelector(".g-select-btn");$.onclick=I=>{I.stopPropagation(),document.querySelectorAll(".g-select.is-open").forEach(It=>{It!==y&&It.classList.remove("is-open")});const at=y.classList.toggle("is-open");$.setAttribute("aria-expanded",String(at))},y.querySelectorAll(".g-select-opt").forEach(I=>{I.onclick=()=>{y.classList.remove("is-open"),v(Number(I.dataset.val))}})};A("gSelA",F=>{Ge=F,We()}),A("gSelB",F=>{Ve=F,We()}),document.querySelectorAll("#compareCard [data-ra]").forEach(F=>{F.onclick=()=>{const v=q.findIndex($=>$.name===F.dataset.ra),y=q.findIndex($=>$.name===F.dataset.rb);v>=0&&y>=0&&(Ge=v,Ve=y,We())}})}const ns=s.querySelector("#sec-telemetry"),Ce=q.filter(t=>t.tyre_corners&&Array.isArray(t.tyre_corners.perLapPct)),is=q.filter(t=>t.fuel&&t.fuel.perLapKg!=null),ls=q.filter(t=>t.speed_profile&&t.speed_profile.median!=null),oe=q.filter(t=>t.assists&&(t.assists.tc!=null||t.assists.abs!=null));if(q.filter(t=>t.brake_bias&&t.brake_bias.avg!=null),ns&&!Ce.length&&!is.length&&!ls.length&&!oe.length)ns.style.display="none";else if(ns){const t=s.querySelector("#tyreWearCard");if(t)if(!Ce.length)t.innerHTML='<h3 class="card-h">四轮胎损热力与衰退曲线</h3><p class="mut">本场暂无逐圈胎损数据。</p>';else{let i=0;const o=()=>{const h=Ce[i]||Ce[0],c=h.tyre_corners,[g,r,C,x]=c.perLapPct||[0,0,0,0],M=Math.max(g,r,C,x,1),A=v=>{const y=v/M;return y>=.85?"#EF4444":y>=.6?"#F59E0B":"#10B981"},l=(v,y)=>`
              <div class="sub-card" style="padding:12px 14px;display:flex;align-items:center;justify-content:space-between;gap:8px;">
                <span class="mono" style="font-size:11px;font-weight:700;color:var(--ink-3);">${v}</span>
                <b class="mono" style="font-size:16px;color:${A(y)};">${y.toFixed(2)}<span style="font-size:10px;font-weight:500;"> %/圈</span></b>
              </div>`,R=c.curve||[];let tt="";if(R.length>=2){const xe=Math.max(2,...R.map(G=>G[0])),Ke=Math.max(20,Math.ceil(Math.max(...R.map(G=>G[2]))/10)*10),Me=G=>36+(G-1)/Math.max(1,xe-1)*470,Zt=G=>14+(1-G/Ke)*125;let fe="";for(let G=0;G<=3;G++){const qe=Math.round(G/3*Ke),ye=Zt(qe);fe+=`<line x1="36" y1="${ye.toFixed(1)}" x2="506" y2="${ye.toFixed(1)}" stroke="var(--track-off)" stroke-width="1"/>`,fe+=`<text x="30" y="${ye.toFixed(1)}" text-anchor="end" dominant-baseline="central" font-family="var(--mono)" font-size="10" fill="var(--ink-3)">${qe}%</text>`}const cs=R.map(G=>`${Me(G[0]).toFixed(1)},${Zt(G[1]).toFixed(1)}`).join(" "),ds=R.map(G=>`${Me(G[0]).toFixed(1)},${Zt(G[2]).toFixed(1)}`).join(" "),ce=R[R.length-1],Mt=Me(ce[0]),nt=Zt(ce[1]),Dt=Zt(ce[2]);tt=`
                <div class="chart-box" style="margin-top:12px;">
                  <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;font-size:11.5px;color:var(--ink-2);margin-bottom:6px;">
                    <span style="display:inline-flex;align-items:center;gap:6px;"><i style="width:16px;height:3px;border-radius:2px;background:#2563EB;display:inline-block;"></i><b>实线 · 四轮平均磨损</b></span>
                    <span style="display:inline-flex;align-items:center;gap:6px;"><i style="width:16px;height:0;border-top:2.5px dashed #F43F5E;display:inline-block;"></i><b>虚线 · 最重单轮峰值 (${n(c.peakCornerName||"FL")} ${c.peakCorner??"—"}%)</b></span>
                  </div>
                  <svg viewBox="0 0 520 165" style="width:100%;height:auto;display:block;">
                    ${fe}
                    <polyline fill="none" points="${ds}" stroke="#F43F5E" stroke-width="2.2" stroke-dasharray="5 3" opacity="0.92"/>
                    <polyline fill="none" points="${cs}" stroke="#2563EB" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/>
                    <circle cx="${Mt.toFixed(1)}" cy="${Dt.toFixed(1)}" r="3.2" fill="#F43F5E"/>
                    <circle cx="${Mt.toFixed(1)}" cy="${nt.toFixed(1)}" r="3.2" fill="#2563EB"/>
                    <text x="${(Mt-4).toFixed(1)}" y="${Math.max(12,Dt-6).toFixed(1)}" text-anchor="end" font-family="var(--mono)" font-size="9.5" font-weight="700" fill="#F43F5E">峰值 ${ce[2]}%</text>
                    <text x="${(Mt-4).toFixed(1)}" y="${Math.min(159,nt+12).toFixed(1)}" text-anchor="end" font-family="var(--mono)" font-size="9.5" font-weight="700" fill="#2563EB">均损 ${ce[1]}%</text>
                  </svg>
                  <div class="mut" style="font-size:11px;margin-top:4px;">锯齿回落处为进站换新胎；虚线越高说明单侧/单轮负荷越集中（爆胎风险阈值看虚线）。</div>
                </div>`}const D=Ce.slice(0,10).map((v,y)=>`
              <button type="button" class="pill ${y===i?"is-tonal":""}" data-widx="${y}" style="cursor:pointer;height:28px;font-size:11.5px;border:0;">
                <i class="tdot" style="background:${T(v.team)}"></i>${n(v.name)}
              </button>`).join(""),et=c.frontRearBias>.15?`前轮偏重 (+${c.frontRearBias}%)`:c.frontRearBias<-.15?`后轮偏重 (${c.frontRearBias}%)`:"前后均衡",F=c.leftRightBias>.15?`左侧偏重 (+${c.leftRightBias}%)`:c.leftRightBias<-.15?`右侧偏重 (${c.leftRightBias}%)`:"左右均衡";t.innerHTML=`
              <h3 class="card-h">四轮胎损热力与衰退曲线 <span class="pill is-tonal">${n(h.name)} · 峰值 ${c.peakCorner??"—"}%</span></h3>
              <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;">${D}</div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                ${l("左前 FL",g)}${l("右前 FR",r)}
                ${l("左后 RL",C)}${l("右后 RR",x)}
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;">
                <span class="pill">前后荷载：${et}</span>
                <span class="pill">左右荷载：${F}</span>
                <span class="pill">完赛均损：${c.finalAvg??"—"}%</span>
              </div>
              ${tt}`,t.querySelectorAll("[data-widx]").forEach(v=>{v.onclick=()=>{i=Number(v.dataset.widx),o()}})};o()}const e=s.querySelector("#fuelCard");if(e)if(!is.length)e.innerHTML='<h3 class="card-h">燃油策略与单圈耗油</h3><p class="mut">本场暂无燃油遥测数据。</p>';else{const i=[...is].sort((g,r)=>(g.fuel.perLapKg??99)-(r.fuel.perLapKg??99)),o=((Us=i[0])==null?void 0:Us.fuel.perLapKg)??1,h=((Ys=i[i.length-1])==null?void 0:Ys.fuel.perLapKg)??2,c=i.slice(0,10).map(g=>{const r=g.fuel,C=r.endRemLaps!=null?`${r.endRemLaps>=0?"+":""}${r.endRemLaps.toFixed(2)} 圈`:`${r.endKg} kg`,x=r.minRemLaps!=null?`${r.minRemLaps>=0?"+":""}${r.minRemLaps.toFixed(2)}`:"—",M=r.minRemLaps!=null&&r.minRemLaps<-.3;return`<tr>
              <td><i class="tdot" style="background:${T(g.team)};margin-right:6px;"></i><span class="drv-id">${n(g.name)}</span></td>
              <td class="r mono">${r.startKg} kg</td>
              <td class="r mono"><b>${r.perLapKg.toFixed(3)}</b></td>
              <td class="r mono">${C}</td>
              <td class="r mono" style="color:${M?"var(--neg)":"var(--ink-3)"};font-weight:${M?"700":"500"};">${x}</td>
            </tr>`}).join("");e.innerHTML=`
            <h3 class="card-h">燃油策略与单圈耗油 <span class="pill is-tonal">最省油 ${n(((Ks=i[0])==null?void 0:Ks.name)||"—")} · ${o.toFixed(3)} kg/圈</span></h3>
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
              <span class="pill">全场最低单圈耗油 ${o.toFixed(3)} kg</span>
              <span class="pill">最高 ${h.toFixed(3)} kg</span>
            </div>
            <div class="tbl-wrap"><table class="rtbl">
              <thead><tr><th>车手</th><th class="r">起步油量</th><th class="r">kg/圈</th><th class="r">完赛余量</th><th class="r">最低余量</th></tr></thead>
              <tbody>${c}</tbody>
            </table></div>`}const a=s.querySelector("#slipstreamCard");if(a)if(!ls.length)a.innerHTML='<h3 class="card-h">常态 SM 直道极速 vs 尾流/超车模式增益</h3><p class="mut">本场暂无逐圈极速分布数据。</p>';else{const i=g=>{const r=g.speed_profile,C=new Set((g.pit_laps||[]).flatMap(D=>[D,D+1])),x=Array.isArray(r.perLap)?r.perLap:[],M=r.max||Math.max(0,...x.map(D=>D[1]||0)),A=x.filter(([D,et])=>D>1&&!C.has(D)&&et>=M*.88).map(([,D])=>D).sort((D,et)=>D-et),l=A.length?A[Math.floor(A.length/2)]:r.median,R=A.length?A[A.length-1]:r.max,tt=Math.max(0,Number((R-l).toFixed(1)));return{d:g,med:l,peak:R,gain:tt}},o=ls.map(i).sort((g,r)=>r.gain-g.gain||r.peak-g.peak),h=Math.max(1,((Zs=o[0])==null?void 0:Zs.gain)??1),c=o.slice(0,10).map(({d:g,med:r,peak:C,gain:x})=>{const M=Math.min(100,Math.max(10,x/h*100));return`<div style="display:grid;grid-template-columns:minmax(0,114px) 66px minmax(0,1fr) 86px;align-items:center;gap:10px;padding:7px 12px;border-radius:999px;background:var(--surface-2);">
              <span style="display:flex;align-items:center;gap:6px;min-width:0;"><i class="tdot" style="background:${T(g.team)}"></i><span class="drv-id" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${n(g.name)}</span></span>
              <span class="mono mut" style="font-size:11.5px;text-align:right;" title="绿旗常态 SM 中位极速">${r.toFixed(0)} km/h</span>
              <span class="bar-track"><span class="bar-fill" style="width:${M.toFixed(1)}%;background:linear-gradient(90deg,#0EA5E9,#8B5CF6);"></span></span>
              <span class="mono r" style="font-size:11.5px;font-weight:700;color:var(--accent);" title="峰值 ${C.toFixed(0)} km/h">+${x.toFixed(1)} <small class="mut" style="font-weight:500;">(${C.toFixed(0)})</small></span>
            </div>`}).join("");a.innerHTML=`
            <h3 class="card-h">常态 SM 极速 vs 尾流/超车模式增益 <span class="pill is-tonal">最大 +${h.toFixed(1)} km/h</span></h3>
            <p class="mut" style="font-size:12px;margin:0 0 12px;">2026 规则取消 DRS、全员每圈均可开 SM（直道模式）；已剔除发车首圈、进出站圈与安全车慢圈，左为常态 SM 中位极速，右为吃尾流/开超车模式的峰值额外增益。</p>
            <div style="display:grid;gap:7px;">${c}</div>`}const p=s.querySelector("#assistsCard");if(p){const i=oe.filter(r=>r.assists.isNoAssist).length,o=oe.filter(r=>r.assists.abs).length,h=oe.filter(r=>String(r.assists.tc||"").toUpperCase()==="MEDIUM").length,c=oe.filter(r=>String(r.assists.tc||"").toUpperCase()==="FULL").length,g=oe.map(r=>{const C=r.assists,x=String(C.tc||"OFF").toUpperCase();return`<tr>
            <td><i class="tdot" style="background:${T(r.team)};margin-right:6px;"></i><span class="drv-id">${n(r.name)}</span></td>
            <td><span class="pill ${x==="OFF"?"is-tonal":""}" style="height:22px;font-size:10.5px;">TC ${n(x)}</span></td>
            <td><span class="pill ${C.abs?"":"is-tonal"}" style="height:22px;font-size:10.5px;">${C.abs?"ABS ON":"ABS OFF"}</span></td>
            <td class="mono mut" style="font-size:11.5px;">${n((C.mixModes||[C.fuel_mix||"Standard"]).join("/"))}</td>
          </tr>`}).join("");p.innerHTML=`
          <h3 class="card-h">车手辅助配置分布 <span class="pill is-tonal">纯手操 ${i}/${oe.length||q.length}</span></h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
            <span class="pill is-tonal">纯手操 ${i} 人</span>
            <span class="pill">TC 中 ${h} · 全 ${c}</span>
            <span class="pill">ABS 开 ${o} 人</span>
          </div>
          <div class="tbl-wrap"><table class="rtbl">
            <thead><tr><th>车手</th><th>牵引力</th><th>防抱死</th><th>燃油模式</th></tr></thead>
            <tbody>${g}</tbody>
          </table></div>`}}let re=0,Ue=null;const z=s.querySelector("#replayCard"),Ye=s.querySelector("#sec-replay"),yt=j.event_replay,ct=j.event_insights||null;let os=null;const Cs=t=>{const e=String(t||"").toUpperCase();return e==="S"||e.includes("SOFT")?["S","#E53935","#fff"]:e==="M"||e.includes("MED")?["M","#F5B82E","#1a1200"]:e==="H"||e.includes("HARD")?["H","#CBD5E1","#0B192C"]:e==="I"||e.includes("INTER")?["I","#2E9E5B","#fff"]:e==="W"||e.includes("WET")?["W","#2563EB","#fff"]:["","transparent","inherit"]},jt=t=>{const e=Math.max(0,t),a=Math.floor(e/60),p=Math.floor(e%60),i=Math.floor((e-Math.floor(e))*10);return`${String(a).padStart(2,"0")}:${String(p).padStart(2,"0")}.${i}`},Ms=t=>{const e=Math.max(0,Math.round(t)),a=Math.floor(e/60),p=e%60;return`${a}m${String(p).padStart(2,"0")}s`},qs=t=>{if(!t||t<=0)return"—";const e=Math.floor(t/6e4),a=(t%6e4/1e3).toFixed(3).padStart(6,"0");return`${e}:${a}`};if(z&&yt&&Array.isArray(yt.events)&&yt.events.length&&Array.isArray(yt.grid)&&yt.grid.length){z.classList.add("rp-card-root");const t=new Map(q.map(d=>[d.index,d])),e=yt.grid.filter(d=>t.has(d)),a=new Map(e.map((d,m)=>[d,m+1])),p=new Map(e.map(d=>{const m=t.get(d),_=m.stints_visual&&m.stints_visual[0]||m.stints_brief&&m.stints_brief[0]&&m.stints_brief[0].compound||"";return[d,Cs(_)[0]]})),i=j.curves||{},o=new Map,h=new Map;let c=1/0;for(const d of e){const m=i[String(d)]||[],_=new Map,f=new Map;let L=1/0;for(const P of m)P&&P.lap&&P.ms>0&&(_.set(Number(P.lap),Number(P.ms)),P.ms<L&&(L=P.ms),P.ms<c&&(c=P.ms),f.set(Number(P.lap),L));o.set(d,_),h.set(d,f)}const g=yt.lap_telem||{},r=Number(yt.duration)||Math.max(1,yt.events[yt.events.length-1][0]),C=(yt.finish||[]).filter(d=>t.has(d)),x=[];let M=[...e];const A=new Set,l=new Set,R=new Map(p),tt=new Map(e.map(d=>[d,0]));let D=null,et=1,F="";const v=(d,m,_,f=null,L=null)=>({t:d,lap:m,order:[...M],retired:new Set(A),pitting:new Set(l),tyres:new Map(R),ovCount:new Map(tt),flHolder:D,scState:F,feedItem:_,flashA:f,flashB:L});x.push(v(0,1,{t:0,lap:1,tag:"START",tone:"tonal",txt:"五灯熄灭，正赛发车！",a:-1,b:-1}));for(const d of yt.events){const[m,_,f,L,P,vt]=d;et=Math.max(et,_||1);const Ot=((Js=t.get(L))==null?void 0:Js.name)||`#${L}`,S=((Qs=t.get(P))==null?void 0:Qs.name)||`#${P}`;let E=null,Y=null,Et=null;if(f==="OV"){if(M.includes(L)&&M.includes(P)&&!A.has(L)&&!A.has(P)){const J=M.indexOf(L),qt=M.indexOf(P);J>qt&&(M.splice(J,1),M.splice(qt,0,L),vt!=="PIT"&&tt.set(L,(tt.get(L)||0)+1),Y=L,Et=P,E={t:m,lap:_,tag:vt==="PIT"?"PIT OV":"OVERTAKE",tone:vt==="PIT"?"plain":"pos",txt:`${Ot} 超越 ${S} · ${vt==="PIT"?"进站让位":vt||"赛道超车"}`,a:L,b:P})}}else if(f==="PIT")l.add(L),E={t:m,lap:_,tag:"PIT IN",tone:"warn",txt:`${Ot} 驶入维修区`,a:L,b:-1};else if(f==="TYR")l.delete(L),vt&&R.set(L,vt),E={t:m,lap:_,tag:"TYRE",tone:"tonal",txt:`${Ot} 换上 ${vt} 胎出站`,a:L,b:-1};else if(f==="FL")D=L,E={t:m,lap:_,tag:"FASTEST",tone:"fl",txt:`${Ot} 刷出全场最快圈 ${qs(P)}`,a:L,b:-1};else if(f==="COL")E={t:m,lap:_,tag:"CONTACT",tone:"neg",txt:`${Ot} 与 ${S} 发生碰撞 (${vt})`,a:L,b:P};else if(f==="DNF"){A.add(L),l.delete(L);const J=M.indexOf(L);J>=0&&(M.splice(J,1),M.push(L)),E={t:m,lap:_,tag:"DNF",tone:"neg",txt:`${Ot} 退赛 (${vt||"Retired"})`,a:L,b:-1}}else if(f==="SC"){const J=String(vt||"");if(J.includes("DEPLOYED")||J.includes("RETURNING")){F=J;const qt=J.startsWith("VSC"),$e=qt?J.includes("RETURNING")?"虚拟安全车即将结束":"虚拟安全车 (VSC) 出动":J.includes("RETURNING")?"安全车本圈进站":"安全车 (SC) 出动";E={t:m,lap:_,tag:qt?"VSC":"SC",tone:"warn",txt:$e,a:-1,b:-1}}else if(J.includes("RESUME_RACE")||J.includes("RETURNED")){const qt=!!F;F="",qt&&(E={t:m,lap:_,tag:"GREEN",tone:"pos",txt:"绿旗挥动，比赛恢复！",a:-1,b:-1})}}E&&x.push(v(m,et,E,Y,Et))}C.length===M.length&&C.some((d,m)=>M[m]!==d)?(M=[...C],l.clear(),F="",x.push(v(r+.5,et,{t:r+.5,lap:et,tag:"FINISH",tone:"tonal",txt:"格子旗挥动 · 计入赛后罚时，官方最终名次落定",a:-1,b:-1}))):(l.clear(),F="",x.push(v(r,et,{t:r,lap:et,tag:"FINISH",tone:"tonal",txt:`格子旗挥动 · ${((Xs=t.get(M[0]))==null?void 0:Xs.name)||""} 率先冲线夺冠！`,a:-1,b:-1})));const $=x[x.length-1].t,I=64,at=new Array(I).fill(0),It=new Array(I).fill(0);for(const d of yt.events){const m=Math.min(I-1,Math.max(0,Math.floor(d[0]/Math.max(1,$)*I)));d[2]==="OV"&&d[5]!=="PIT"?at[m]++:d[2]==="COL"&&It[m]++}const xe=Math.max(1,...at.map((d,m)=>d+It[m]*2)),Ke=(ct&&ct.sc_windows||[]).map(d=>{const m=d.tStart/Math.max(1,$)*640,_=d.tEnd/Math.max(1,$)*640,f=Math.max(14,_-m);return`<rect x="${m.toFixed(1)}" y="0" width="${f.toFixed(1)}" height="34" fill="${d.type==="VSC"?"rgba(250,204,21,.45)":"rgba(245,158,11,.48)"}"/>
                <text x="${(m+f/2).toFixed(1)}" y="11" text-anchor="middle" font-family="var(--mono)" font-size="8.5" font-weight="800" fill="#78350F">${d.type}</text>`}).join(""),Me=at.map((d,m)=>{const _=It[m],f=m*10+1,L=d>0?Math.max(4,Math.round(d/xe*26)):0,P=_>0?Math.max(6,Math.round(_*2/xe*30)):0;return(L>0?`<rect x="${f}" y="${34-L}" width="7.5" height="${L}" rx="2.5" fill="var(--accent)" opacity=".78"/>`:"")+(P>0?`<rect x="${f+2}" y="${34-P}" width="3.5" height="${P}" rx="1.5" fill="#EF4444"/>`:"")}).join(""),Zt=(ct&&ct.highlights||[]).map(d=>`<button type="button" class="rp-hl-chip" data-hlt="${d.t}" title="${n(d.desc||"")}"><span>${d.icon||"⚡"}</span><span>${n(d.label)}</span></button>`).join(""),fe='<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.14v14l11-7-11-7z"/></svg>',cs='<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1.2"/><rect x="14" y="5" width="4" height="14" rx="1.2"/></svg>',ds='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',ce='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';let Mt=!1,nt=null,Dt=44;z.innerHTML=`
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
            <button type="button" id="rpPlayBtn" class="rp-icon-btn is-primary" aria-label="播放 / 暂停" title="播放 / 暂停">${fe}</button>
            <button type="button" id="rpResetBtn" class="rp-icon-btn" aria-label="回到熄灯发车" title="从头播放">${ds}</button>
            <div class="rp-mob-hide" style="display:inline-flex;gap:4px;" id="rpSpeedBtns">
              <button type="button" class="pill" data-spd="10" style="height:30px;cursor:pointer;border:0;">10×</button>
              <button type="button" class="pill is-tonal" data-spd="30" style="height:30px;cursor:pointer;border:0;">30×</button>
              <button type="button" class="pill" data-spd="60" style="height:30px;cursor:pointer;border:0;">60×</button>
              <button type="button" class="pill" data-spd="120" style="height:30px;cursor:pointer;border:0;">120×</button>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap;">
            <span class="pill is-tonal mono" id="rpClockBadge" style="height:30px;font-size:12px;">00:00.0 / ${jt($)}</span>
            <span class="pill mono" id="rpLapBadge" style="height:30px;font-size:12px;">LAP 01</span>
            <span class="pill rp-mob-hide" id="rpEvCount" style="height:30px;font-size:11.5px;">0 / ${x.length-1} 事件</span>
            <button type="button" id="rpFocusBtn" class="rp-focus-btn" title="单屏全览全部车手（Esc 退出）">⛶ 专注全屏</button>
          </div>
        </div>
        <div id="rpScBanner" class="rp-sc-banner" role="status" aria-live="polite">
          <span id="rpScText">SAFETY CAR DEPLOYED</span>
          <span id="rpScSub" class="mono">ALL CARS HOLD POSITION</span>
        </div>
        ${Zt?`<div class="rp-hl-bar rp-mob-hide" id="rpHlBar">${Zt}</div>`:""}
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
              ${Ke}${Me}
              <line id="rpPulseNeedle" x1="0" y1="0" x2="0" y2="34" stroke="var(--ink)" stroke-width="2.2"/>
            </svg>
            <input type="range" id="rpSlider" min="0" max="${$.toFixed(1)}" step="0.5" value="0" style="width:100%;margin:0;accent-color:var(--accent);cursor:pointer;" aria-label="比赛实时时间轴"/>
          </div>
          <span class="mono mut" style="font-size:11px;">${jt($)}</span>
        </div>
        <div id="rpFocusHud" class="rp-focus-hud"></div>
        <div class="rp-tip-bar">
          <span>💡 点击任意车手行可锁定追踪，查看实时前后车与专属事件流</span>
        </div>
        <div class="rp-layout">
          <div class="rp-tower-wrap">
            <div class="rp-cols-head">
              <span style="width:32px;">POS</span>
              <span style="flex:1 1 auto;">车手</span>
              <span style="width:24px;text-align:center;">胎</span>
              <span style="width:64px;text-align:right;">上一圈</span>
              <span style="width:82px;text-align:right;">胎耗</span>
              <span style="width:82px;text-align:right;">ERS 电量</span>
              <span style="width:44px;text-align:right;">超车</span>
              <span style="width:44px;text-align:right;">变化</span>
            </div>
            <div id="rpStage" style="position:relative;height:${e.length*44+8}px;overflow:hidden;">
              ${e.map(d=>{const m=t.get(d);return`<div class="rp-row rp-row-click" data-ridx="${d}" title="点击锁定追踪 ${n(m.name)}" style="position:absolute;left:0;right:0;top:0;height:38px;display:flex;align-items:center;gap:10px;padding:0 12px 0 8px;border-radius:999px;background:var(--surface-2);transition:transform 0.42s cubic-bezier(0.22,1,0.36,1),background-color 0.22s ease,border-color 0.18s ease,opacity 0.25s ease;">
                  <span class="rp-pos mono" style="width:30px;height:22px;border-radius:999px;display:grid;place-items:center;font-size:11px;font-weight:800;background:var(--surface);color:var(--ink);flex:none;"></span>
                  <span style="display:flex;align-items:center;gap:7px;flex:1 1 110px;min-width:0;">
                    <i class="tdot" style="background:${T(m.team)};flex:none;"></i>
                    <span class="drv-id" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12.5px;">${n(m.name)}</span>
                  </span>
                  <span class="rp-tyre" style="width:22px;height:22px;border-radius:50%;display:grid;place-items:center;font:800 10.5px/1 var(--mono);flex:none;"></span>
                  <span class="rp-row-telem">
                    <span class="rp-laptime" title="上一圈圈速">—</span>
                    <span class="rp-meter rp-meter-wear" title="最高单轮磨损"><span class="rp-meter-bar"><i class="rp-meter-fill rp-wear-fill" style="width:0%"></i></span><span class="rp-wear-txt" style="min-width:28px;text-align:right;">—</span></span>
                    <span class="rp-meter rp-meter-ers" title="ERS 电池余量"><span class="rp-meter-bar"><i class="rp-meter-fill rp-ers-fill" style="width:0%;background:#0EA5E9;"></i></span><span class="rp-ers-txt" style="min-width:28px;text-align:right;">—</span></span>
                  </span>
                  <span class="rp-ov mono" style="width:44px;text-align:right;font-size:11px;color:var(--ink-3);white-space:nowrap;flex:none;"></span>
                  <span class="rp-delta mono" style="width:44px;text-align:right;font-size:11.5px;font-weight:700;white-space:nowrap;flex:none;"></span>
                </div>`}).join("")}
            </div>
          </div>
          <div class="rp-ticker-wrap" style="margin-top:10px;">
            <div id="rpTicker" class="rp-ticker-list" style="display:grid;gap:6px;padding:12px 16px;border-radius:20px;background:var(--surface-2);min-height:64px;"></div>
          </div>
        </div>`;const G=new Map;z.querySelectorAll(".rp-row").forEach(d=>G.set(Number(d.dataset.ridx),d));const qe=z.querySelector("#rpStage"),ye=z.querySelector(".rp-tower-wrap"),ps=z.querySelector("#rpSlider"),us=z.querySelector("#rpPulseSvg"),vs=z.querySelector("#rpPulseNeedle"),Fe=z.querySelector("#rpPlayBtn"),Ma=z.querySelector("#rpResetBtn"),de=z.querySelector("#rpFocusBtn"),qa=z.querySelector("#rpClockBadge"),Fa=z.querySelector("#rpLapBadge"),Ea=z.querySelector("#rpEvCount"),ta=z.querySelector("#rpScBanner"),La=z.querySelector("#rpScText"),Ta=z.querySelector("#rpScSub"),Ze=z.querySelector("#rpFocusHud"),Ba=z.querySelector("#rpTicker");let bt=0,ea=-1,sa=30,be=!1,hs=0;const ms=()=>{const d=e.length||1;if(Mt){const m=ye.querySelector(".rp-cols-head"),_=m?m.offsetHeight+4:26,f=Math.max(260,(ye.clientHeight||window.innerHeight-230)-_-6);Dt=Math.max(24,Math.min(42,Math.floor(f/d)));const L=Math.max(20,Dt-4);qe.style.height=`${d*Dt+4}px`,G.forEach(P=>{P.style.height=`${L}px`,P.style.fontSize=Dt<30?"11px":"12.5px"})}else Dt=44,qe.style.height=`${d*44+8}px`,G.forEach(m=>{m.style.height="38px",m.style.fontSize="12.5px"})},Aa=d=>{let m=0,_=x.length-1;for(;m<_;){const f=m+_+1>>1;x[f].t<=d?m=f:_=f-1}return m},$t=(d,m=!1)=>{var vt,Ot;if(bt=Math.max(0,Math.min($,d)),ps.value=bt.toFixed(1),qa.textContent=`${jt(bt)} / ${jt($)}`,vs){const S=bt/Math.max(1,$)*640;vs.setAttribute("x1",S.toFixed(1)),vs.setAttribute("x2",S.toFixed(1))}const _=Aa(bt);if(!m&&_===ea)return;ea=_;const f=x[_];if(Fa.textContent=`LAP ${String(f.lap).padStart(2,"0")}`,Ea.textContent=`${_} / ${x.length-1} 事件`,f.scState){const S=f.scState.startsWith("VSC"),E=f.scState.includes("RETURNING");ta.className=`rp-sc-banner is-show ${S?"is-vsc":"is-sc"}`,La.textContent=S?E?"🟡 VIRTUAL SAFETY CAR ENDING · 虚拟安全车即将结束":"🟡 VIRTUAL SAFETY CAR · 虚拟安全车出动":E?"🟡 SAFETY CAR IN THIS LAP · 本圈安全车进站":"🟡 SAFETY CAR DEPLOYED · 安全车已出动",Ta.textContent=`LAP ${f.lap} · ${jt(bt)}`}else ta.className="rp-sc-banner";if(nt!==null&&f.order.includes(nt)){const S=f.order.indexOf(nt),E=t.get(nt),Y=S>0?(vt=t.get(f.order[S-1]))==null?void 0:vt.name:"领跑全场",Et=S<f.order.length-1?(Ot=t.get(f.order[S+1]))==null?void 0:Ot.name:"队尾",J=(g[String(nt)]||{})[String(f.lap)]||[-1,-1];Ze.className="rp-focus-hud is-show",Ze.innerHTML=`<span>🎯 追踪中：<b>${n((E==null?void 0:E.name)||"")}</b> · <b>P${S+1}</b> · 前车 ${n(Y)} / 后车 ${n(Et)} · 超车 ${f.ovCount.get(nt)||0} 次${J[0]>=0?` · 胎耗 ${J[0]}%`:""}${J[1]>=0?` · ERS ${J[1]}%`:""}</span><button type="button" class="rp-hud-clear" id="rpHudClear">取消追踪</button>`;const qt=Ze.querySelector("#rpHudClear");qt&&(qt.onclick=()=>{nt=null,$t(bt,!0)})}else Ze.className="rp-focus-hud";const L=Mt?16:3,P=[];for(let S=_;S>=0&&P.length<L;S--){const E=x[S].feedItem;E&&(nt!==null&&E.a!==nt&&E.b!==nt&&E.tag!=="START"&&E.tag!=="FINISH"&&E.tag!=="SC"&&E.tag!=="VSC"&&E.tag!=="GREEN"||P.push(E))}Ba.innerHTML=(P.length?P:[x[_].feedItem]).filter(Boolean).map((S,E)=>{const Y=S.tone==="pos"?"color-mix(in srgb,var(--pos) 14%,transparent)":S.tone==="neg"?"color-mix(in srgb,var(--neg) 14%,transparent)":S.tone==="warn"?"color-mix(in srgb,var(--warn) 18%,transparent)":S.tone==="fl"?"var(--flp-soft)":"var(--tonal)",Et=S.tone==="pos"?"var(--pos)":S.tone==="neg"?"var(--neg)":S.tone==="warn"?"var(--warn)":S.tone==="fl"?"var(--flp)":"var(--tonal-ink)";return`<div style="display:flex;align-items:center;gap:8px;font-size:${E===0?"12.5px":"11.5px"};opacity:${E===0?"1":"0.72"};font-weight:${E===0?"600":"400"};">
            <span class="mono mut" style="font-size:10.5px;flex:none;">${jt(S.t)}·L${S.lap}</span>
            <span class="mono" style="padding:2px 7px;border-radius:999px;font-size:10px;font-weight:700;background:${Y};color:${Et};flex:none;">${n(S.tag)}</span>
            <span style="color:var(--ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${n(S.txt)}</span>
          </div>`}).join(""),f.order.length,f.order.forEach((S,E)=>{var va,ha;const Y=G.get(S);if(!Y)return;const Et=f.retired.has(S),J=f.pitting.has(S),qt=(f.flashA===S||f.flashB===S)&&_>0,$e=nt===S,ia=nt!==null&&!$e;Y.style.transform=`translateY(${E*Dt}px)`,Y.classList.toggle("is-focused",$e),Y.classList.toggle("is-dimmed",ia&&!Et),Y.style.opacity=Et?"0.38":ia?"0.48":"1",Y.style.background=$e||E===0?"var(--tonal)":qt?"color-mix(in srgb, var(--accent) 12%, var(--surface-2))":"var(--surface-2)";const xs=Y.querySelector(".rp-pos");xs.textContent=Et?"DNF":`P${E+1}`,xs.style.background=E===0?"var(--accent)":"var(--surface)",xs.style.color=E===0?"#fff":"var(--ink)";const[Pa,Ra,Na]=Cs(f.tyres.get(S)),fs=Y.querySelector(".rp-tyre");fs.textContent=Pa,fs.style.background=Ra,fs.style.color=Na;const Je=f.lap>1?f.lap-1:bt>=$-1?f.lap:0,Se=Je>0&&((va=o.get(S))==null?void 0:va.get(Je))||0,la=Y.querySelector(".rp-laptime");la.textContent=Se>0?qs(Se):"—";const Ha=Se>0&&Se<=c+2,za=Je>0&&((ha=h.get(S))==null?void 0:ha.get(Je))||1/0;la.className=`rp-laptime${Ha?" is-fl":Se>0&&Se<=za?" is-pb":""}`;const oa=(g[String(S)]||{})[String(f.lap)]||(g[String(S)]||{})[String(Math.max(1,f.lap-1))]||[-1,-1],Le=oa[0],ys=oa[1],bs=Y.querySelector(".rp-wear-fill"),ra=Y.querySelector(".rp-wear-txt");Le>=0?(bs.style.width=`${Math.min(100,Le)}%`,bs.style.background=Le>=65?"#EF4444":Le>=40?"#F59E0B":"#22C55E",ra.textContent=`${Le}%`):(bs.style.width="0%",ra.textContent="—");const ca=Y.querySelector(".rp-ers-fill"),da=Y.querySelector(".rp-ers-txt");ys>=0?(ca.style.width=`${Math.min(100,ys)}%`,da.textContent=`${ys}%`):(ca.style.width="0%",da.textContent="—");const pa=Y.querySelector(".rp-ov"),ua=f.ovCount.get(S)||0;f.flHolder===S?pa.innerHTML='<span class="fl-purple" style="font-size:10px;padding:2px 6px;">FL</span>':pa.textContent=ua>0?`超${ua}`:"";const Bt=Y.querySelector(".rp-delta");if(J)Bt.textContent="PIT",Bt.style.color="var(--warn)";else if(Et)Bt.textContent="OUT",Bt.style.color="var(--neg)";else{const Qe=(a.get(S)||E+1)-(E+1);Qe>0?(Bt.textContent=`▲+${Qe}`,Bt.style.color="var(--pos)"):Qe<0?(Bt.textContent=`▼${Qe}`,Bt.style.color="var(--neg)"):(Bt.textContent="—",Bt.style.color="var(--ink-3)")}})},Ee=()=>{be=!1,re&&(cancelAnimationFrame(re),re=0),Fe.innerHTML=fe,Fe.setAttribute("aria-label","播放")},aa=d=>{if(!be)return;const m=Math.min(.1,(d-hs)/1e3);hs=d;const _=bt+m*sa;if(_>=$){$t($,!0),Ee();return}$t(_),re=requestAnimationFrame(aa)},gs=()=>{bt>=$-.1&&$t(0,!0),be=!0,Fe.innerHTML=cs,Fe.setAttribute("aria-label","暂停"),hs=performance.now(),re=requestAnimationFrame(aa)},na=d=>{Mt=d,z.classList.toggle("is-fullscreen",d),document.documentElement.classList.toggle("rp-focus-open",d),document.body.style.overflow=d?"hidden":"",d?(de.innerHTML=ce,de.setAttribute("aria-label","退出专注全屏"),de.title="退出专注全屏 (Esc)"):(de.textContent="⛶ 专注全屏",de.setAttribute("aria-label","进入专注全屏"),de.title="单屏全览全部车手（Esc 退出）"),requestAnimationFrame(()=>{ms(),$t(bt,!0)})};os=(d,m=!0,_=!0)=>{_&&!Mt?na(!0):Ye&&!Mt&&Ye.scrollIntoView({behavior:"smooth",block:"start"}),$t(Math.max(0,Number(d)||0),!0),m&&!be&&gs()},Fe.onclick=()=>{be?Ee():gs()},Ma.onclick=()=>{Ee(),$t(0,!0)},de.onclick=()=>na(!Mt),ps.oninput=()=>{Ee(),$t(Number(ps.value),!0)},us&&(us.onclick=d=>{const m=us.getBoundingClientRect(),_=Math.max(0,Math.min(1,(d.clientX-m.left)/Math.max(1,m.width)));Ee(),$t(_*$,!0)}),z.querySelectorAll("#rpSpeedBtns [data-spd]").forEach(d=>{d.onclick=()=>{sa=Number(d.dataset.spd),z.querySelectorAll("#rpSpeedBtns [data-spd]").forEach(m=>m.classList.toggle("is-tonal",m===d))}}),z.querySelectorAll("#rpHlBar [data-hlt]").forEach(d=>{d.onclick=()=>{$t(Number(d.dataset.hlt),!0),be||gs()}}),G.forEach((d,m)=>{d.onclick=()=>{nt=nt===m?null:m,$t(bt,!0)}}),Ue=()=>{Mt&&(ms(),$t(bt,!0))},window.addEventListener("resize",Ue),ms(),$t(0,!0)}else Ye&&(Ye.style.display="none");const rs=s.querySelector("#eventInsightsWrap"),Fs=s.querySelector("#legacyCombatGrid"),Es=s.querySelector("#rhythmCard");if(rs&&ct){Es&&(Es.style.display="none"),Fs&&(Fs.style.gridTemplateColumns="1fr");const t=(ct.battles||[]).length?(ct.battles||[]).map(l=>`
            <div class="ei-row">
              <div class="ei-row-main">
                <div class="ei-row-title">
                  <span>${n(l.aName)} vs ${n(l.bName)}</span>
                  <span class="ei-badge-pos ei-badge-up">${l.exchanges} 次互超</span>
                </div>
                <div class="ei-row-sub">L${l.lapStart}${l.lapEnd>l.lapStart?`–L${l.lapEnd}`:""} · 持续 ${l.dur}s · 胜出 <b>${n(l.winnerName)}</b>${l.zones&&l.zones.length?` · ${n(l.zones.join(" / "))}`:""}</div>
              </div>
              <button type="button" class="ei-jump" data-jump="${Math.max(0,l.tStart-2)}">▶ ${jt(l.tStart)}</button>
            </div>`).join(""):'<p class="mut" style="font-size:12.5px;margin-top:8px;">本场暂无多回合往复缠斗。</p>',e=ct.lead_timeline&&ct.lead_timeline.leaders||[],a=ct.lead_timeline&&ct.lead_timeline.changes||[],p=["#0B57D0","#7C5CFF","#EC799B","#0C8A67","#F59E0B","#64748B"],i=e.length?`<div class="ei-lead-bar">${e.map((l,R)=>`<span style="width:${Math.max(3,l.pct)}%;background:${p[R%p.length]};" title="${n(l.name)} · ${Ms(l.sec)} (${l.pct}%)"></span>`).join("")}</div>`:"",o=e.slice(0,5).map((l,R)=>`
        <div class="ei-row">
          <div class="ei-row-main">
            <div class="ei-row-title"><i class="tdot" style="background:${p[R%p.length]};"></i><span>${n(l.name)}</span></div>
            <div class="ei-row-sub">领跑 ${l.stints} 段 · 全场占比 ${l.pct}%</div>
          </div>
          <span class="mono" style="font-weight:800;font-size:13px;color:var(--ink);">${Ms(l.sec)}</span>
        </div>`).join(""),h=a.length?`<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;">${a.slice(0,4).map(l=>`<button type="button" class="ei-jump" data-jump="${Math.max(0,l.t-2)}" title="${n(l.fromName)} → ${n(l.toName)}">▶ L${l.lap} ${n(l.toName)} 登顶</button>`).join("")}</div>`:"",c=ct.start_15s||[],g=c.filter(l=>l.gain15s>0).slice(0,4),r=[...c].sort((l,R)=>l.gain15s-R.gain15s).filter(l=>l.gain15s<0).slice(0,3),C=[...g,...r].map(l=>{const R=l.gain15s>0,tt=l.gainL1-l.gain15s;return`<div class="ei-row">
          <div class="ei-row-main">
            <div class="ei-row-title">
              <span>${n(l.name)}</span>
              <span class="ei-badge-pos ${R?"ei-badge-up":"ei-badge-dn"}">15s ${R?`+${l.gain15s}`:l.gain15s}</span>
            </div>
            <div class="ei-row-sub">P${l.grid} → 15s P${l.pos15s} → 首圈末 P${l.posL1}（首圈后段 ${tt>=0?`+${tt}`:tt}）</div>
          </div>
          <button type="button" class="ei-jump" data-jump="0">▶ 看发车</button>
        </div>`}).join(""),x=[...ct.pit_cycles||[]].sort((l,R)=>R.netGain-l.netGain).slice(0,3),M=(ct.incidents||[]).slice(0,3),A=[...x.map(l=>`
          <div class="ei-row">
            <div class="ei-row-main">
              <div class="ei-row-title">
                <span>🔧 ${n(l.name)} · L${l.lap} 进站</span>
                <span class="ei-badge-pos ${l.netGain>=0?"ei-badge-up":"ei-badge-dn"}">净 ${l.netGain>=0?`+${l.netGain}`:l.netGain}</span>
                ${l.underSC?`<span class="ei-badge-pos ei-badge-sc">${l.underSC} 窗口</span>`:""}
              </div>
              <div class="ei-row-sub">进站前 P${l.posPre} → 出站 P${l.posExit} → 消化后 P${l.posSettled}${l.compound?` · 换 ${l.compound} 胎`:""}</div>
            </div>
            <button type="button" class="ei-jump" data-jump="${Math.max(0,l.t-3)}">▶ ${jt(l.t)}</button>
          </div>`),...M.map(l=>`
          <div class="ei-row">
            <div class="ei-row-main">
              <div class="ei-row-title">
                <span>💥 ${n(l.aName)} × ${n(l.bName)}</span>
                ${l.forcedPit?'<span class="ei-badge-pos ei-badge-dn">疑似受损进站</span>':""}
              </div>
              <div class="ei-row-sub">L${l.lap} · 20s 内位次损失：${n(l.aName)} -${l.aDrop} / ${n(l.bName)} -${l.bDrop}</div>
            </div>
            <button type="button" class="ei-jump" data-jump="${Math.max(0,l.t-2)}">▶ ${jt(l.t)}</button>
          </div>`)].join("");rs.innerHTML=`
        <div class="ei-grid">
          <div class="card">
            <div class="card-head"><h3>⚔️ 宿敌缠斗榜（事件级往复攻防）</h3><span class="pill is-tonal">${(ct.battles||[]).length} 场焦灼对决</span></div>
            <div class="ei-list">${t}</div>
          </div>
          <div class="card">
            <div class="card-head"><h3>👑 精确领跑时长与 P1 易主</h3><span class="pill">${a.length} 次领跑易主</span></div>
            ${i}
            <div class="ei-list">${o}</div>
            ${h}
          </div>
          <div class="card">
            <div class="card-head"><h3>🚀 发车 15 秒火箭榜 vs 首圈末</h3><span class="pill">熄灯 0–15s 实测</span></div>
            <div class="ei-list">${C}</div>
          </div>
          <div class="card">
            <div class="card-head"><h3>🔧 进站净得失与事故连锁</h3><span class="pill">Undercut / 碰撞波及</span></div>
            <div class="ei-list">${A||'<p class="mut" style="font-size:12.5px;">本场无显著进站或碰撞连锁波动。</p>'}</div>
          </div>
        </div>`,rs.querySelectorAll("[data-jump]").forEach(l=>{l.onclick=()=>{os&&os(Number(l.dataset.jump),!0,!0)}})}const Ls=()=>s.querySelectorAll(".g-select.is-open").forEach(t=>t.classList.remove("is-open"));document.addEventListener("click",Ls);const Ts=t=>{if(t.key==="Escape"&&(s.querySelectorAll(".g-select.is-open").forEach(e=>e.classList.remove("is-open")),z&&z.classList.contains("is-fullscreen"))){z.classList.remove("is-fullscreen"),document.documentElement.classList.remove("rp-focus-open"),document.body.style.overflow="";const e=z.querySelector("#rpFocusBtn");e&&(e.textContent="⛶ 专注全屏")}};return document.addEventListener("keydown",Ts),We(),()=>{re&&cancelAnimationFrame(re),Ue&&window.removeEventListener("resize",Ue),document.documentElement.classList.remove("rp-focus-open"),document.body.style.overflow="",document.removeEventListener("click",Ls),document.removeEventListener("keydown",Ts)}}return ue(st,wt)}const an={key:0,class:"wrap"},nn={class:"wrap sec-nav-wrap"},ln={class:"sec-nav","aria-label":"章节导航"},on=["href","onClick"],rn={class:"sn-fab-shell"},cn={key:0,class:"sn-fab-menu",role:"menu","aria-label":"快速跳转章节"},dn={class:"sn-fab-head"},pn={class:"sn-fab-grid"},un=["onClick"],vn=["aria-expanded"],hn={class:"sn-fab-ico","aria-hidden":"true"},mn={class:"sn-fab-lbl"},gn=ga({__name:"ProtoRaceView",props:{payload:{},leagueLabel:{},embedded:{type:Boolean}},setup(s){const st=s,wt=Be(null),kt=Be("sec-results"),it=Be(!1);let T=null;const n=[{id:"sec-results",label:"成绩积分"},{id:"sec-replay",label:"实时重放"},{id:"sec-speed",label:"极速"},{id:"sec-ers",label:"ERS"},{id:"sec-qual",label:"排位"},{id:"sec-overtakes",label:"超车缠斗"},{id:"sec-charts",label:"节奏图表"},{id:"sec-strategy",label:"策略进站"},{id:"sec-telemetry",label:"深度遥测"},{id:"sec-thesis",label:"主线时间"},{id:"sec-takeaways",label:"结论"},{id:"sec-drivers",label:"车手详评"},{id:"sec-compare",label:"对决雷达"}];function Pt(){var lt;return((lt=n.find(N=>N.id===kt.value))==null?void 0:lt.label)||"章节导航"}function Z(lt){var B;const N=(B=wt.value)==null?void 0:B.querySelector("#"+lt);N&&(kt.value=lt,it.value=!1,N.scrollIntoView({behavior:"smooth",block:"start"}))}function Gt(){if(!wt.value)return;const lt=window.scrollY+180;let N=n[0].id;for(const B of n){const _t=wt.value.querySelector("#"+B.id);_t&&_t.getBoundingClientRect().top+window.scrollY<=lt&&(N=B.id)}kt.value=N}async function Jt(){var B,_t,pe,w;if(T==null||T(),T=null,await Va(),!wt.value||!((B=st.payload)!=null&&B.analysis))return;const lt=en((_t=st.payload.record)==null?void 0:_t.track_id);let N="";if(lt)try{const b=await fetch(lt);b.ok&&(N=await b.text())}catch{}try{T=sn(wt.value,st.payload,N,{leagueLabel:st.leagueLabel||((w=(pe=st.payload.record)==null?void 0:pe.league)==null?void 0:w.toUpperCase())||"RINACE"})}catch(b){console.error("[ProtoRaceView]",b)}}return ja(()=>st.payload,()=>{Jt()}),Ia(()=>{Jt(),window.addEventListener("scroll",Gt,{passive:!0})}),Da(()=>{T==null||T(),window.removeEventListener("scroll",Gt)}),(lt,N)=>(V(),K("div",{ref_key:"rootEl",ref:wt,class:"proto-race-root"},[s.embedded?St("",!0):(V(),K("div",an,[...N[3]||(N[3]=[u("section",{id:"hero",class:"hero","aria-label":"赛事概览"},null,-1)])])),u("div",nn,[u("nav",ln,[(V(),K(Te,null,Xe(n,B=>u("a",{key:B.id,href:`#${B.id}`,class:ts(["sn-pill",{"is-active":kt.value===B.id}]),onClick:Oa(_t=>Z(B.id),["prevent"])},O(B.label),11,on)),64))])]),it.value?(V(),K("div",{key:1,class:"sn-fab-backdrop",onClick:N[0]||(N[0]=B=>it.value=!1)})):St("",!0),u("div",rn,[it.value?(V(),K("div",cn,[u("div",dn,[N[4]||(N[4]=u("span",null,"章节导航",-1)),u("button",{type:"button",class:"sn-fab-close","aria-label":"关闭导航",onClick:N[1]||(N[1]=B=>it.value=!1)},"✕")]),u("div",pn,[(V(),K(Te,null,Xe(n,B=>u("button",{key:B.id,type:"button",class:ts(["sn-fab-item",{"is-active":kt.value===B.id}]),onClick:_t=>Z(B.id)},O(B.label),11,un)),64))])])):St("",!0),u("button",{type:"button",class:"sn-fab-btn","aria-expanded":it.value?"true":"false","aria-label":"打开章节导航",onClick:N[2]||(N[2]=B=>it.value=!it.value)},[u("span",hn,O(it.value?"✕":"☰"),1),u("span",mn,O(Pt()),1)],8,vn)]),N[5]||(N[5]=Ga('<div class="wrap"><section id="sec-results" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Results &amp; Championship</span><h2 class="sec-title">正赛成绩与本场积分变化</h2></div><p class="sec-lead">发车位置到最终名次的完整演变、轮胎策略与本场对赛季积分榜的真实冲击，横向并排呈现。</p></div><div class="grid-results"><div class="card" id="resultsCard"></div><div class="card" id="champCard"></div></div></section><section id="sec-replay" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Event-Driven Live Replay · Lights Out to Chequered Flag</span><h2 class="sec-title">基于事件的实时名次演变动画</h2></div><p class="sec-lead">依据每一条毫秒级超车、进站、换胎、最快圈与退赛事件实时还原从熄灯发车到格子旗冲线的完整位置演变。</p></div><div class="card has-rim" id="replayCard"></div></section><section id="sec-speed" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Speed Trap · Interactive Gauge</span><h2 class="sec-title">车手极速仪表盘</h2></div><p class="sec-lead">支持点击右侧榜单或使用仪表盘左右箭头（← / →）切换车手，直观读取直道尾速与全场极速差。</p></div><div class="card has-rim cockpit" id="speedCockpit"></div></section><section id="sec-ers" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Energy Management · ERS Gauge</span><h2 class="sec-title">能量管理（ERS）仪表盘</h2></div><p class="sec-lead">在部署量相当的前提下，回收越多说明能量管理越高效；支持左右切换车手检视单圈峰值与最低余电。</p></div><div class="card cockpit" id="ersCockpit"></div></section><section id="sec-qual" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Qualifying · Sector Gauge</span><h2 class="sec-title">排位赛与分段紫标仪表</h2></div><p class="sec-lead">紫色标注全场最快排位圈与 S1 / S2 / S3 最快计时段，左右切换车手对照与杆位差距。</p></div><div class="card cockpit" id="qualCockpit"></div></section><section id="sec-overtakes" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Overtakes · Rhythm · Combat</span><h2 class="sec-title">超车战、逐圈节奏与缠斗热点</h2></div><p class="sec-lead">有效赛道超车与进站让位严格拆离，左侧仪表可切换检视每位车手的超车 / 被超 / 全场占比。</p></div><div class="card cockpit" id="overtakeCockpit"></div><div id="eventInsightsWrap" style="margin-top:18px;"></div><div class="grid-2" id="legacyCombatGrid" style="margin-top:18px;"><div class="card" id="rhythmCard"></div><div class="card" id="combatCard"></div></div></section><section id="sec-charts" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Charts · Pace · Sectors</span><h2 class="sec-title">比赛进程图表与分段时间节奏</h2></div><p class="sec-lead">位置走势与逐圈圈速共用同一组关注车手开关；下方可按 S1 / S2 / S3 / 均速 / 末段漂移切换仪表。</p></div><div class="card"><div id="chartDriverChips" class="chip-bar"></div><div class="grid-2"><div class="sub-card" id="posChartCard"></div><div class="sub-card" id="paceChartCard"></div></div></div><div class="card cockpit" style="margin-top:18px;" id="paceCockpit"></div></section><section id="sec-strategy" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Strategy · Stint Map · Pit &amp; Penalties</span><h2 class="sec-title">策略分档、轮胎时间轴与进站/车损/判罚</h2></div><p class="sec-lead">保留 png-race-report 完整两层策略口径，配逐圈胎段图与四维拆解。</p></div><div class="card" id="stintMapCard"></div><div class="card" style="margin-top:18px;" id="strategyCard"></div><div class="grid-4" style="margin-top:18px;" id="minedBento"></div></section><section id="sec-telemetry" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Deep Telemetry · Wear · Fuel · Slipstream · Assists</span><h2 class="sec-title">深度遥测：四轮胎损、燃油策略、尾流增益与辅助分布</h2></div><p class="sec-lead">直接从 PnG 逐圈遥测帧挖掘的高阶维度：跨胎段四轮胎损率、逐圈耗油余量、干净空气 vs 尾流极速与辅助配置。</p></div><div class="grid-2"><div class="card" id="tyreWearCard"></div><div class="card" id="fuelCard"></div></div><div class="grid-2" style="margin-top:18px;"><div class="card" id="slipstreamCard"></div><div class="card" id="assistsCard"></div></div></section><section id="sec-thesis" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Thesis · Weather · Race Flow</span><h2 class="sec-title">本场主线、天气约束与正赛时间线</h2></div><p class="sec-lead">三张主线判定卡 + 起步胎/配方分布与逐圈天空色带 + 关键圈里程碑。</p></div><div class="grid-2"><div class="card" id="thesisCard"></div><div class="card" id="weatherCard"></div></div><div class="card" style="margin-top:18px;" id="timelineCard"></div></section><section id="sec-takeaways" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Takeaways · Gauge Carousel</span><h2 class="sec-title">本场核心结论</h2></div><p class="sec-lead">完整保留 png-race-report 引擎输出的全部带证据结论，桌面 3 联 / 移动单卡平滑左右切换。</p></div><div id="takeawaysWrap"></div></section><section id="sec-drivers" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Driver Evaluations · 8-Dim Gauge</span><h2 class="sec-title">车手详评仪表盘（全量车手）</h2></div><p class="sec-lead">左右切换车手查看 8 维综合评分环与完整排位 / 正赛 / ERS 逐段详评，也可一键展开全览。</p></div><div class="card has-rim" id="driverCockpitWrap"></div></section><section id="sec-compare" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Head to Head · 8-Dim Radar</span><h2 class="sec-title">车手对决雷达与七项硬指标</h2></div><p class="sec-lead">任选两位车手或点选本场真实缠斗对决，八维雷达叠加与七项数据并排对比。</p></div><div class="card" id="compareCard"></div></section></div>',1))],512))}}),xn={key:0,class:"wrap"},fn={key:2,class:"wrap r-err"},yn={key:3,class:"wrap ro-shell"},bn={key:0,class:"hero ro-hero"},$n={class:"hero-left"},Sn={class:"eyebrow-row"},wn={key:0,class:"pill mono"},kn={class:"pill mono"},_n={class:"title-row"},Cn={class:"hero-en"},Mn={class:"title-side"},qn={class:"title-zh"},Fn={class:"hero-lead"},En={class:"hero-right"},Ln={class:"stat-pod"},Tn={class:"stat-orb orb-blue"},Bn={class:"stat-pod"},An={class:"stat-orb orb-purple is-wide"},Pn={class:"sec"},Rn={class:"card"},Nn={class:"tbl-wrap"},Hn={class:"rtbl"},zn={key:0},jn={key:1,class:"r"},In={class:"mono"},Dn={key:0,class:"mut"},On={key:1,class:"r mono"},Gn={class:"pill ro-st"},Vn={class:"r mono"},Wn={key:0,class:"card"},Un={class:"card-head"},Yn={class:"pill is-tonal"},Kn={key:0,class:"ro-sum"},Zn={class:"tbl-wrap"},Jn={class:"rtbl"},Qn={class:"mono"},Xn={class:"r mono"},ti={class:"r mono"},ei=ga({__name:"RacePage",props:{seasonKey:{},slug:{},initialPayload:{},embedded:{type:Boolean}},setup(s){const st=s,wt=Wa(),kt=At(()=>wt.value.seasons.find(w=>w.key===st.seasonKey)),it=At(()=>wt.value.races.find(w=>w.slug===st.slug)),T=Be(null),n=At(()=>st.initialPayload??T.value),Pt=Be("");Ua(async()=>{if(!st.initialPayload){T.value=null,Pt.value="";try{T.value=await Ya(st.slug)}catch(w){Pt.value=w instanceof Error?w.message:String(w)}}});const Z=At(()=>{var w;return((w=n.value)==null?void 0:w.record)??null}),Gt=At(()=>{var w;return((w=n.value)==null?void 0:w.analysis)??null}),Jt=At(()=>{var w;return((w=Gt.value)==null?void 0:w.situation)??null}),lt={FINISHED:"完赛",DNF:"退赛",DSQ:"取消资格",DNS:"未发车",DNF_RETIRED:"退赛"},N=At(()=>{var w;return(((w=Z.value)==null?void 0:w.results)??[]).map(b=>({...b,posLabel:b.pos??"—",gridLabel:b.grid!=null?`P${b.grid}`:"—",statusLabel:lt[String(b.status??"")]??b.status??"—",ptsLabel:b.league_points??b.game_points??"—"}))}),B=At(()=>{var w;return(((w=Z.value)==null?void 0:w.results)??[]).some(b=>b.team)}),_t=At(()=>{var w;return(((w=Z.value)==null?void 0:w.results)??[]).some(b=>b.grid!=null)}),pe=At(()=>{var ht,Tt;const w=kt.value;if(w)return[{label:w.leagueName,to:`/${w.league}/`},{label:`${w.seasonName} · ${w.divisionName||"正赛"}`,to:w.seasonPath},{label:((ht=it.value)==null?void 0:ht.track)||st.slug}];const b=wt.value.leagues.find(ue=>{var H;return ue.id===((H=it.value)==null?void 0:H.league)});return[...b?[{label:b.name,to:b.path}]:[],{label:((Tt=it.value)==null?void 0:Tt.track)||st.slug}]});return(w,b)=>{var Lt,ht,Tt,ue,H,ot;return V(),K(Te,null,[s.embedded?St("",!0):(V(),K("div",xn,[ma(Xa,{items:pe.value},null,8,["items"])])),n.value&&Gt.value&&Jt.value?(V(),Ka(gn,{key:1,payload:n.value,"league-label":kt.value?`${kt.value.leagueName} ${kt.value.seasonName}`:((ht=(Lt=Z.value)==null?void 0:Lt.league)==null?void 0:ht.toUpperCase())||"RINACE",embedded:s.embedded},null,8,["payload","league-label","embedded"])):Pt.value?(V(),K("p",fn,O(Pt.value),1)):Z.value&&!Gt.value?(V(),K("div",yn,[s.embedded?St("",!0):(V(),K("section",bn,[u("div",$n,[u("div",Sn,[b[0]||(b[0]=u("span",{class:"pill is-tonal"},"RACE · 官方赛果版",-1)),Z.value.round!=null?(V(),K("span",wn,"ROUND "+O(Z.value.round),1)):St("",!0),u("span",kn,O(Z.value.date),1)]),u("div",_n,[u("h1",Cn,O((Z.value.track_en||Z.value.track||"").toUpperCase()),1),u("div",Mn,[u("span",qn,O(Z.value.track),1),b[1]||(b[1]=u("span",{class:"title-sub mono"},"RESULT ONLY · NO TELEMETRY",-1))])]),u("p",Fn," 本站仅有"+O(((Tt=Z.value.source)==null?void 0:Tt.official)||"官方结算")+"提供的最终成绩，暂无 PnG 遥测归档，因此不展示圈速/轮胎/超车遥测图表。 ",1)]),u("div",En,[u("div",Ln,[u("span",Tn,O(N.value.length),1),b[2]||(b[2]=u("div",{class:"stat-meta"},[u("b",null,"参赛车手"),u("span",null,"官方完赛名单")],-1))]),u("div",Bn,[u("span",An,O(((ue=N.value[0])==null?void 0:ue.name)||"—"),1),b[3]||(b[3]=u("div",{class:"stat-meta"},[u("b",null,"分站冠军"),u("span",null,"P1 WINNER")],-1))])])])),u("section",Pn,[b[9]||(b[9]=u("div",{class:"sec-head"},[u("div",null,[u("span",{class:"sec-eyebrow"},"OFFICIAL RESULT"),u("h2",{class:"sec-title"},"官方正赛成绩")])],-1)),u("div",{class:ts((H=n.value)!=null&&H.championship?"grid-results":"")},[u("div",Rn,[u("div",Nn,[u("table",Hn,[u("thead",null,[u("tr",null,[b[4]||(b[4]=u("th",null,"名次",-1)),b[5]||(b[5]=u("th",null,"车手",-1)),B.value?(V(),K("th",zn,"车队")):St("",!0),_t.value?(V(),K("th",jn,"发车")):St("",!0),b[6]||(b[6]=u("th",null,"状态",-1)),b[7]||(b[7]=u("th",{class:"r"},"积分",-1))])]),u("tbody",null,[(V(!0),K(Te,null,Xe(N.value,k=>(V(),K("tr",{key:k.name},[u("td",In,[u("b",null,O(k.posLabel),1)]),u("td",null,[ma(tn,{name:k.name,color:Za(Qa)(k.team)},null,8,["name","color"])]),B.value?(V(),K("td",Dn,O(k.team||"—"),1)):St("",!0),_t.value?(V(),K("td",On,O(k.gridLabel),1)):St("",!0),u("td",null,[u("span",Gn,O(k.statusLabel),1)]),u("td",Vn,[u("b",null,O(k.ptsLabel),1)])]))),128))])])])]),(ot=n.value)!=null&&ot.championship?(V(),K("div",Wn,[u("div",Un,[u("h3",null,O(n.value.championship.isFinal?"赛季收官积分榜":"本场后积分榜"),1),u("span",Yn,"R"+O(n.value.championship.round),1)]),n.value.championship.summary?(V(),K("p",Kn,O(n.value.championship.summary),1)):St("",!0),u("div",Zn,[u("table",Jn,[b[8]||(b[8]=u("thead",null,[u("tr",null,[u("th",null,"#"),u("th",null,"车手"),u("th",{class:"r"},"变化"),u("th",{class:"r"},"本场"),u("th",{class:"r"},"总分")])],-1)),u("tbody",null,[(V(!0),K(Te,null,Xe(n.value.championship.top.slice(0,12),k=>(V(),K("tr",{key:k.name},[u("td",Qn,O(k.pos),1),u("td",null,[u("b",null,O(k.name),1)]),u("td",{class:ts(["r mono",k.delta>0?"pos-up":k.delta<0?"pos-dn":"mut"])},O(k.delta>0?`+${k.delta}`:k.delta<0?String(k.delta):"—"),3),u("td",Xn,"+"+O(k.gain),1),u("td",ti,[u("b",null,O(k.after),1)])]))),128))])])])])):St("",!0)],2)])])):St("",!0)],64)}}}),ci=Ja(ei,[["__scopeId","data-v-39cefdb8"]]);export{ci as default};
