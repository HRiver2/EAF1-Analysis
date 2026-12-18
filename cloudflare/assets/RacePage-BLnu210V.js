import{d as fa,l as Da,f as Oa,g as Ga,o as V,c as K,b as v,i as wt,F as Te,h as es,k as Va,n as ss,t as O,s as Wa,j as Be,O as Ua,u as Ya,K as Ka,z as Za,a as xa,y as Ja,v as Qa,x as At,_ as Xa}from"./index-BX_MKnpE.js";import{t as tn}from"./teams-BoJAcNT1.js";import{B as en}from"./Breadcrumbs-CM9vwkVP.js";import{D as sn}from"./DriverName-D7zHnSyg.js";import{t as an}from"./trackOutline-DhghOtRo.js";function nn(s,st,kt="",_t={}){if(!s||!st||!st.analysis)return()=>{};const it={"Aston Martin '26":"#229971","Audi '26":"#E11D48","Haas '26":"#94A3B8","Ferrari '26":"#DC2626","Mercedes '26":"#06B6D4","Red Bull Racing '26":"#2563EB","Mclaren '26":"#F97316","McLaren '26":"#F97316","Alpine '26":"#EC4899","Williams '26":"#0284C7",RB:"#6366F1","Cadillac '26":"#CA8A04"},B=H=>it[H]||"#64748B",n=H=>String(H??"").replace(/[&<>"']/g,ot=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[ot]),Pt={Soft:"软胎",Medium:"中性胎",Hard:"硬胎",Inter:"半雨胎",Wet:"全雨胎"},Z={Soft:"S",Medium:"M",Hard:"H",Inter:"I",Wet:"W"},Ot={Clear:"晴","Light Cloud":"少云",Overcast:"阴","Light Rain":"小雨","Heavy Rain":"大雨",Storm:"暴雨"},Zt={"track-limits":"赛道限制","multiple-warnings":"累计警告",collision:"碰撞相关",warning:"警告","illegal-overtake":"非法超车","pit-procedure":"进站程序",other:"其他"},lt={dry:"干地作战",wet:"湿地雨战",mixed:"干湿转换"},N={stop_count:"停站次数与窗口",pit_timing:"进站时机",tyre_life:"轮胎寿命",weather:"天气变化",pure_pace:"纯粹速度"},A=[{key:"pace_score",label:"圈速",w:20,color:"#0EA5E9"},{key:"consistency_score",label:"稳定",w:12,color:"#3B82F6"},{key:"safety_score",label:"安全",w:12,color:"#10B981"},{key:"racecraft_score",label:"缠斗",w:12,color:"#8B5CF6"},{key:"qual_score",label:"排位",w:10,color:"#EC4899"},{key:"pit_score",label:"进站",w:10,color:"#F59E0B"},{key:"tyre_score",label:"胎管",w:12,color:"#14B8A6"},{key:"ers_score",label:"ERS",w:12,color:"#6366F1"}],Ct={"Pit Straight":{x:64,y:80.5,label:"Pit Straight"},"S1 区段":{x:16,y:45,label:"S1"},Hairpin:{x:31.5,y:34,label:"T6 Hairpin"},"S2 区段":{x:58,y:34,label:"S2"},"S3 区段":{x:102,y:39,label:"S3"}};let pe=0;function _({id:H,redFromFrac:ot=-1,ticks:C=[],stops:j=null}){const W=H||`sg${++pe}`,Q=150,X=150,F=118,U=139,mt=135,Gt=270,gt=(dt,pt)=>[Q+dt*Math.cos(pt*Math.PI/180),X+dt*Math.sin(pt*Math.PI/180)],Jt=(dt,pt)=>{const[ee,xt]=gt(F,dt),[se,he]=gt(F,pt),ut=pt-dt>180?1:0;return`M ${ee.toFixed(2)} ${xt.toFixed(2)} A ${F} ${F} 0 ${ut} 1 ${se.toFixed(2)} ${he.toFixed(2)}`},Vt=Jt(mt,mt+Gt),Qt=ot>0?Jt(mt+Gt*ot,mt+Gt):"",Xt=(j||[["0%","#0EA5E9"],["34%","#2563EB"],["66%","#7C5CFF"],["88%","#EC4899"],["100%","#EF445B"]]).map(([dt,pt])=>`<stop offset="${dt}" stop-color="${pt}"/>`).join("");let te="";return C.length&&C.forEach((dt,pt)=>{const ee=mt+pt/Math.max(1,C.length-1)*Gt,[xt,se]=gt(127,ee),[he,ut]=gt(131,ee),[me,Rt]=gt(U,ee);te+=`<line x1="${xt.toFixed(1)}" y1="${se.toFixed(1)}" x2="${he.toFixed(1)}" y2="${ut.toFixed(1)}" stroke="var(--ink-3)" stroke-width="1.6" stroke-linecap="round" opacity=".42"/>`,te+=`<text x="${me.toFixed(1)}" y="${Rt.toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-family="var(--mono)" font-size="10.5" font-weight="600" fill="var(--ink-3)">${n(dt)}</text>`}),`<svg viewBox="0 0 300 300" aria-hidden="true" data-gauge-id="${W}">
      <defs>
        <linearGradient id="${W}grad" gradientUnits="userSpaceOnUse" x1="56" y1="244" x2="244" y2="244">${Xt}</linearGradient>
      </defs>
      <path d="${Vt}" fill="none" stroke="var(--track-off)" stroke-width="13" stroke-linecap="round" pathLength="100"/>
      ${Qt?`<path d="${Qt}" fill="none" stroke="color-mix(in srgb, #EF445B 24%, var(--track-off))" stroke-width="13" stroke-linecap="round"/>`:""}
      <path class="g-arc-fill" d="${Vt}" fill="none" stroke="url(#${W}grad)" stroke-width="13" stroke-linecap="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/>
      ${te}
      <g class="g-ptr-wrap" style="transform:rotate(-135deg)">
        <circle cx="150" cy="48" r="4.8" fill="var(--ui)"/>
      </g>
    </svg>`}const b=new WeakMap;function Et(H,ot,C,j,W){const Q=Math.max(.02,Math.min(1,ot)),X=H.querySelector(".g-arc-fill"),F=H.querySelector(".g-ptr-wrap");if(X&&(X.style.strokeDashoffset=(100-Q*100).toFixed(2)),F&&(F.style.transform=`rotate(${(-135+Q*270).toFixed(2)}deg)`),C&&typeof j=="number"&&!Number.isNaN(j)){const U=b.get(C);U!=null&&U.raf&&cancelAnimationFrame(U.raf);const mt=(U==null?void 0:U.val)??j;if(window.matchMedia("(prefers-reduced-motion: reduce)").matches||Math.abs(j-mt)<1e-4){C.textContent=W(j),b.set(C,{val:j,raf:0});return}const gt=performance.now(),Jt=420,Vt=ve=>{const Xt=Math.min(1,(ve-gt)/Jt),te=1-Math.pow(1-Xt,3),dt=mt+(j-mt)*te;if(C.textContent=W(dt),Xt<1){const pt=requestAnimationFrame(Vt);b.set(C,{val:dt,raf:pt})}else C.textContent=W(j),b.set(C,{val:j,raf:0})},Qt=requestAnimationFrame(Vt);b.set(C,{val:mt,raf:Qt})}else C&&W&&(C.textContent=W(j))}function ht(H){H&&(H.classList.remove("g-swap-anim"),H.offsetWidth,H.classList.add("g-swap-anim"))}function Lt(H){if(H==null)return"—";const ot=Math.floor(H/60),C=(H-ot*60).toFixed(3).padStart(6,"0");return`${ot}:${C}`}function ue(H,ot){var As,Ps,Rs,Ns,Hs,zs,js,Is,Ds,Os,Gs,Vs,Ws,Us,Ys,Ks,Zs,Js,Qs,Xs,ta;const C=H.record,j=H.analysis,W=j.session,Q=j.overall,X=j.situation,F=j.drivers,U=H.championship,mt=new Map(F.map(t=>[t.name,t])),Gt=(W.track_en||"LUSAIL").replace(/losail/i,"LUSAIL").toUpperCase(),gt=/LUSAIL|LOSAIL|QATAR/i.test(Gt),Jt=(ot||"").match(/viewBox="([^"]+)"/i),Vt=Jt?Jt[1]:"0 0 121 85",Qt=(ot||"").match(/<svg[^>]*>([\s\S]*?)<\/svg>/i),ve=Qt?Qt[1].replace(/fill="(?!none|url\()[^"]+"/gi,'fill="currentColor"').replace(/stroke="(?!none|url\()[^"]+"/gi,'stroke="currentColor"'):"",Xt=ve.replace(/fill="currentColor"/g,'fill="url(#heroTrackGrad)"'),te=C.results.slice(0,3).map((t,e)=>`
      <div class="pod-chip">
        <span class="pod-rank ${e===0?"p1":""}">P${t.pos}</span>
        <div class="pod-info">
          <b class="drv-id">${n(t.name)}</b>
          <span>${n(t.team||"")}</span>
        </div>
        <span class="pod-pts">${t.league_points??t.game_points??0} PTS</span>
      </div>`).join(""),dt=Object.entries(Q.penalty_causes||{}).sort((t,e)=>e[1]-t[1]).slice(0,2).map(([t,e])=>`${Zt[t]||t} ${e}`).join(" · "),pt=s.querySelector("#hero");pt&&(pt.innerHTML=`
      ${Xt?`<div class="hero-bg-track" aria-hidden="true"><svg viewBox="${Vt}" fill="none"><defs><linearGradient id="heroTrackGrad" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stop-color="#0EA5E9"/><stop offset="36%" stop-color="#3B82F6"/><stop offset="70%" stop-color="#8B5CF6"/><stop offset="100%" stop-color="#EC4899"/></linearGradient></defs>${Xt}</svg></div>`:""}
      <div>
        <div class="eyebrow-row">
          <span class="pill is-tonal">${n(_t.leagueLabel||"RINACE")} · ROUND ${C.round??"—"}</span>
          <span class="pill">${n(W.date)}</span>
          <span class="pill">${W.field_size} 车 · ${W.total_laps} 圈</span>
          <span class="pill">气温 ${W.air_temp}°C / 地温 ${W.track_temp}°C</span>
        </div>
        <div class="hero-h1-row">
          <h1 class="hero-h1">${n(Gt)}</h1>
          <span class="hero-cn">${n(W.track)} · 正赛深度分析</span>
        </div>
        <p class="hero-lead">${n(X.thesis.headline)} — ${n(X.thesis.focus)}</p>
        <div class="podium-strip">${te}</div>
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
          <div class="stat-orb is-wide orb-purple">${n(((As=Q.fastest_lap)==null?void 0:As.time)||"—")}</div>
          <div class="stat-orb-meta"><b>全场最快圈</b><span class="drv-id" style="font-size:12px;">${n(((Ps=Q.fastest_lap)==null?void 0:Ps.name)||"")}</span></div>
        </div>
      </div>`);const ee=C.results.map(t=>{var m;const e=mt.get(t.name),a=t.grid!=null&&!t.dnf?t.grid-t.pos:null,d=a==null?'<span class="mut">—</span>':a>0?`<span class="up">+${a}</span>`:a<0?`<span class="dn">${a}</span>`:'<span class="mut">0</span>',l=((e==null?void 0:e.stints_visual)||[]).map(c=>`<span class="tyre tyre-${Z[c]||"H"}">${Z[c]||c[0]}</span>`).join(" "),r=((m=Q.fastest_lap)==null?void 0:m.name)===t.name;return`<tr>
        <td><span class="pos-chip">P${t.pos}</span></td>
        <td><span style="display:inline-flex;align-items:center;gap:7px;"><i class="tdot" style="background:${B(t.team)}"></i><span class="drv-id">${n(t.name)}</span></span></td>
        <td class="mut">${n(t.team||"—")}</td>
        <td class="r mono">P${t.grid??"—"}</td>
        <td class="r mono">${d}</td>
        <td>${l||'<span class="mut">—</span>'}</td>
        <td class="r mono ${r?"fl-txt":""}">${n(t.best||"—")}</td>
        <td class="r mono"><b>${t.league_points??t.game_points??0}</b></td>
      </tr>`}).join("");if(s.querySelector("#resultsCard").innerHTML=`
      <h3 class="card-h">正赛成绩总表（16 位车手）<span class="pill">按官方赛后积分</span></h3>
      <div class="tbl-wrap"><table class="rtbl">
        <thead><tr><th>名次</th><th>车手</th><th>车队</th><th class="r">发车</th><th class="r">进位</th><th>轮胎策略</th><th class="r">最快圈</th><th class="r">积分</th></tr></thead>
        <tbody>${ee}</tbody>
      </table></div>`,U){const t=typeof U.leader=="object"?(Rs=U.leader)==null?void 0:Rs.name:U.leader,e=U.top||[],a=U.isFinal?0:Math.max(0,(U.roundCount||0)-(U.round||0)),d=Math.max(...((Ns=H.pointsRule)==null?void 0:Ns.table)||[25]),l=a*d,r=c=>{var o,$,x;const p=e[c];return p?c===0&&(a===0||p.after-(((o=e[1])==null?void 0:o.after)??0)>l)?{cls:"gold",label:a===0?"总冠军":"锁定总冠军"}:c===1&&(a===0||e[0].after-p.after>l&&p.after-((($=e[2])==null?void 0:$.after)??0)>l)?{cls:"silver",label:a===0?"总亚军":"锁定总亚军"}:c===2&&(a===0||e[1].after-p.after>l&&p.after-(((x=e[3])==null?void 0:x.after)??0)>l)?{cls:"bronze",label:a===0?"总季军":"锁定总季军"}:null:null},m=e.slice(0,10).map((c,p)=>{const o=c.delta||0,$=o>0?`<span class="up">▲${o}</span>`:o<0?`<span class="dn">▼${Math.abs(o)}</span>`:'<span class="mut">—</span>',x=r(p),k=x?`<span class="pos-medal clinch-${x.cls}" title="${x.label}">P${c.pos}</span>`:`<span class="pos-chip">P${c.pos}</span>`;return`<tr class="${x?`is-clinch-${x.cls}`:""}"${x?` title="${x.label}"`:""}>
          <td>${k}</td>
          <td><span class="drv-id">${n(c.name)}</span></td>
          <td class="r mono">${$}</td>
          <td class="r mono">${c.gain?`<span class="up">+${c.gain}</span>`:'<span class="mut">0</span>'}</td>
          <td class="r mono"><b>${c.after}</b></td>
        </tr>`}).join("");s.querySelector("#champCard").innerHTML=`
        <h3 class="card-h">赛季积分榜变化 <span class="pill is-tonal">R${U.round} / ${U.roundCount}${a>0?` · 余 ${a} 站`:" · 已收官"}</span></h3>
        <div class="grid-2" style="gap:10px;margin-bottom:14px;">
          <div class="sub-card">
            <span class="mut" style="font-size:11.5px;">榜首领跑</span>
            <div style="margin-top:4px;"><span class="drv-id" style="font-size:17px;">${n(t)}</span></div>
            <div class="mono mut" style="font-size:12px;margin-top:4px;">领先第 2 名 ${U.gap} 分（剩余上限 ${l} 分）</div>
          </div>
          <div class="sub-card">
            <span class="mut" style="font-size:11.5px;">本场格局</span>
            <div style="font-size:13px;line-height:1.5;margin-top:4px;">${n(U.summary||"")}</div>
          </div>
        </div>
        <div class="tbl-wrap"><table class="rtbl">
          <thead><tr><th>位次</th><th>车手</th><th class="r">变动</th><th class="r">本场</th><th class="r">总分</th></tr></thead>
          <tbody>${m}</tbody>
        </table></div>`}else{const t=s.querySelector("#champCard");t&&(t.style.display="none");const e=s.querySelector(".grid-results");e&&(e.style.gridTemplateColumns="1fr")}const xt=[...F].filter(t=>(t.top_speed||0)>0).sort((t,e)=>e.top_speed-t.top_speed),se=((Hs=xt[0])==null?void 0:Hs.top_speed)||355,he=Math.min(...xt.map(t=>t.top_speed));let ut=0;s.querySelector("#speedCockpit").innerHTML=`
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
          ${_({id:"spdG",redFromFrac:.81,ticks:["280","300","320","340","360"]})}
          <div class="g-center">
            <span class="g-tag" id="spdTag"></span>
            <strong class="g-val" id="spdVal"></strong>
            <span class="g-unit">KM/H · TOP SPEED</span>
            <span class="g-sub" id="spdCtx"></span>
          </div>
        </div>
        <div class="g-metrics">
          <div class="g-m"><b>${se.toFixed(1)}</b><span>全场极速</span></div>
          <div class="g-m"><b id="spdDiff"></b><span>距榜首差</span></div>
          <div class="g-m"><b id="spdOv"></b><span>有效超车</span></div>
        </div>
      </div>
      <div>
        <h3 class="card-h">全场 ${xt.length} 位车手极速排行 <span class="pill">点击任意车手平滑切换仪表</span></h3>
        <div class="rank-grid-2" id="spdList">
          ${xt.map((t,e)=>{const a=Math.max(12,(t.top_speed-(he-6))/(se-(he-6))*100);return`<button type="button" class="rank-row" data-sidx="${e}">
              <span class="rank-num">${e+1}</span>
              <span class="rank-name"><i class="tdot" style="background:${B(t.team)}"></i><span class="drv-id">${n(t.name)}</span></span>
              <span class="bar-track"><span class="bar-fill" style="width:${a.toFixed(1)}%"></span></span>
              <span class="rank-val">${t.top_speed.toFixed(1)} <span class="mut" style="font-weight:500;font-size:10.5px;">km/h</span></span>
            </button>`}).join("")}
        </div>
      </div>`;function me(t=!0){const e=xt[ut],a=Math.max(.05,Math.min(1,(e.top_speed-280)/80)),d=(e.top_speed-se).toFixed(1);s.querySelector("#spdDot").style.background=B(e.team),s.querySelector("#spdName").textContent=e.name,s.querySelector("#spdSub").textContent=`SPEED TRAP #${ut+1} / ${xt.length} · ${e.team||""}`,s.querySelector("#spdTag").textContent=ut===0?"SPEED KING":`${d} KM/H`,s.querySelector("#spdCtx").textContent=`完赛 P${e.finish} · 排位 P${e.qual_pos??"—"}`,s.querySelector("#spdDiff").textContent=ut===0?"0.0":d,s.querySelector("#spdOv").textContent=`${e.ov_made??0} 次`,t&&ht(s.querySelector("#spdWho")),Et(s.querySelector("#spdGaugeBox"),a,s.querySelector("#spdVal"),e.top_speed,l=>l.toFixed(1)),document.querySelectorAll("#spdList [data-sidx]").forEach(l=>l.classList.toggle("is-active",Number(l.dataset.sidx)===ut))}s.querySelector("#spdPrev").onclick=()=>{ut=(ut-1+xt.length)%xt.length,me(!0)},s.querySelector("#spdNext").onclick=()=>{ut=(ut+1)%xt.length,me(!0)},document.querySelectorAll("#spdList [data-sidx]").forEach(t=>{t.onclick=()=>{ut=Number(t.dataset.sidx),me(!0)}}),me(!1);const Rt=((zs=X.ers)==null?void 0:zs.rows)||[];let Wt=0;if(Rt.length){let t=function(e=!0){const a=Rt[Wt],d=a.eff!=null?a.eff*100:0,l=Math.max(.05,Math.min(1,(d-60)/45));s.querySelector("#ersDot").style.background=B(a.team),s.querySelector("#ersName").textContent=a.name,s.querySelector("#ersSub").textContent=`ERS #${Wt+1} / ${Rt.length} · 效率第 ${a.eff_rank??"—"} 名`,s.querySelector("#ersTag").textContent=a.eff_verdict||"ERS",s.querySelector("#ersCtx").textContent=`净耗 ${a.net>0?"+":""}${a.net.toFixed(1)} MJ · 枯竭 ${a.depleted_laps} 圈`,s.querySelector("#ersDep").textContent=`${a.deploy.toFixed(1)} MJ`,s.querySelector("#ersHar").textContent=`${a.harvest.toFixed(1)} MJ`,s.querySelector("#ersMin").textContent=`${a.min_store_mj.toFixed(2)} MJ`,e&&ht(s.querySelector("#ersWho")),Et(s.querySelector("#ersGaugeBox"),l,s.querySelector("#ersVal"),d,r=>`${r.toFixed(1)}%`),document.querySelectorAll("#ersTbody [data-eidx]").forEach(r=>r.classList.toggle("is-active",Number(r.dataset.eidx)===Wt))};s.querySelector("#ersCockpit").innerHTML=`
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
            ${_({id:"ersG",ticks:["60%","72%","84%","96%","105%"],stops:[["0%","#F59E0B"],["40%","#0EA5E9"],["75%","#3B82F6"],["100%","#10B981"]]})}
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
        </div>`,s.querySelector("#ersPrev").onclick=()=>{Wt=(Wt-1+Rt.length)%Rt.length,t(!0)},s.querySelector("#ersNext").onclick=()=>{Wt=(Wt+1)%Rt.length,t(!0)},document.querySelectorAll("#ersTbody [data-eidx]").forEach(e=>{e.onclick=()=>{Wt=Number(e.dataset.eidx),t(!0)}}),t(!1)}const Nt=[...F].filter(t=>t.qual_pos!=null).sort((t,e)=>t.qual_pos-e.qual_pos),Ae=Math.min(...Nt.map(t=>t.qual_best_ms||9e9)),Pe=Math.max(1.6,...Nt.map(t=>t.qual_best_ms?(t.qual_best_ms-Ae)/1e3:0)),Re=[0,1,2].map(t=>Math.min(...Nt.map(e=>{var a;return((a=e.qual_sector_bests_ms)==null?void 0:a[`sector-${t+1}`])||9e9})));let ae=0;if(Nt.length){let t=function(e=!0){var r;const a=Nt[ae],d=a.qual_best_ms?(a.qual_best_ms-Ae)/1e3:Pe,l=Math.max(.06,Math.min(1,1-d/(Pe*1.05)));s.querySelector("#qDot").style.background=B(a.team),s.querySelector("#qName").textContent=a.name,s.querySelector("#qSub").textContent=`QUAL P${a.qual_pos} · 正赛完赛 P${a.finish}`,s.querySelector("#qTag").textContent=d===0?"POLE POSITION":`+${d.toFixed(3)}s`,s.querySelector("#qCtx").textContent=`排位分 ${((r=a.qual_score)==null?void 0:r.toFixed(1))??"—"} · 有效圈 ${a.qual_valid_laps??"—"}`,s.querySelector("#qSectors").innerHTML=[1,2,3].map(m=>{var $,x;const c=($=a.qual_sector_bests_ms)==null?void 0:$[`sector-${m}`],p=((x=a.qual_sector_bests)==null?void 0:x[`sector-${m}`])||"—",o=c&&c===Re[m-1];return`<div class="g-m"><b class="${o?"fl-txt":""}">${n(p)}</b><span>S${m}${o?" · 紫标":""}</span></div>`}).join(""),e&&ht(s.querySelector("#qWho")),Et(s.querySelector("#qGaugeBox"),l,s.querySelector("#qVal"),a.qual_best_ms?a.qual_best_ms/1e3:null,m=>m?Lt(m):"—"),document.querySelectorAll("#qTbody [data-qidx]").forEach(m=>m.classList.toggle("is-active",Number(m.dataset.qidx)===ae))};s.querySelector("#qualCockpit").innerHTML=`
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
            ${_({id:"qualG",ticks:[`+${Pe.toFixed(1)}s`,`+${(Pe*.5).toFixed(1)}s`,"POLE"]})}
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
              ${Nt.map((e,a)=>{var p,o,$,x,k,T;const d=e.qual_best_ms?(e.qual_best_ms-Ae)/1e3:null,l=e.qual_best_ms===Ae,r=((p=e.qual_sector_bests_ms)==null?void 0:p["sector-1"])===Re[0],m=((o=e.qual_sector_bests_ms)==null?void 0:o["sector-2"])===Re[1],c=(($=e.qual_sector_bests_ms)==null?void 0:$["sector-3"])===Re[2];return`<tr class="is-click" data-qidx="${a}">
                  <td><b class="mono">P${e.qual_pos}</b></td>
                  <td><span style="display:inline-flex;align-items:center;gap:6px;"><i class="tdot" style="background:${B(e.team)}"></i><span class="drv-id">${n(e.name)}</span></span></td>
                  <td class="r mono ${l?"fl-txt":""}">${n(e.qual_best_str||"—")}</td>
                  <td class="r mono mut">${d==null?"—":d===0?"POLE":`+${d.toFixed(3)}s`}</td>
                  <td class="r mono ${r?"fl-txt":""}">${n(((x=e.qual_sector_bests)==null?void 0:x["sector-1"])||"—")}</td>
                  <td class="r mono ${m?"fl-txt":""}">${n(((k=e.qual_sector_bests)==null?void 0:k["sector-2"])||"—")}</td>
                  <td class="r mono ${c?"fl-txt":""}">${n(((T=e.qual_sector_bests)==null?void 0:T["sector-3"])||"—")}</td>
                </tr>`}).join("")}
            </tbody>
          </table></div>
        </div>`,s.querySelector("#qPrev").onclick=()=>{ae=(ae-1+Nt.length)%Nt.length,t(!0)},s.querySelector("#qNext").onclick=()=>{ae=(ae+1)%Nt.length,t(!0)},document.querySelectorAll("#qTbody [data-qidx]").forEach(e=>{e.onclick=()=>{ae=Number(e.dataset.qidx),t(!0)}}),t(!1)}const ne=[...F].filter(t=>(t.ov_made||0)>0).sort((t,e)=>e.ov_made-t.ov_made),Ne=((js=ne[0])==null?void 0:js.ov_made)||1;let Ht=0;s.querySelector("#overtakeCockpit").innerHTML=`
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
          ${_({id:"ovG",ticks:["0",String(Math.round(Ne*.5)),String(Ne)]})}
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
          ${ne.map((t,e)=>`
            <button type="button" class="rank-row" data-oidx="${e}">
              <span class="rank-num">${e+1}</span>
              <span class="rank-name"><i class="tdot" style="background:${B(t.team)}"></i><span class="drv-id">${n(t.name)}</span></span>
              <span class="bar-track"><span class="bar-fill" style="width:${(t.ov_made/Ne*100).toFixed(1)}%"></span></span>
              <span class="rank-val">${t.ov_made} <span class="mut" style="font-size:10.5px;">/ 被超 ${t.ov_lost??0}</span></span>
            </button>`).join("")}
        </div>
      </div>`;function He(t=!0){const e=ne[Ht],a=Q.total_overtakes?Math.round(e.ov_made/Q.total_overtakes*100):0,d=(e.ov_made||0)-(e.ov_lost||0),l=Math.max(.06,e.ov_made/Ne);s.querySelector("#ovDot").style.background=B(e.team),s.querySelector("#ovName").textContent=e.name,s.querySelector("#ovSub").textContent=`OVERTAKE #${Ht+1} / ${ne.length} · 占全场 ${a}%`,s.querySelector("#ovTag").textContent=Ht===0?"超车王":`净 ${d>=0?"+":""}${d}`,s.querySelector("#ovCtx").textContent=`被超 ${e.ov_lost??0} 次 · 缠斗分 ${e.racecraft_score??"—"}`,t&&ht(s.querySelector("#ovWho")),Et(s.querySelector("#ovGaugeBox"),l,s.querySelector("#ovVal"),e.ov_made,r=>String(Math.round(r))),document.querySelectorAll("#ovList [data-oidx]").forEach(r=>r.classList.toggle("is-active",Number(r.dataset.oidx)===Ht))}s.querySelector("#ovPrev").onclick=()=>{Ht=(Ht-1+ne.length)%ne.length,He(!0)},s.querySelector("#ovNext").onclick=()=>{Ht=(Ht+1)%ne.length,He(!0)},document.querySelectorAll("#ovList [data-oidx]").forEach(t=>{t.onclick=()=>{Ht=Number(t.dataset.oidx),He(!0)}}),He(!1);const we=((Is=X.timeline)==null?void 0:Is.per_lap)||[];if(we.length){const m=Math.max(10,...we.map(o=>Math.max(o.overtake||0,o.collision||0))),c=516/we.length;let p="";we.forEach((o,$)=>{const x=32+$*c,k=(o.overtake||0)/m*179,T=(o.collision||0)/m*179;p+=`<rect x="${(x+2).toFixed(1)}" y="${(197-k).toFixed(1)}" width="${Math.max(4,c*.44).toFixed(1)}" height="${k.toFixed(1)}" rx="3" fill="#3B82F6"/>`,p+=`<rect x="${(x+c*.5).toFixed(1)}" y="${(197-T).toFixed(1)}" width="${Math.max(4,c*.38).toFixed(1)}" height="${T.toFixed(1)}" rx="3" fill="#F43F5E"/>`,($%2===0||$===we.length-1)&&(p+=`<text x="${(x+c/2).toFixed(1)}" y="215" text-anchor="middle" font-family="var(--mono)" font-size="10.5" fill="var(--ink-3)">L${o.lap}</text>`)}),s.querySelector("#rhythmCard").innerHTML=`
        <h3 class="card-h">逐圈超车与碰撞节奏 <span class="pill">蓝 = 超车 · 粉 = 碰撞</span></h3>
        <div class="chart-box"><svg viewBox="0 0 560 225">${p}</svg></div>
        <div class="grid-2" style="gap:8px;margin-top:12px;">
          ${(((Ds=X.combat)==null?void 0:Ds.rivalry)||[]).slice(0,6).map(o=>`
            <div class="sub-card" style="padding:9px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <span class="drv-id" style="font-size:12.5px;">${n(o.a)} <span class="mut">↔</span> ${n(o.b)}</span>
              <span class="pill is-tonal" style="height:22px;font-size:11px;">${o.n} 次</span>
            </div>`).join("")}
        </div>`}const ze=j.overtake_zones||[],je=ze.slice(0,8),Ss=Math.max(1,...je.map(t=>t.count||0));let Ie=0;const ge=["#2563EB","#0EA5E9","#8B5CF6","#EC4899","#F59E0B","#10B981","#F97316","#6366F1"];function ws(){const t=gt?je.map((p,o)=>{const $=Ct[p.zone]||{x:60,y:42,label:p.zone},x=ge[o%ge.length],k=4.2+Math.sqrt((p.count||1)/Ss)*5.2,T=o===Ie;return`<g class="zone-pin ${T?"is-active":""}" data-zidx="${o}">
          <circle cx="${$.x}" cy="${$.y}" r="${(k+(T?4.5:2.5)).toFixed(1)}" fill="${x}" opacity="${T?.3:.16}"/>
          <circle cx="${$.x}" cy="${$.y}" r="${k.toFixed(1)}" fill="${x}" stroke="var(--surface)" stroke-width="1.4"/>
          <text x="${$.x}" y="${$.y}" text-anchor="middle" dominant-baseline="central" font-family="var(--mono)" font-size="4.6" font-weight="700" fill="#FFFFFF">${p.count}</text>
        </g>`}).join(""):"",e=je.map((p,o)=>`
        <button type="button" class="zone-list-btn ${o===Ie?"is-active":""}" data-zidx="${o}">
          <span style="display:inline-flex;align-items:center;gap:6px;font-size:12.5px;font-weight:600;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
            <i class="tdot" style="background:${ge[o%ge.length]};flex:none;"></i>${n(p.zone)}${p.sector?` <small class="mut mono">${n(p.sector)}</small>`:""}
          </span>
          <span class="bar-track"><span class="bar-fill" style="width:${(p.count/Ss*100).toFixed(1)}%;background:${ge[o%ge.length]}"></span></span>
          <span class="mono r" style="font-size:12px;font-weight:700;">${p.count}次</span>
        </button>`).join(""),a=je[Ie],d=gt?"-6 -4 133 96":Vt,l={S1:0,S2:0,S3:0};ze.forEach(p=>{(p.sector==="S1"||p.sector==="S2"||p.sector==="S3")&&(l[p.sector]+=p.count||0)});const r=l.S1+l.S2+l.S3>0,m=!gt&&r?`<div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin-top:10px;">
             <span class="pill" style="height:24px;font-size:11px;"><i class="tdot" style="background:#2563EB;"></i>S1 · ${l.S1} 次</span>
             <span class="pill" style="height:24px;font-size:11px;"><i class="tdot" style="background:#8B5CF6;"></i>S2 · ${l.S2} 次</span>
             <span class="pill" style="height:24px;font-size:11px;"><i class="tdot" style="background:#EC4899;"></i>S3 · ${l.S3} 次</span>
           </div>`:"",c=ve?`<svg id="combatMapSvg" viewBox="${d}" preserveAspectRatio="xMidYMid meet" fill="none">
             <g class="track-base-g" style="color:var(--ink-3);opacity:.52;">${ve}</g>
             ${gt?`<g class="zone-pins-g">${t}</g>`:""}
           </svg>`:'<div class="mut mono" style="padding:28px 0;text-align:center;font-size:12px;">暂无赛道矢量图</div>';s.querySelector("#combatCard").innerHTML=`
        <h3 class="card-h">2D 赛道与超车区段分布 <span class="pill is-tonal">${n(a?`${a.zone} · ${a.count} 次`:W.track||"赛道")}${ze.length>8?` · Top 8/${ze.length}`:""}</span></h3>
        <div class="zone-map-grid">
          <div class="zone-map-box">
            ${c}
            ${m}
            <div class="mut mono" style="font-size:11px;text-align:center;margin-top:8px;">${gt?"点按赛道圆标或右侧区段高亮对应弯道（顺时针）":`${n(W.track||"")} 赛道轮廓 · 右侧按真实遥测区段统计超车分布`}</div>
          </div>
          <div style="display:grid;gap:5px;">${e||'<p class="mut" style="font-size:12.5px;">本场暂无分区段超车统计。</p>'}</div>
        </div>`,s.querySelectorAll("#combatCard [data-zidx]").forEach(p=>{p.onclick=()=>{Ie=Number(p.dataset.zidx),ws()}})}ws();const zt=new Set(F.slice(0,6).map(t=>t.index)),Ut=W.total_laps||20;function ks(){s.querySelector("#chartDriverChips").innerHTML=F.map(h=>`
        <button type="button" class="chip-btn ${zt.has(h.index)?"is-active":""}" data-cidx="${h.index}">
          <i class="tdot" style="background:${B(h.team)}"></i>P${h.finish} <span class="drv-id">${n(h.name)}</span>
        </button>`).join(""),document.querySelectorAll("#chartDriverChips [data-cidx]").forEach(h=>{h.onclick=()=>{const y=Number(h.dataset.cidx);zt.has(y)&&zt.size>1?zt.delete(y):zt.add(y),ks()}});const t=560,e=264,a=34,d=16,l=16,r=28,m=j.position_history||{},c=h=>a+h/Math.max(1,Ut)*(t-a-d),p=h=>l+(h-1)/Math.max(1,F.length-1)*(e-l-r);let o="";for(const h of[1,4,8,12,16]){const y=p(h);o+=`<line x1="${a}" y1="${y.toFixed(1)}" x2="${t-d}" y2="${y.toFixed(1)}" stroke="var(--track-off)" stroke-width="1"/>`,o+=`<text x="${a-6}" y="${y.toFixed(1)}" text-anchor="end" dominant-baseline="central" font-family="var(--mono)" font-size="10.5" fill="var(--ink-3)">P${h}</text>`}for(const h of[0,5,10,15,Ut])o+=`<text x="${c(h).toFixed(1)}" y="${e-8}" text-anchor="middle" font-family="var(--mono)" font-size="10.5" fill="var(--ink-3)">${h===0?"Grid":"L"+h}</text>`;let $="";F.forEach(h=>{const y=m[h.name]||m[String(h.index)]||[];if(!y.length)return;const S=zt.has(h.index),I=y.map(at=>{const It=at["lap-number"]??at.lap??0,Me=at.position??at.pos??16;return`${c(It).toFixed(1)},${p(Me).toFixed(1)}`}).join(" ");$+=`<polyline fill="none" points="${I}" stroke="${S?B(h.team):"var(--track-off)"}" stroke-width="${S?2.6:1}" opacity="${S?.95:.4}" stroke-linejoin="round" stroke-linecap="round"/>`}),s.querySelector("#posChartCard").innerHTML=`
        <h4 class="card-h" style="margin-bottom:8px;">逐圈位置走势（Grid → L${Ut}）<span class="mut" style="font-size:11.5px;">已选 ${zt.size} 人</span></h4>
        <div class="chart-box"><svg viewBox="0 0 ${t} ${e}">${o}${$}</svg></div>`;const x=j.curves||{},k=[];F.forEach(h=>{if(!zt.has(h.index))return;(x[String(h.index)]||[]).forEach(S=>{const I=S!=null&&S.ms?S.ms/1e3:null;I&&I>75&&I<105&&k.push(I)})});const T=Math.max(82,Math.floor((k.length?Math.min(...k):84)-.5)),i=Math.min(96,Math.ceil((k.length?Math.max(...k):92)+.5)),R=h=>a+(h-1)/Math.max(1,Ut-1)*(t-a-d),tt=h=>l+(h-T)/Math.max(1,i-T)*(e-l-r);let D="";for(let h=0;h<=4;h++){const y=T+h/4*(i-T),S=tt(y);D+=`<line x1="${a}" y1="${S.toFixed(1)}" x2="${t-d}" y2="${S.toFixed(1)}" stroke="var(--track-off)" stroke-width="1"/>`,D+=`<text x="${a-4}" y="${S.toFixed(1)}" text-anchor="end" dominant-baseline="central" font-family="var(--mono)" font-size="10.5" fill="var(--ink-3)">${y.toFixed(1)}</text>`}for(const h of[1,5,10,15,Ut])D+=`<text x="${R(h).toFixed(1)}" y="${e-8}" text-anchor="middle" font-family="var(--mono)" font-size="10.5" fill="var(--ink-3)">L${h}</text>`;const et=tt(Math.min(i,Math.max(T,X.thesis.field_median_pace||86)));D+=`<line x1="${a}" y1="${et.toFixed(1)}" x2="${t-d}" y2="${et.toFixed(1)}" stroke="var(--ui)" stroke-width="1.2" stroke-dasharray="4 4" opacity=".55"/>`;let E="";F.forEach(h=>{if(!zt.has(h.index))return;const y=x[String(h.index)]||[],S=[];y.forEach(I=>{const at=I!=null&&I.ms?I.ms/1e3:null;at&&at>=T-1&&at<=i+4&&S.push(`${R(I.lap).toFixed(1)},${tt(Math.min(i,Math.max(T,at))).toFixed(1)}`)}),S.length>1&&(E+=`<polyline fill="none" points="${S.join(" ")}" stroke="${B(h.team)}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>`)}),s.querySelector("#paceChartCard").innerHTML=`
        <h4 class="card-h" style="margin-bottom:8px;">逐圈单圈耗时（秒 · 虚线 = 全场中位 ${X.thesis.field_median_pace}s）</h4>
        <div class="chart-box"><svg viewBox="0 0 ${t} ${e}">${D}${E}</svg></div>`}ks();const as=[{key:"pace_avg",label:"正赛均速",get:t=>t.pace_avg,fmt:t=>Lt(t),lowerBetter:!0,unit:"AVG PACE"},{key:"s1",label:"S1 平均段",get:t=>{var e,a;return(a=(e=t.race_sectors)==null?void 0:e.avg)!=null&&a[0]?t.race_sectors.avg[0]/1e3:null},fmt:t=>t.toFixed(3)+"s",lowerBetter:!0,unit:"SECTOR 1 AVG"},{key:"s2",label:"S2 平均段",get:t=>{var e,a;return(a=(e=t.race_sectors)==null?void 0:e.avg)!=null&&a[1]?t.race_sectors.avg[1]/1e3:null},fmt:t=>t.toFixed(3)+"s",lowerBetter:!0,unit:"SECTOR 2 AVG"},{key:"s3",label:"S3 平均段",get:t=>{var e,a;return(a=(e=t.race_sectors)==null?void 0:e.avg)!=null&&a[2]?t.race_sectors.avg[2]/1e3:null},fmt:t=>t.toFixed(3)+"s",lowerBetter:!0,unit:"SECTOR 3 AVG"},{key:"drift",label:"末段漂移 Drift",get:t=>t.drift,fmt:t=>`${t>0?"+":""}${t.toFixed(2)}s`,lowerBetter:!0,unit:"LATE DRIFT"}];let De=0,ft=0;s.querySelector("#paceCockpit").innerHTML=`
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
          ${_({id:"paceG",ticks:["慢","中位","最快"]})}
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
      </div>`;let rt=[];function _s(){var d,l;const t=as[De];rt=F.map(r=>({d:r,v:t.get(r)})).filter(r=>r.v!=null).sort((r,m)=>t.lowerBetter?r.v-m.v:m.v-r.v),ft=Math.min(ft,Math.max(0,rt.length-1));const e=((d=rt[0])==null?void 0:d.v)??0,a=((l=rt[rt.length-1])==null?void 0:l.v)??1;s.querySelector("#pTabs").innerHTML=as.map((r,m)=>`<button type="button" class="chip-btn ${m===De?"is-active":""}" data-ptab="${m}">${n(r.label)}</button>`).join(""),s.querySelector("#pList").innerHTML=rt.map((r,m)=>{const c=a===e?100:Math.max(14,(1-(r.v-e)/(a-e))*100);return`<button type="button" class="rank-row ${m===ft?"is-active":""}" data-pdrv="${m}">
          <span class="rank-num">${m+1}</span>
          <span class="rank-name"><i class="tdot" style="background:${B(r.d.team)}"></i><span class="drv-id">${n(r.d.name)}</span></span>
          <span class="bar-track"><span class="bar-fill" style="width:${c.toFixed(1)}%"></span></span>
          <span class="rank-val">${n(t.fmt(r.v))}</span>
        </button>`}).join(""),document.querySelectorAll("#pTabs [data-ptab]").forEach(r=>{r.onclick=()=>{De=Number(r.dataset.ptab),ft=0,_s(),ke(!0)}}),document.querySelectorAll("#pList [data-pdrv]").forEach(r=>{r.onclick=()=>{ft=Number(r.dataset.pdrv),ke(!0)}})}function ke(t=!0){var m,c;if(!rt.length)return;const e=as[De],a=rt[0].v,d=rt[rt.length-1].v,l=rt[ft],r=d===a?1:Math.max(.08,1-(l.v-a)/(d-a));s.querySelector("#pDot").style.background=B(l.d.team),s.querySelector("#pName").textContent=l.d.name,s.querySelector("#pSub").textContent=`${e.label} #${ft+1} / ${rt.length}`,s.querySelector("#pTag").textContent=ft===0?"FASTEST":`+${(l.v-a).toFixed(3)}s`,s.querySelector("#pUnit").textContent=e.unit,s.querySelector("#pCtx").textContent=`节奏波动 SD ${l.d.pace_sd!=null?l.d.pace_sd.toFixed(2)+"s":"—"}`,s.querySelector("#pM1").textContent=((m=l.d.pace_score)==null?void 0:m.toFixed(1))??"—",s.querySelector("#pM2").textContent=((c=l.d.consistency_score)==null?void 0:c.toFixed(1))??"—",s.querySelector("#pM3").textContent=`${l.d.pace_laps??"—"} 圈`,t&&ht(s.querySelector("#pWho")),Et(s.querySelector("#pGaugeBox"),r,s.querySelector("#pVal"),l.v,p=>e.fmt(p)),document.querySelectorAll("#pList [data-pdrv]").forEach(p=>p.classList.toggle("is-active",Number(p.dataset.pdrv)===ft))}s.querySelector("#pPrev").onclick=()=>{ft=(ft-1+rt.length)%rt.length,ke(!0)},s.querySelector("#pNext").onclick=()=>{ft=(ft+1)%rt.length,ke(!0)},_s(),ke(!1);const ya=(j.stints_timeline||[]).map(t=>{var a;const e=(t.segments||[]).map(d=>{const l=Math.max(1,d.end-d.start+1),r=l/Ut*100,m=Z[d.compound]||"H",c=l<=4?m:`${m} ${l}L`;return`<div class="stint-seg ${m}" style="width:${r.toFixed(1)}%" title="${Pt[d.compound]||d.compound} · ${l} 圈 (L${d.start}–L${d.end})">${c}</div>`}).join("");return`<div class="stint-row">
        <span style="font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;"><span class="mono mut">P${t.finish}</span> <span class="drv-id">${n(t.name)}</span></span>
        <div class="stint-bar-wrap">${e}</div>
        <span class="mono mut r" style="font-size:11.5px;">${(a=t.pit_laps)!=null&&a.length?"Pit L"+t.pit_laps.join(","):"0 停"}</span>
      </div>`}).join("");s.querySelector("#stintMapCard").innerHTML=`
      <h3 class="card-h">轮胎策略时间轴（16 位车手逐圈胎段）<span class="pill">红 S 软 · 黄 M 中 · 灰 H 硬</span></h3>
      <div class="grid-2" style="gap:4px 28px;">${ya}</div>`;const ba=(((Os=X.strategy)==null?void 0:Os.lap_windows)||[]).map(t=>`
      <div class="sub-card" style="padding:10px 14px;display:inline-flex;align-items:center;gap:10px;">
        <span class="pill is-tonal" style="height:24px;">L${t.lap} 首停</span>
        <b class="mono ${t.avg_net>0?"up":t.avg_net<0?"dn":""}">${t.avg_net>0?"+":""}${t.avg_net} 位</b>
        <span class="mut" style="font-size:12px;">${t.n}人 · 均P${t.avg_finish}</span>
      </div>`).join(""),$a=Object.entries(j.strategy_groups||{}).map(([t,e])=>{const a=t.replace(/Soft/g,"软胎").replace(/Medium/g,"中性胎").replace(/Hard/g,"硬胎"),d=Array.isArray(e)?e:e.members||[],l=d.map(r=>{const m=typeof r=="string"?r:r.name,c=mt.get(m);return`<span class="pill" style="height:24px;font-size:11.5px;">P${(c==null?void 0:c.finish)??"—"} <span class="drv-id">${n(m)}</span></span>`}).join(" ");return`<div class="sub-card">
        <div style="font-size:13.5px;font-weight:700;margin-bottom:8px;">${n(a)} <span class="mut mono" style="font-size:11.5px;">(${d.length}人)</span></div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;">${l}</div>
      </div>`}).join("");s.querySelector("#strategyCard").innerHTML=`
      <h3 class="card-h">首次进站窗口与策略分组（全部 ${Object.keys(j.strategy_groups||{}).length} 组）</h3>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px;">${ba}</div>
      <div class="grid-2" style="gap:12px;">${$a}</div>`;const Sa=[...F].filter(t=>t.pit_delta_settled!=null).sort((t,e)=>e.pit_delta_settled-t.pit_delta_settled).slice(0,6).map(t=>`<div style="display:flex;justify-content:space-between;padding:4px 0;font-size:12.5px;"><span class="drv-id">${n(t.name)}</span><b class="mono ${t.pit_delta_settled>0?"up":t.pit_delta_settled<0?"dn":"mut"}">${t.pit_delta_settled>0?"+":""}${t.pit_delta_settled} 位</b></div>`).join(""),ns={Soft:[],Medium:[],Hard:[]};(j.stints_timeline||[]).forEach(t=>(t.segments||[]).forEach(e=>{ns[e.compound]&&ns[e.compound].push(e.end-e.start+1)}));const wa=Object.entries(ns).map(([t,e])=>{const a=[...e].sort((l,r)=>l-r),d=a.length?a[Math.floor(a.length/2)]:0;return`<div style="display:flex;justify-content:space-between;align-items:center;padding:6px 0;font-size:13px;"><span><span class="tyre tyre-${Z[t]}">${Z[t]}</span> ${Pt[t]}</span><b class="mono">${d} 圈中位 · ${e.length} 段</b></div>`}).join(""),ka=[...F].filter(t=>(t.collisions||0)>0).sort((t,e)=>e.collisions-t.collisions).slice(0,6).map(t=>`<div style="display:flex;justify-content:space-between;padding:4px 0;font-size:12.5px;"><span class="drv-id">${n(t.name)}</span><b class="mono dn">${t.collisions} 起</b></div>`).join(""),_a=Object.entries(Q.penalty_causes||{}).sort((t,e)=>e[1]-t[1]).map(([t,e])=>`<div style="display:flex;justify-content:space-between;padding:4px 0;font-size:12.5px;"><span>${n(Zt[t]||t)}</span><b class="mono">${e} 次</b></div>`).join("");s.querySelector("#minedBento").innerHTML=`
      <div class="card"><h4 class="card-h">进站落定得失</h4>${Sa}</div>
      <div class="card"><h4 class="card-h">轮胎段寿命</h4>${wa}</div>
      <div class="card"><h4 class="card-h">事故与碰撞榜</h4>${ka}</div>
      <div class="card"><h4 class="card-h">违规原因构成</h4>${_a}</div>`;const Mt=X.thesis;s.querySelector("#thesisCard").innerHTML=`
      <h3 class="card-h">本场主线三卡判定</h3>
      <div style="display:grid;gap:10px;">
        <div class="sub-card"><b>🎯 比赛性质 · ${lt[Mt.regime]||Mt.regime}</b><p style="margin:6px 0 0;font-size:13px;color:var(--ink-2);">${n(Mt.focus)}</p></div>
        <div class="sub-card"><b>⚖️ 胜负手 · ${N[Mt.driver_factor]||Mt.driver_factor}</b><p style="margin:6px 0 0;font-size:13px;color:var(--ink-2);">${n(Mt.headline)}</p></div>
        <div class="sub-card"><b>🌡️ 环境基准</b><p style="margin:6px 0 0;font-size:13px;color:var(--ink-2);">天气 ${Ot[Mt.weather]||Mt.weather} · 气温 ${W.air_temp}°C / 地温 ${W.track_temp}°C · 全场中位圈速 ${Mt.field_median_pace}s</p></div>
      </div>`;const Ca=Array.from({length:Ut},(t,e)=>`<div class="wx-cell" title="L${e+1}: 晴">${e+1}</div>`).join("");s.querySelector("#weatherCard").innerHTML=`
      <h3 class="card-h">天气与轮胎约束 <span class="pill is-pos">全程晴天 · 零变天</span></h3>
      <div class="grid-2" style="gap:10px;">
        <div class="sub-card"><span class="mut" style="font-size:11.5px;">起步胎种</span><div style="font-size:20px;font-weight:700;margin-top:4px;">${((Gs=Mt.start_kinds)==null?void 0:Gs.dry)||16} 干 / ${((Vs=Mt.start_kinds)==null?void 0:Vs.wet)||0} 雨</div></div>
        <div class="sub-card"><span class="mut" style="font-size:11.5px;">降雨预报峰值</span><div style="font-size:20px;font-weight:700;margin-top:4px;">${Mt.forecast_rain_max??0}%</div></div>
      </div>
      <div style="margin-top:14px;font-size:12px;color:var(--ink-3);font-weight:600;">逐圈天空状态色带（L1–L${Ut} · 晴）</div>
      <div class="wx-band">${Ca}</div>`;const Ma=(((Ws=X.timeline)==null?void 0:Ws.milestones)||[]).map(t=>`
      <div class="ms-card">
        <div class="ms-head"><span class="ms-lap">${n(t.lap)}</span><span class="pill" style="height:22px;font-size:11px;">${n(t.tag)}</span></div>
        <h4>${n(t.title)}</h4>
        <p>${n(t.detail)}</p>
      </div>`).join("");s.querySelector("#timelineCard").innerHTML=`
      <h3 class="card-h">正赛时间线里程碑（全部 ${(((Us=X.timeline)==null?void 0:Us.milestones)||[]).length} 个关键圈）</h3>
      <div class="grid-3">${Ma}</div>`;const Yt=X.conclusions||[];let yt=0;const is=()=>window.innerWidth<=720?1:window.innerWidth<=980?2:3,qa=(t,e)=>{const d=(100-(t+1)/e*100).toFixed(1);return`<svg viewBox="0 0 80 80" aria-hidden="true">
        <defs><linearGradient id="cdg${t}" gradientUnits="userSpaceOnUse" x1="12" y1="68" x2="68" y2="12"><stop offset="0%" stop-color="#0EA5E9"/><stop offset="55%" stop-color="#7C5CFF"/><stop offset="100%" stop-color="#EC4899"/></linearGradient></defs>
        <path d="M 18.8 61.2 A 30 30 0 1 1 61.2 61.2" fill="none" stroke="var(--track-off)" stroke-width="6.5" stroke-linecap="round" pathLength="100"/>
        <path d="M 18.8 61.2 A 30 30 0 1 1 61.2 61.2" fill="none" stroke="url(#cdg${t})" stroke-width="6.5" stroke-linecap="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="${d}"/>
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
          ${Yt.map((t,e)=>`
            <article class="conc-slide">
              <div class="conc-top">
                <div class="conc-mini-dial">
                  ${qa(e,Yt.length)}
                  <span class="conc-mini-num">${String(e+1).padStart(2,"0")}</span>
                </div>
                <div style="min-width:0;">
                  <span class="pill is-tonal" style="height:22px;font-size:10.5px;margin-bottom:6px;">INSIGHT ${String(e+1).padStart(2,"0")} / ${String(Yt.length).padStart(2,"0")}</span>
                  <h3 style="margin:0;font-size:15px;font-weight:700;line-height:1.35;">${n(t.headline)}</h3>
                </div>
              </div>
              <p style="margin:0;font-size:13px;color:var(--ink-2);line-height:1.65;flex:1;">${n(t.body)}</p>
              <div style="display:flex;flex-wrap:wrap;gap:6px;">
                ${(t.evidence||[]).map(a=>`<span class="pill" style="height:24px;font-size:11px;">${n(a)}</span>`).join("")}
              </div>
            </article>`).join("")}
        </div>
      </div>`;function _e(){const t=is(),e=Math.max(0,Yt.length-t);yt=Math.max(0,Math.min(e,yt));const a=s.querySelector("#concTrack"),d=a.querySelector(".conc-slide"),l=d?d.getBoundingClientRect().width+16:0;a.style.transform=`translate3d(${(-yt*l).toFixed(1)}px, 0, 0)`,s.querySelector("#concCounter").textContent=`${yt+1}–${Math.min(Yt.length,yt+t)} / ${Yt.length}`;const r=s.querySelector("#concDots");r.innerHTML=Array.from({length:e+1},(m,c)=>`<button type="button" class="conc-dot ${c===yt?"is-active":""}" data-cpos="${c}" aria-label="跳至第 ${c+1} 组"></button>`).join(""),r.querySelectorAll("[data-cpos]").forEach(m=>{m.onclick=()=>{yt=Number(m.dataset.cpos),_e()}})}s.querySelector("#concPrev").onclick=()=>{const t=Math.max(0,Yt.length-is());yt=yt<=0?t:yt-1,_e()},s.querySelector("#concNext").onclick=()=>{const t=Math.max(0,Yt.length-is());yt=yt>=t?0:yt+1,_e()},window.addEventListener("resize",_e),_e();let ie=0,Oe=!1;s.querySelector("#driverCockpitWrap").innerHTML=`
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:14px;">
        <div class="chip-bar" id="drvPills" style="margin:0;flex:1;">
          ${F.map((t,e)=>`<button type="button" class="chip-btn" data-didx="${e}"><i class="tdot" style="background:${B(t.team)}"></i>P${t.finish} <span class="drv-id">${n(t.name)}</span></button>`).join("")}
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
            ${_({id:"drvG",ticks:["0","25","50","75","100"]})}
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
      <div id="dAllGrid"></div>`;function Ge(t=!0){const e=F[ie],a=e.narrative||{},d=e.overall??e.race_score??0;s.querySelector("#dDot").style.background=B(e.team),s.querySelector("#dName").textContent=e.name,s.querySelector("#dSub").textContent=`P${e.finish} 完赛 · ${e.team||""}`,s.querySelector("#dTag").textContent=a.label||e.eval_tag||"EVAL",s.querySelector("#dCtx").textContent=`排位 P${e.qual_pos??"—"} → 正赛 P${e.finish}`,s.querySelector("#dDims").innerHTML=A.map(l=>{const r=e[l.key]??0;return`<div class="dim-item">
          <div class="dim-top"><span>${l.label} (${l.w}%)</span><b>${r.toFixed(1)}</b></div>
          <div class="bar-track"><div class="bar-fill" style="width:${Math.min(100,r).toFixed(1)}%;background:${l.color}"></div></div>
        </div>`}).join(""),s.querySelector("#dNarrBox").innerHTML=`
        <h3 style="margin:0 0 12px;font-size:20px;font-weight:700;">${n(a.headline||e.name)}</h3>
        <div class="narr-block"><h4>排位表现</h4><p>${n(a.qual_analysis||"无排位记录")}</p></div>
        <div class="narr-block"><h4>正赛逐段详评（完整保留引擎叙事）</h4><p>${n(a.race_analysis||"")}</p></div>
        <div class="narr-block"><h4>ERS 能量管理</h4><p>${n(a.ers_analysis||"")}</p></div>`,t&&(ht(s.querySelector("#dWho")),ht(s.querySelector("#dNarrBox"))),Et(s.querySelector("#dGaugeBox"),d/100,s.querySelector("#dVal"),d,l=>l.toFixed(1)),document.querySelectorAll("#drvPills [data-didx]").forEach(l=>l.classList.toggle("is-active",Number(l.dataset.didx)===ie))}s.querySelector("#dPrev").onclick=()=>{ie=(ie-1+F.length)%F.length,Ge(!0)},s.querySelector("#dNext").onclick=()=>{ie=(ie+1)%F.length,Ge(!0)},document.querySelectorAll("#drvPills [data-didx]").forEach(t=>{t.onclick=()=>{ie=Number(t.dataset.didx),Ge(!0)}}),s.querySelector("#toggleAllDrv").onclick=()=>{Oe=!Oe,s.querySelector("#toggleAllDrv").textContent=Oe?"收起 16 人全览":"展开全部 16 人详评",s.querySelector("#dAllGrid").innerHTML=Oe?`
        <div class="grid-2" style="margin-top:18px;gap:12px;">
          ${F.map(t=>{const e=t.narrative||{};return`<div class="sub-card">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                <span><b class="mono">P${t.finish}</b> <span class="drv-id">${n(t.name)}</span> · <span class="mut">${n(t.team||"")}</span></span>
                <span class="pill is-tonal" style="height:24px;">${(t.overall??0).toFixed(1)} 分</span>
              </div>
              <p style="margin:0 0 6px;font-size:12.5px;color:var(--ink-2);line-height:1.55;">${n(e.race_analysis||"")}</p>
              <p style="margin:0;font-size:12px;color:var(--ink-3);">${n(e.ers_analysis||"")}</p>
            </div>`}).join("")}
        </div>`:""},Ge(!1);let Ve=0,We=1;function Cs(t,e,a){const d=F[e];return`<div class="g-select" id="${t}">
        <button type="button" class="g-select-btn" aria-haspopup="listbox" aria-expanded="false">
          <i class="tdot" style="background:${a}"></i>
          <span class="drv-id">P${d.finish} ${n(d.name)}</span>
          <span class="mono mut" style="font-size:11.5px;">${(d.overall??0).toFixed(1)}</span>
          <svg class="g-select-chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>
        </button>
        <div class="g-select-menu" role="listbox">
          ${F.map((l,r)=>`
            <button type="button" class="g-select-opt ${r===e?"is-selected":""}" data-val="${r}" role="option">
              <span style="display:inline-flex;align-items:center;gap:7px;"><i class="tdot" style="background:${B(l.team)}"></i><span class="drv-id">P${l.finish} ${n(l.name)}</span></span>
              <span class="mono mut" style="font-size:11.5px;">${(l.overall??0).toFixed(1)}</span>
            </button>`).join("")}
        </div>
      </div>`}function Ue(){var i,R,tt,D,et;const t=F[Ve],e=F[We],a=(((i=X.combat)==null?void 0:i.rivalry)||[]).slice(0,4).map(E=>`<button type="button" class="chip-btn" data-ra="${n(E.a)}" data-rb="${n(E.b)}"><span class="drv-id">${n(E.a)}</span> vs <span class="drv-id">${n(E.b)}</span> (${E.n})</button>`).join(""),d=160,l=150,r=104,m=(E,h)=>{const y=-Math.PI/2+E/A.length*Math.PI*2,S=Math.max(0,Math.min(100,h))/100*r;return[d+S*Math.cos(y),l+S*Math.sin(y)]};let c="",p="";for(const E of[25,50,75,100]){const h=A.map((y,S)=>m(S,E).map(I=>I.toFixed(1)).join(",")).join(" ");c+=`<polygon points="${h}" fill="none" stroke="var(--track-off)" stroke-width="1"/>`}A.forEach((E,h)=>{const[y,S]=m(h,100),[I,at]=m(h,118);p+=`<line x1="${d}" y1="${l}" x2="${y.toFixed(1)}" y2="${S.toFixed(1)}" stroke="var(--track-off)" stroke-width="1"/>`,p+=`<text x="${I.toFixed(1)}" y="${at.toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-size="11.5" font-weight="600" fill="var(--ink-2)">${E.label}</text>`});const o=A.map((E,h)=>m(h,t[E.key]??0).map(y=>y.toFixed(1)).join(",")).join(" "),$=A.map((E,h)=>m(h,e[E.key]??0).map(y=>y.toFixed(1)).join(",")).join(" "),k=[["综合评分",(t.overall??0).toFixed(1),(e.overall??0).toFixed(1)],["正赛完赛",`P${t.finish}`,`P${e.finish}`],["排位名次",`P${t.qual_pos??"—"}`,`P${e.qual_pos??"—"}`],["直道极速",`${((R=t.top_speed)==null?void 0:R.toFixed(1))??"—"} km/h`,`${((tt=e.top_speed)==null?void 0:tt.toFixed(1))??"—"} km/h`],["有效超车",`${t.ov_made??0} 次`,`${e.ov_made??0} 次`],["正赛均速",Lt(t.pace_avg),Lt(e.pace_avg)],["ERS 部署",`${((D=t.ers_total_deploy)==null?void 0:D.toFixed(1))??"—"} MJ`,`${((et=e.ers_total_deploy)==null?void 0:et.toFixed(1))??"—"} MJ`]].map(([E,h,y])=>`
        <div class="sub-card" style="padding:10px 14px;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:12px;">
          <b class="mono" style="color:#3B82F6;">${n(h)}</b>
          <span class="mut" style="font-size:12px;font-weight:600;">${E}</span>
          <b class="mono r" style="color:#EC4899;">${n(y)}</b>
        </div>`).join("");s.querySelector("#compareCard").innerHTML=`
        <div class="h2h-controls">
          ${Cs("gSelA",Ve,"#3B82F6")}
          <span class="mono mut">VS</span>
          ${Cs("gSelB",We,"#EC4899")}
          <span style="flex:1"></span>
          ${a}
        </div>
        <div class="cockpit">
          <div class="gauge-panel">
            <svg viewBox="0 0 320 300" style="width:100%;max-width:320px;">
              ${c}${p}
              <polygon points="${o}" fill="rgba(59,130,246,.22)" stroke="#3B82F6" stroke-width="2.4"/>
              <polygon points="${$}" fill="rgba(236,72,153,.20)" stroke="#EC4899" stroke-width="2.4"/>
            </svg>
            <div style="display:flex;gap:16px;margin-top:8px;font-size:12.5px;font-weight:600;">
              <span style="color:#3B82F6;">● <span class="drv-id" style="color:inherit;">${n(t.name)}</span></span>
              <span style="color:#EC4899;">● <span class="drv-id" style="color:inherit;">${n(e.name)}</span></span>
            </div>
          </div>
          <div style="display:grid;gap:8px;">${k}</div>
        </div>`;const T=(E,h)=>{const y=s.querySelector("#"+E);if(!y)return;const S=y.querySelector(".g-select-btn");S.onclick=I=>{I.stopPropagation(),document.querySelectorAll(".g-select.is-open").forEach(It=>{It!==y&&It.classList.remove("is-open")});const at=y.classList.toggle("is-open");S.setAttribute("aria-expanded",String(at))},y.querySelectorAll(".g-select-opt").forEach(I=>{I.onclick=()=>{y.classList.remove("is-open"),h(Number(I.dataset.val))}})};T("gSelA",E=>{Ve=E,Ue()}),T("gSelB",E=>{We=E,Ue()}),document.querySelectorAll("#compareCard [data-ra]").forEach(E=>{E.onclick=()=>{const h=F.findIndex(S=>S.name===E.dataset.ra),y=F.findIndex(S=>S.name===E.dataset.rb);h>=0&&y>=0&&(Ve=h,We=y,Ue())}})}const ls=s.querySelector("#sec-telemetry"),Ce=F.filter(t=>t.tyre_corners&&Array.isArray(t.tyre_corners.perLapPct)),os=F.filter(t=>t.fuel&&t.fuel.perLapKg!=null),rs=F.filter(t=>t.speed_profile&&t.speed_profile.median!=null),le=F.filter(t=>t.assists&&(t.assists.tc!=null||t.assists.abs!=null));if(F.filter(t=>t.brake_bias&&t.brake_bias.avg!=null),ls&&!Ce.length&&!os.length&&!rs.length&&!le.length)ls.style.display="none";else if(ls){const t=s.querySelector("#tyreWearCard");if(t)if(!Ce.length)t.innerHTML='<h3 class="card-h">四轮胎损热力与衰退曲线</h3><p class="mut">本场暂无逐圈胎损数据。</p>';else{let l=0;const r=()=>{const m=Ce[l]||Ce[0],c=m.tyre_corners,[p,o,$,x]=c.perLapPct||[0,0,0,0],k=Math.max(p,o,$,x,1),T=h=>{const y=h/k;return y>=.85?"#EF4444":y>=.6?"#F59E0B":"#10B981"},i=(h,y)=>`
              <div class="sub-card" style="padding:12px 14px;display:flex;align-items:center;justify-content:space-between;gap:8px;">
                <span class="mono" style="font-size:11px;font-weight:700;color:var(--ink-3);">${h}</span>
                <b class="mono" style="font-size:16px;color:${T(y)};">${y.toFixed(2)}<span style="font-size:10px;font-weight:500;"> %/圈</span></b>
              </div>`,R=c.curve||[];let tt="";if(R.length>=2){const Me=Math.max(2,...R.map(G=>G[0])),Ze=Math.max(20,Math.ceil(Math.max(...R.map(G=>G[2]))/10)*10),qe=G=>36+(G-1)/Math.max(1,Me-1)*470,re=G=>14+(1-G/Ze)*125;let xe="";for(let G=0;G<=3;G++){const Kt=Math.round(G/3*Ze),ye=re(Kt);xe+=`<line x1="36" y1="${ye.toFixed(1)}" x2="506" y2="${ye.toFixed(1)}" stroke="var(--track-off)" stroke-width="1"/>`,xe+=`<text x="30" y="${ye.toFixed(1)}" text-anchor="end" dominant-baseline="central" font-family="var(--mono)" font-size="10" fill="var(--ink-3)">${Kt}%</text>`}const Je=R.map(G=>`${qe(G[0]).toFixed(1)},${re(G[1]).toFixed(1)}`).join(" "),ps=R.map(G=>`${qe(G[0]).toFixed(1)},${re(G[2]).toFixed(1)}`).join(" "),ce=R[R.length-1],fe=qe(ce[0]),Tt=re(ce[1]),nt=re(ce[2]);tt=`
                <div class="chart-box" style="margin-top:12px;">
                  <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;font-size:11.5px;color:var(--ink-2);margin-bottom:6px;">
                    <span style="display:inline-flex;align-items:center;gap:6px;"><i style="width:16px;height:3px;border-radius:2px;background:#2563EB;display:inline-block;"></i><b>实线 · 四轮平均磨损</b></span>
                    <span style="display:inline-flex;align-items:center;gap:6px;"><i style="width:16px;height:0;border-top:2.5px dashed #F43F5E;display:inline-block;"></i><b>虚线 · 最重单轮峰值 (${n(c.peakCornerName||"FL")} ${c.peakCorner??"—"}%)</b></span>
                  </div>
                  <svg viewBox="0 0 520 165" style="width:100%;height:auto;display:block;">
                    ${xe}
                    <polyline fill="none" points="${ps}" stroke="#F43F5E" stroke-width="2.2" stroke-dasharray="5 3" opacity="0.92"/>
                    <polyline fill="none" points="${Je}" stroke="#2563EB" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/>
                    <circle cx="${fe.toFixed(1)}" cy="${nt.toFixed(1)}" r="3.2" fill="#F43F5E"/>
                    <circle cx="${fe.toFixed(1)}" cy="${Tt.toFixed(1)}" r="3.2" fill="#2563EB"/>
                    <text x="${(fe-4).toFixed(1)}" y="${Math.max(12,nt-6).toFixed(1)}" text-anchor="end" font-family="var(--mono)" font-size="9.5" font-weight="700" fill="#F43F5E">峰值 ${ce[2]}%</text>
                    <text x="${(fe-4).toFixed(1)}" y="${Math.min(159,Tt+12).toFixed(1)}" text-anchor="end" font-family="var(--mono)" font-size="9.5" font-weight="700" fill="#2563EB">均损 ${ce[1]}%</text>
                  </svg>
                  <div class="mut" style="font-size:11px;margin-top:4px;">锯齿回落处为进站换新胎；虚线越高说明单侧/单轮负荷越集中（爆胎风险阈值看虚线）。</div>
                </div>`}const D=Ce.slice(0,10).map((h,y)=>`
              <button type="button" class="pill ${y===l?"is-tonal":""}" data-widx="${y}" style="cursor:pointer;height:28px;font-size:11.5px;border:0;">
                <i class="tdot" style="background:${B(h.team)}"></i>${n(h.name)}
              </button>`).join(""),et=c.frontRearBias>.15?`前轮偏重 (+${c.frontRearBias}%)`:c.frontRearBias<-.15?`后轮偏重 (${c.frontRearBias}%)`:"前后均衡",E=c.leftRightBias>.15?`左侧偏重 (+${c.leftRightBias}%)`:c.leftRightBias<-.15?`右侧偏重 (${c.leftRightBias}%)`:"左右均衡";t.innerHTML=`
              <h3 class="card-h">四轮胎损热力与衰退曲线 <span class="pill is-tonal">${n(m.name)} · 峰值 ${c.peakCorner??"—"}%</span></h3>
              <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;">${D}</div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                ${i("左前 FL",p)}${i("右前 FR",o)}
                ${i("左后 RL",$)}${i("右后 RR",x)}
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;">
                <span class="pill">前后荷载：${et}</span>
                <span class="pill">左右荷载：${E}</span>
                <span class="pill">完赛均损：${c.finalAvg??"—"}%</span>
              </div>
              ${tt}`,t.querySelectorAll("[data-widx]").forEach(h=>{h.onclick=()=>{l=Number(h.dataset.widx),r()}})};r()}const e=s.querySelector("#fuelCard");if(e)if(!os.length)e.innerHTML='<h3 class="card-h">燃油策略与单圈耗油</h3><p class="mut">本场暂无燃油遥测数据。</p>';else{const l=[...os].sort((p,o)=>(p.fuel.perLapKg??99)-(o.fuel.perLapKg??99)),r=((Ys=l[0])==null?void 0:Ys.fuel.perLapKg)??1,m=((Ks=l[l.length-1])==null?void 0:Ks.fuel.perLapKg)??2,c=l.slice(0,10).map(p=>{const o=p.fuel,$=o.endRemLaps!=null?`${o.endRemLaps>=0?"+":""}${o.endRemLaps.toFixed(2)} 圈`:`${o.endKg} kg`,x=o.minRemLaps!=null?`${o.minRemLaps>=0?"+":""}${o.minRemLaps.toFixed(2)}`:"—",k=o.minRemLaps!=null&&o.minRemLaps<-.3;return`<tr>
              <td><i class="tdot" style="background:${B(p.team)};margin-right:6px;"></i><span class="drv-id">${n(p.name)}</span></td>
              <td class="r mono">${o.startKg} kg</td>
              <td class="r mono"><b>${o.perLapKg.toFixed(3)}</b></td>
              <td class="r mono">${$}</td>
              <td class="r mono" style="color:${k?"var(--neg)":"var(--ink-3)"};font-weight:${k?"700":"500"};">${x}</td>
            </tr>`}).join("");e.innerHTML=`
            <h3 class="card-h">燃油策略与单圈耗油 <span class="pill is-tonal">最省油 ${n(((Zs=l[0])==null?void 0:Zs.name)||"—")} · ${r.toFixed(3)} kg/圈</span></h3>
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
              <span class="pill">全场最低单圈耗油 ${r.toFixed(3)} kg</span>
              <span class="pill">最高 ${m.toFixed(3)} kg</span>
            </div>
            <div class="tbl-wrap"><table class="rtbl">
              <thead><tr><th>车手</th><th class="r">起步油量</th><th class="r">kg/圈</th><th class="r">完赛余量</th><th class="r">最低余量</th></tr></thead>
              <tbody>${c}</tbody>
            </table></div>`}const a=s.querySelector("#slipstreamCard");if(a)if(!rs.length)a.innerHTML='<h3 class="card-h">常态 SM 直道极速 vs 尾流/超车模式增益</h3><p class="mut">本场暂无逐圈极速分布数据。</p>';else{const l=p=>{const o=p.speed_profile,$=new Set((p.pit_laps||[]).flatMap(D=>[D,D+1])),x=Array.isArray(o.perLap)?o.perLap:[],k=o.max||Math.max(0,...x.map(D=>D[1]||0)),T=x.filter(([D,et])=>D>1&&!$.has(D)&&et>=k*.88).map(([,D])=>D).sort((D,et)=>D-et),i=T.length?T[Math.floor(T.length/2)]:o.median,R=T.length?T[T.length-1]:o.max,tt=Math.max(0,Number((R-i).toFixed(1)));return{d:p,med:i,peak:R,gain:tt}},r=rs.map(l).sort((p,o)=>o.gain-p.gain||o.peak-p.peak),m=Math.max(1,((Js=r[0])==null?void 0:Js.gain)??1),c=r.slice(0,10).map(({d:p,med:o,peak:$,gain:x})=>{const k=Math.min(100,Math.max(10,x/m*100));return`<div style="display:grid;grid-template-columns:minmax(0,114px) 66px minmax(0,1fr) 86px;align-items:center;gap:10px;padding:7px 12px;border-radius:999px;background:var(--surface-2);">
              <span style="display:flex;align-items:center;gap:6px;min-width:0;"><i class="tdot" style="background:${B(p.team)}"></i><span class="drv-id" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${n(p.name)}</span></span>
              <span class="mono mut" style="font-size:11.5px;text-align:right;" title="绿旗常态 SM 中位极速">${o.toFixed(0)} km/h</span>
              <span class="bar-track"><span class="bar-fill" style="width:${k.toFixed(1)}%;background:linear-gradient(90deg,#0EA5E9,#8B5CF6);"></span></span>
              <span class="mono r" style="font-size:11.5px;font-weight:700;color:var(--accent);" title="峰值 ${$.toFixed(0)} km/h">+${x.toFixed(1)} <small class="mut" style="font-weight:500;">(${$.toFixed(0)})</small></span>
            </div>`}).join("");a.innerHTML=`
            <h3 class="card-h">常态 SM 极速 vs 尾流/超车模式增益 <span class="pill is-tonal">最大 +${m.toFixed(1)} km/h</span></h3>
            <p class="mut" style="font-size:12px;margin:0 0 12px;">2026 规则取消 DRS、全员每圈均可开 SM（直道模式）；已剔除发车首圈、进出站圈与安全车慢圈，左为常态 SM 中位极速，右为吃尾流/开超车模式的峰值额外增益。</p>
            <div style="display:grid;gap:7px;">${c}</div>`}const d=s.querySelector("#assistsCard");if(d){const l=le.filter(o=>o.assists.isNoAssist).length,r=le.filter(o=>o.assists.abs).length,m=le.filter(o=>String(o.assists.tc||"").toUpperCase()==="MEDIUM").length,c=le.filter(o=>String(o.assists.tc||"").toUpperCase()==="FULL").length,p=le.map(o=>{const $=o.assists,x=String($.tc||"OFF").toUpperCase();return`<tr>
            <td><i class="tdot" style="background:${B(o.team)};margin-right:6px;"></i><span class="drv-id">${n(o.name)}</span></td>
            <td><span class="pill ${x==="OFF"?"is-tonal":""}" style="height:22px;font-size:10.5px;">TC ${n(x)}</span></td>
            <td><span class="pill ${$.abs?"":"is-tonal"}" style="height:22px;font-size:10.5px;">${$.abs?"ABS ON":"ABS OFF"}</span></td>
            <td class="mono mut" style="font-size:11.5px;">${n(($.mixModes||[$.fuel_mix||"Standard"]).join("/"))}</td>
          </tr>`}).join("");d.innerHTML=`
          <h3 class="card-h">车手辅助配置分布 <span class="pill is-tonal">纯手操 ${l}/${le.length||F.length}</span></h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
            <span class="pill is-tonal">纯手操 ${l} 人</span>
            <span class="pill">TC 中 ${m} · 全 ${c}</span>
            <span class="pill">ABS 开 ${r} 人</span>
          </div>
          <div class="tbl-wrap"><table class="rtbl">
            <thead><tr><th>车手</th><th>牵引力</th><th>防抱死</th><th>燃油模式</th></tr></thead>
            <tbody>${p}</tbody>
          </table></div>`}}let oe=0,Ye=null;const z=s.querySelector("#replayCard"),Ke=s.querySelector("#sec-replay"),bt=j.event_replay,ct=j.event_insights||null;let cs=null;const Ms=t=>{const e=String(t||"").toUpperCase();return e==="S"||e.includes("SOFT")?["S","#E53935","#fff"]:e==="M"||e.includes("MED")?["M","#F5B82E","#1a1200"]:e==="H"||e.includes("HARD")?["H","#CBD5E1","#0B192C"]:e==="I"||e.includes("INTER")?["I","#2E9E5B","#fff"]:e==="W"||e.includes("WET")?["W","#2563EB","#fff"]:["","transparent","inherit"]},jt=t=>{const e=Math.max(0,t),a=Math.floor(e/60),d=Math.floor(e%60),l=Math.floor((e-Math.floor(e))*10);return`${String(a).padStart(2,"0")}:${String(d).padStart(2,"0")}.${l}`},qs=t=>{const e=Math.max(0,Math.round(t)),a=Math.floor(e/60),d=e%60;return`${a}m${String(d).padStart(2,"0")}s`},Fs=t=>{if(!t||t<=0)return"—";const e=Math.floor(t/6e4),a=(t%6e4/1e3).toFixed(3).padStart(6,"0");return`${e}:${a}`};if(z&&bt&&Array.isArray(bt.events)&&bt.events.length&&Array.isArray(bt.grid)&&bt.grid.length){z.classList.add("rp-card-root");const t=new Map(F.map(u=>[u.index,u])),e=bt.grid.filter(u=>t.has(u)),a=new Map(e.map((u,g)=>[u,g+1])),d=new Map(e.map(u=>{const g=t.get(u),M=g.stints_visual&&g.stints_visual[0]||g.stints_brief&&g.stints_brief[0]&&g.stints_brief[0].compound||"";return[u,Ms(M)[0]]})),l=j.curves||{},r=new Map,m=new Map;let c=1/0;for(const u of e){const g=l[String(u)]||[],M=new Map,f=new Map;let q=1/0;for(const P of g)P&&P.lap&&P.ms>0&&(M.set(Number(P.lap),Number(P.ms)),P.ms<q&&(q=P.ms),P.ms<c&&(c=P.ms),f.set(Number(P.lap),q));r.set(u,M),m.set(u,f)}const p=bt.lap_telem||{},o=Number(bt.duration)||Math.max(1,bt.events[bt.events.length-1][0]),$=(bt.finish||[]).filter(u=>t.has(u)),x=[];let k=[...e];const T=new Set,i=new Set,R=new Map(d),tt=new Map(e.map(u=>[u,0]));let D=null,et=1,E="";const h=(u,g,M,f=null,q=null)=>({t:u,lap:g,order:[...k],retired:new Set(T),pitting:new Set(i),tyres:new Map(R),ovCount:new Map(tt),flHolder:D,scState:E,feedItem:M,flashA:f,flashB:q});x.push(h(0,1,{t:0,lap:1,tag:"START",tone:"tonal",txt:"五灯熄灭，正赛发车！",a:-1,b:-1}));for(const u of bt.events){const[g,M,f,q,P,vt]=u;et=Math.max(et,M||1);const Dt=((Qs=t.get(q))==null?void 0:Qs.name)||`#${q}`,w=((Xs=t.get(P))==null?void 0:Xs.name)||`#${P}`;let L=null,Y=null,Ft=null;if(f==="OV"){if(k.includes(q)&&k.includes(P)&&!T.has(q)&&!T.has(P)){const J=k.indexOf(q),qt=k.indexOf(P);J>qt&&(k.splice(J,1),k.splice(qt,0,q),vt!=="PIT"&&tt.set(q,(tt.get(q)||0)+1),Y=q,Ft=P,L={t:g,lap:M,tag:vt==="PIT"?"PIT OV":"OVERTAKE",tone:vt==="PIT"?"plain":"pos",txt:`${Dt} 超越 ${w} · ${vt==="PIT"?"进站让位":vt||"赛道超车"}`,a:q,b:P})}}else if(f==="PIT")i.add(q),L={t:g,lap:M,tag:"PIT IN",tone:"warn",txt:`${Dt} 驶入维修区`,a:q,b:-1};else if(f==="TYR")i.delete(q),vt&&R.set(q,vt),L={t:g,lap:M,tag:"TYRE",tone:"tonal",txt:`${Dt} 换上 ${vt} 胎出站`,a:q,b:-1};else if(f==="FL")D=q,L={t:g,lap:M,tag:"FASTEST",tone:"fl",txt:`${Dt} 刷出全场最快圈 ${Fs(P)}`,a:q,b:-1};else if(f==="COL")L={t:g,lap:M,tag:"CONTACT",tone:"neg",txt:`${Dt} 与 ${w} 发生碰撞 (${vt})`,a:q,b:P};else if(f==="DNF"){T.add(q),i.delete(q);const J=k.indexOf(q);J>=0&&(k.splice(J,1),k.push(q)),L={t:g,lap:M,tag:"DNF",tone:"neg",txt:`${Dt} 退赛 (${vt||"Retired"})`,a:q,b:-1}}else if(f==="SC"){const J=String(vt||"");if(J.includes("DEPLOYED")||J.includes("RETURNING")){E=J;const qt=J.startsWith("VSC"),$e=qt?J.includes("RETURNING")?"虚拟安全车即将结束":"虚拟安全车 (VSC) 出动":J.includes("RETURNING")?"安全车本圈进站":"安全车 (SC) 出动";L={t:g,lap:M,tag:qt?"VSC":"SC",tone:"warn",txt:$e,a:-1,b:-1}}else if(J.includes("RESUME_RACE")||J.includes("RETURNED")){const qt=!!E;E="",qt&&(L={t:g,lap:M,tag:"GREEN",tone:"pos",txt:"绿旗挥动，比赛恢复！",a:-1,b:-1})}}L&&x.push(h(g,et,L,Y,Ft))}$.length===k.length&&$.some((u,g)=>k[g]!==u)?(k=[...$],i.clear(),E="",x.push(h(o+.5,et,{t:o+.5,lap:et,tag:"FINISH",tone:"tonal",txt:"格子旗挥动 · 计入赛后罚时，官方最终名次落定",a:-1,b:-1}))):(i.clear(),E="",x.push(h(o,et,{t:o,lap:et,tag:"FINISH",tone:"tonal",txt:`格子旗挥动 · ${((ta=t.get(k[0]))==null?void 0:ta.name)||""} 率先冲线夺冠！`,a:-1,b:-1})));const S=x[x.length-1].t,I=64,at=new Array(I).fill(0),It=new Array(I).fill(0);for(const u of bt.events){const g=Math.min(I-1,Math.max(0,Math.floor(u[0]/Math.max(1,S)*I)));u[2]==="OV"&&u[5]!=="PIT"?at[g]++:u[2]==="COL"&&It[g]++}const Me=Math.max(1,...at),Ze=Math.max(1,...It),qe=(ct&&ct.sc_windows||[]).map(u=>{const g=u.tStart/Math.max(1,S)*640,M=u.tEnd/Math.max(1,S)*640,f=Math.max(18,M-g),q=u.type==="VSC";return`<rect x="${g.toFixed(1)}" y="0" width="${f.toFixed(1)}" height="34" fill="${q?"rgba(250,204,21,.42)":"rgba(245,158,11,.54)"}"/>
                <rect x="${g.toFixed(1)}" y="0" width="${f.toFixed(1)}" height="4" fill="${q?"#EAB308":"#EA580C"}"/>
                <text x="${(g+f/2).toFixed(1)}" y="13" text-anchor="middle" font-family="var(--mono)" font-size="8.5" font-weight="800" fill="${q?"#713F12":"#7C2D12"}">${u.type}</text>`}).join(""),re=at.map((u,g)=>{const M=It[g],f=g*10+1,q=u>0?Math.max(4,Math.round(u/Me*30)):0,P=M>0?Math.max(6,Math.round(M/Ze*28)):0;return(q>0?`<rect x="${f}" y="${34-q}" width="7.5" height="${q}" rx="2.5" fill="var(--accent)" opacity=".82"/>`:"")+(P>0?`<rect x="${f+2.5}" y="${34-P}" width="3" height="${P}" rx="1.5" fill="#EF4444"/>`:"")}).join(""),xe=(ct&&ct.highlights||[]).map(u=>`<button type="button" class="rp-hl-chip" data-hlt="${u.t}" title="${n(u.desc||"")}"><span>${u.icon||"⚡"}</span><span>${n(u.label)}</span></button>`).join(""),Je='<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.14v14l11-7-11-7z"/></svg>',ps='<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1.2"/><rect x="14" y="5" width="4" height="14" rx="1.2"/></svg>',ce='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',fe='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';let Tt=!1,nt=null,G=44;z.innerHTML=`
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
            <button type="button" id="rpPlayBtn" class="rp-icon-btn is-primary" aria-label="播放 / 暂停" title="播放 / 暂停">${Je}</button>
            <button type="button" id="rpResetBtn" class="rp-icon-btn" aria-label="回到熄灯发车" title="从头播放">${ce}</button>
            <div class="rp-mob-hide" style="display:inline-flex;gap:4px;" id="rpSpeedBtns">
              <button type="button" class="pill" data-spd="10" style="height:30px;cursor:pointer;border:0;">10×</button>
              <button type="button" class="pill is-tonal" data-spd="30" style="height:30px;cursor:pointer;border:0;">30×</button>
              <button type="button" class="pill" data-spd="60" style="height:30px;cursor:pointer;border:0;">60×</button>
              <button type="button" class="pill" data-spd="120" style="height:30px;cursor:pointer;border:0;">120×</button>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap;">
            <span class="pill is-tonal mono" id="rpClockBadge" style="height:30px;font-size:12px;">00:00.0 / ${jt(S)}</span>
            <span class="pill mono" id="rpLapBadge" style="height:30px;font-size:12px;">LAP 01</span>
            <span class="pill rp-mob-hide" id="rpEvCount" style="height:30px;font-size:11.5px;">0 / ${x.length-1} 事件</span>
            <button type="button" id="rpFocusBtn" class="rp-focus-btn" title="单屏全览全部车手（Esc 退出）">⛶ 专注全屏</button>
          </div>
        </div>
        <div id="rpScBanner" class="rp-sc-banner" role="status" aria-live="polite">
          <span id="rpScText">SAFETY CAR DEPLOYED</span>
          <span id="rpScSub" class="mono">ALL CARS HOLD POSITION</span>
        </div>
        ${xe?`<div class="rp-hl-bar rp-mob-hide" id="rpHlBar">${xe}</div>`:""}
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
              ${qe}${re}
              <line id="rpPulseNeedle" x1="0" y1="0" x2="0" y2="34" stroke="var(--ink)" stroke-width="2.2"/>
            </svg>
            <input type="range" id="rpSlider" min="0" max="${S.toFixed(1)}" step="0.5" value="0" style="width:100%;margin:0;accent-color:var(--accent);cursor:pointer;" aria-label="比赛实时时间轴"/>
          </div>
          <span class="mono mut" style="font-size:11px;">${jt(S)}</span>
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
              ${e.map(u=>{const g=t.get(u);return`<div class="rp-row rp-row-click rp-grid-cols" data-ridx="${u}" title="点击锁定追踪 ${n(g.name)}" style="position:absolute;left:0;right:0;top:0;height:38px;padding:0 12px 0 8px;border-radius:999px;background:var(--surface-2);transition:transform 0.42s cubic-bezier(0.22,1,0.36,1),background-color 0.22s ease,border-color 0.18s ease,opacity 0.25s ease;">
                  <span class="rp-pos mono" style="width:30px;height:22px;border-radius:999px;display:grid;place-items:center;font-size:11px;font-weight:800;background:var(--surface);color:var(--ink);"></span>
                  <span style="display:flex;align-items:center;gap:7px;min-width:0;">
                    <i class="tdot" style="background:${B(g.team)};flex:none;"></i>
                    <span class="drv-id" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12.5px;">${n(g.name)}</span>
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
        </div>`;const Kt=new Map;z.querySelectorAll(".rp-row").forEach(u=>Kt.set(Number(u.dataset.ridx),u));const ye=z.querySelector("#rpStage"),ea=z.querySelector(".rp-tower-wrap"),us=z.querySelector("#rpSlider"),vs=z.querySelector("#rpPulseSvg"),hs=z.querySelector("#rpPulseNeedle"),Fe=z.querySelector("#rpPlayBtn"),Fa=z.querySelector("#rpResetBtn"),de=z.querySelector("#rpFocusBtn"),Ea=z.querySelector("#rpClockBadge"),La=z.querySelector("#rpLapBadge"),Ta=z.querySelector("#rpEvCount"),sa=z.querySelector("#rpScBanner"),Ba=z.querySelector("#rpScText"),Aa=z.querySelector("#rpScSub"),Qe=z.querySelector("#rpFocusHud"),Pa=z.querySelector("#rpTicker");let $t=0,aa=-1,na=30,be=!1,ms=0;const gs=()=>{const u=e.length||1;if(Tt){const g=ea.querySelector(".rp-cols-head"),M=g?g.offsetHeight+4:26,f=Math.max(260,(ea.clientHeight||window.innerHeight-230)-M-6);G=Math.max(24,Math.min(42,Math.floor(f/u)));const q=Math.max(20,G-4);ye.style.height=`${u*G+4}px`,Kt.forEach(P=>{P.style.height=`${q}px`,P.style.fontSize=G<30?"11px":"12.5px"})}else G=44,ye.style.height=`${u*44+8}px`,Kt.forEach(g=>{g.style.height="38px",g.style.fontSize="12.5px"})},Ra=u=>{let g=0,M=x.length-1;for(;g<M;){const f=g+M+1>>1;x[f].t<=u?g=f:M=f-1}return g},St=(u,g=!1)=>{var vt,Dt;if($t=Math.max(0,Math.min(S,u)),us.value=$t.toFixed(1),Ea.textContent=`${jt($t)} / ${jt(S)}`,hs){const w=$t/Math.max(1,S)*640;hs.setAttribute("x1",w.toFixed(1)),hs.setAttribute("x2",w.toFixed(1))}const M=Ra($t);if(!g&&M===aa)return;aa=M;const f=x[M];if(La.textContent=`LAP ${String(f.lap).padStart(2,"0")}`,Ta.textContent=`${M} / ${x.length-1} 事件`,f.scState){const w=f.scState.startsWith("VSC"),L=f.scState.includes("RETURNING");sa.className=`rp-sc-banner is-show ${w?"is-vsc":"is-sc"}`,Ba.textContent=w?L?"🟡 VIRTUAL SAFETY CAR ENDING · 虚拟安全车即将结束":"🟡 VIRTUAL SAFETY CAR · 虚拟安全车出动":L?"🟡 SAFETY CAR IN THIS LAP · 本圈安全车进站":"🟡 SAFETY CAR DEPLOYED · 安全车已出动",Aa.textContent=`LAP ${f.lap} · ${jt($t)}`}else sa.className="rp-sc-banner";if(nt!==null&&f.order.includes(nt)){const w=f.order.indexOf(nt),L=t.get(nt),Y=w>0?(vt=t.get(f.order[w-1]))==null?void 0:vt.name:"领跑全场",Ft=w<f.order.length-1?(Dt=t.get(f.order[w+1]))==null?void 0:Dt.name:"队尾",J=(p[String(nt)]||{})[String(f.lap)]||[-1,-1];Qe.className="rp-focus-hud is-show",Qe.innerHTML=`<span>🎯 追踪中：<b>${n((L==null?void 0:L.name)||"")}</b> · <b>P${w+1}</b> · 前车 ${n(Y)} / 后车 ${n(Ft)} · 超车 ${f.ovCount.get(nt)||0} 次${J[0]>=0?` · 胎耗 ${J[0]}%`:""}${J[1]>=0?` · ERS ${J[1]}%`:""}</span><button type="button" class="rp-hud-clear" id="rpHudClear">取消追踪</button>`;const qt=Qe.querySelector("#rpHudClear");qt&&(qt.onclick=()=>{nt=null,St($t,!0)})}else Qe.className="rp-focus-hud";const q=Tt?16:3,P=[];for(let w=M;w>=0&&P.length<q;w--){const L=x[w].feedItem;L&&(nt!==null&&L.a!==nt&&L.b!==nt&&L.tag!=="START"&&L.tag!=="FINISH"&&L.tag!=="SC"&&L.tag!=="VSC"&&L.tag!=="GREEN"||P.push(L))}Pa.innerHTML=(P.length?P:[x[M].feedItem]).filter(Boolean).map((w,L)=>{const Y=w.tone==="pos"?"color-mix(in srgb,var(--pos) 14%,transparent)":w.tone==="neg"?"color-mix(in srgb,var(--neg) 14%,transparent)":w.tone==="warn"?"color-mix(in srgb,var(--warn) 18%,transparent)":w.tone==="fl"?"var(--flp-soft)":"var(--tonal)",Ft=w.tone==="pos"?"var(--pos)":w.tone==="neg"?"var(--neg)":w.tone==="warn"?"var(--warn)":w.tone==="fl"?"var(--flp)":"var(--tonal-ink)";return`<div style="display:flex;align-items:center;gap:8px;font-size:${L===0?"12.5px":"11.5px"};opacity:${L===0?"1":"0.72"};font-weight:${L===0?"600":"400"};">
            <span class="mono mut" style="font-size:10.5px;flex:none;">${jt(w.t)}·L${w.lap}</span>
            <span class="mono" style="padding:2px 7px;border-radius:999px;font-size:10px;font-weight:700;background:${Y};color:${Ft};flex:none;">${n(w.tag)}</span>
            <span style="color:var(--ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${n(w.txt)}</span>
          </div>`}).join(""),f.order.length,f.order.forEach((w,L)=>{var ma,ga;const Y=Kt.get(w);if(!Y)return;const Ft=f.retired.has(w),J=f.pitting.has(w),qt=(f.flashA===w||f.flashB===w)&&M>0,$e=nt===w,oa=nt!==null&&!$e;Y.style.transform=`translateY(${L*G}px)`,Y.classList.toggle("is-focused",$e),Y.classList.toggle("is-dimmed",oa&&!Ft),Y.style.opacity=Ft?"0.38":oa?"0.48":"1",Y.style.background=$e||L===0?"var(--tonal)":qt?"color-mix(in srgb, var(--accent) 12%, var(--surface-2))":"var(--surface-2)";const fs=Y.querySelector(".rp-pos");fs.textContent=Ft?"DNF":`P${L+1}`,fs.style.background=L===0?"var(--accent)":"var(--surface)",fs.style.color=L===0?"#fff":"var(--ink)";const[Na,Ha,za]=Ms(f.tyres.get(w)),ys=Y.querySelector(".rp-tyre");ys.textContent=Na,ys.style.background=Ha,ys.style.color=za;const Xe=f.lap>1?f.lap-1:$t>=S-1?f.lap:0,Se=Xe>0&&((ma=r.get(w))==null?void 0:ma.get(Xe))||0,ra=Y.querySelector(".rp-laptime");ra.textContent=Se>0?Fs(Se):"—";const ja=Se>0&&Se<=c+2,Ia=Xe>0&&((ga=m.get(w))==null?void 0:ga.get(Xe))||1/0;ra.className=`rp-laptime${ja?" is-fl":Se>0&&Se<=Ia?" is-pb":""}`;const ca=(p[String(w)]||{})[String(f.lap)]||(p[String(w)]||{})[String(Math.max(1,f.lap-1))]||[-1,-1],Le=ca[0],bs=ca[1],$s=Y.querySelector(".rp-wear-fill"),da=Y.querySelector(".rp-wear-txt");Le>=0?($s.style.width=`${Math.min(100,Le)}%`,$s.style.background=Le>=65?"#EF4444":Le>=40?"#F59E0B":"#22C55E",da.textContent=`${Le}%`):($s.style.width="0%",da.textContent="—");const pa=Y.querySelector(".rp-ers-fill"),ua=Y.querySelector(".rp-ers-txt");bs>=0?(pa.style.width=`${Math.min(100,bs)}%`,ua.textContent=`${bs}%`):(pa.style.width="0%",ua.textContent="—");const va=Y.querySelector(".rp-ov"),ha=f.ovCount.get(w)||0;f.flHolder===w?va.innerHTML='<span class="fl-purple" style="font-size:10px;padding:2px 6px;">FL</span>':va.textContent=ha>0?`超${ha}`:"";const Bt=Y.querySelector(".rp-delta");if(J)Bt.textContent="PIT",Bt.style.color="var(--warn)";else if(Ft)Bt.textContent="OUT",Bt.style.color="var(--neg)";else{const ts=(a.get(w)||L+1)-(L+1);ts>0?(Bt.textContent=`▲+${ts}`,Bt.style.color="var(--pos)"):ts<0?(Bt.textContent=`▼${ts}`,Bt.style.color="var(--neg)"):(Bt.textContent="—",Bt.style.color="var(--ink-3)")}})},Ee=()=>{be=!1,oe&&(cancelAnimationFrame(oe),oe=0),Fe.innerHTML=Je,Fe.setAttribute("aria-label","播放")},ia=u=>{if(!be)return;const g=Math.min(.1,(u-ms)/1e3);ms=u;const M=$t+g*na;if(M>=S){St(S,!0),Ee();return}St(M),oe=requestAnimationFrame(ia)},xs=()=>{$t>=S-.1&&St(0,!0),be=!0,Fe.innerHTML=ps,Fe.setAttribute("aria-label","暂停"),ms=performance.now(),oe=requestAnimationFrame(ia)},la=u=>{Tt=u,z.classList.toggle("is-fullscreen",u),document.documentElement.classList.toggle("rp-focus-open",u),document.body.style.overflow=u?"hidden":"",u?(de.innerHTML=fe,de.setAttribute("aria-label","退出专注全屏"),de.title="退出专注全屏 (Esc)"):(de.textContent="⛶ 专注全屏",de.setAttribute("aria-label","进入专注全屏"),de.title="单屏全览全部车手（Esc 退出）"),requestAnimationFrame(()=>{gs(),St($t,!0)})};cs=(u,g=!0,M=!0)=>{M&&!Tt?la(!0):Ke&&!Tt&&Ke.scrollIntoView({behavior:"smooth",block:"start"}),St(Math.max(0,Number(u)||0),!0),g&&!be&&xs()},Fe.onclick=()=>{be?Ee():xs()},Fa.onclick=()=>{Ee(),St(0,!0)},de.onclick=()=>la(!Tt),us.oninput=()=>{Ee(),St(Number(us.value),!0)},vs&&(vs.onclick=u=>{const g=vs.getBoundingClientRect(),M=Math.max(0,Math.min(1,(u.clientX-g.left)/Math.max(1,g.width)));Ee(),St(M*S,!0)}),z.querySelectorAll("#rpSpeedBtns [data-spd]").forEach(u=>{u.onclick=()=>{na=Number(u.dataset.spd),z.querySelectorAll("#rpSpeedBtns [data-spd]").forEach(g=>g.classList.toggle("is-tonal",g===u))}}),z.querySelectorAll("#rpHlBar [data-hlt]").forEach(u=>{u.onclick=()=>{St(Number(u.dataset.hlt),!0),be||xs()}}),Kt.forEach((u,g)=>{u.onclick=()=>{nt=nt===g?null:g,St($t,!0)}}),Ye=()=>{Tt&&(gs(),St($t,!0))},window.addEventListener("resize",Ye),gs(),St(0,!0)}else Ke&&(Ke.style.display="none");const ds=s.querySelector("#eventInsightsWrap"),Es=s.querySelector("#legacyCombatGrid"),Ls=s.querySelector("#rhythmCard");if(ds&&ct){Ls&&(Ls.style.display="none"),Es&&(Es.style.gridTemplateColumns="1fr");const t=(ct.battles||[]).length?(ct.battles||[]).map(i=>`
            <div class="ei-row">
              <div class="ei-row-main">
                <div class="ei-row-title">
                  <span>${n(i.aName)} vs ${n(i.bName)}</span>
                  <span class="ei-badge-pos ei-badge-up">${i.exchanges} 次互超</span>
                </div>
                <div class="ei-row-sub">L${i.lapStart}${i.lapEnd>i.lapStart?`–L${i.lapEnd}`:""} · 持续 ${i.dur}s · 胜出 <b>${n(i.winnerName)}</b>${i.zones&&i.zones.length?` · ${n(i.zones.join(" / "))}`:""}</div>
              </div>
              <button type="button" class="ei-jump" data-jump="${Math.max(0,i.tStart-2)}">▶ ${jt(i.tStart)}</button>
            </div>`).join(""):'<p class="mut" style="font-size:12.5px;margin-top:8px;">本场暂无多回合往复缠斗。</p>',e=ct.lead_timeline&&ct.lead_timeline.leaders||[],a=ct.lead_timeline&&ct.lead_timeline.changes||[],d=["#0B57D0","#7C5CFF","#EC799B","#0C8A67","#F59E0B","#64748B"],l=e.length?`<div class="ei-lead-bar">${e.map((i,R)=>`<span style="width:${Math.max(3,i.pct)}%;background:${d[R%d.length]};" title="${n(i.name)} · ${qs(i.sec)} (${i.pct}%)"></span>`).join("")}</div>`:"",r=e.slice(0,5).map((i,R)=>`
        <div class="ei-row">
          <div class="ei-row-main">
            <div class="ei-row-title"><i class="tdot" style="background:${d[R%d.length]};"></i><span>${n(i.name)}</span></div>
            <div class="ei-row-sub">领跑 ${i.stints} 段 · 全场占比 ${i.pct}%</div>
          </div>
          <span class="mono" style="font-weight:800;font-size:13px;color:var(--ink);">${qs(i.sec)}</span>
        </div>`).join(""),m=a.length?`<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;">${a.slice(0,4).map(i=>`<button type="button" class="ei-jump" data-jump="${Math.max(0,i.t-2)}" title="${n(i.fromName)} → ${n(i.toName)}">▶ L${i.lap} ${n(i.toName)} 登顶</button>`).join("")}</div>`:"",c=ct.start_15s||[],p=c.filter(i=>i.gain15s>0).slice(0,4),o=[...c].sort((i,R)=>i.gain15s-R.gain15s).filter(i=>i.gain15s<0).slice(0,3),$=[...p,...o].map(i=>{const R=i.gain15s>0,tt=i.gainL1-i.gain15s;return`<div class="ei-row">
          <div class="ei-row-main">
            <div class="ei-row-title">
              <span>${n(i.name)}</span>
              <span class="ei-badge-pos ${R?"ei-badge-up":"ei-badge-dn"}">15s ${R?`+${i.gain15s}`:i.gain15s}</span>
            </div>
            <div class="ei-row-sub">P${i.grid} → 15s P${i.pos15s} → 首圈末 P${i.posL1}（首圈后段 ${tt>=0?`+${tt}`:tt}）</div>
          </div>
          <button type="button" class="ei-jump" data-jump="0">▶ 看发车</button>
        </div>`}).join(""),x=[...ct.pit_cycles||[]].sort((i,R)=>R.netGain-i.netGain).slice(0,3),k=(ct.incidents||[]).slice(0,3),T=[...x.map(i=>`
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
          </div>`),...k.map(i=>`
          <div class="ei-row">
            <div class="ei-row-main">
              <div class="ei-row-title">
                <span>💥 ${n(i.aName)} × ${n(i.bName)}</span>
                ${i.forcedPit?'<span class="ei-badge-pos ei-badge-dn">疑似受损进站</span>':""}
              </div>
              <div class="ei-row-sub">L${i.lap} · 20s 内位次损失：${n(i.aName)} -${i.aDrop} / ${n(i.bName)} -${i.bDrop}</div>
            </div>
            <button type="button" class="ei-jump" data-jump="${Math.max(0,i.t-2)}">▶ ${jt(i.t)}</button>
          </div>`)].join("");ds.innerHTML=`
        <div class="ei-grid">
          <div class="card">
            <div class="card-head"><h3>⚔️ 宿敌缠斗榜（事件级往复攻防）</h3><span class="pill is-tonal">${(ct.battles||[]).length} 场焦灼对决</span></div>
            <div class="ei-list">${t}</div>
          </div>
          <div class="card">
            <div class="card-head"><h3>👑 精确领跑时长与 P1 易主</h3><span class="pill">${a.length} 次领跑易主</span></div>
            ${l}
            <div class="ei-list">${r}</div>
            ${m}
          </div>
          <div class="card">
            <div class="card-head"><h3>🚀 发车 15 秒火箭榜 vs 首圈末</h3><span class="pill">熄灯 0–15s 实测</span></div>
            <div class="ei-list">${$}</div>
          </div>
          <div class="card">
            <div class="card-head"><h3>🔧 进站净得失与事故连锁</h3><span class="pill">Undercut / 碰撞波及</span></div>
            <div class="ei-list">${T||'<p class="mut" style="font-size:12.5px;">本场无显著进站或碰撞连锁波动。</p>'}</div>
          </div>
        </div>`,ds.querySelectorAll("[data-jump]").forEach(i=>{i.onclick=()=>{cs&&cs(Number(i.dataset.jump),!0,!0)}})}const Ts=()=>s.querySelectorAll(".g-select.is-open").forEach(t=>t.classList.remove("is-open"));document.addEventListener("click",Ts);const Bs=t=>{if(t.key==="Escape"&&(s.querySelectorAll(".g-select.is-open").forEach(e=>e.classList.remove("is-open")),z&&z.classList.contains("is-fullscreen"))){z.classList.remove("is-fullscreen"),document.documentElement.classList.remove("rp-focus-open"),document.body.style.overflow="";const e=z.querySelector("#rpFocusBtn");e&&(e.textContent="⛶ 专注全屏")}};return document.addEventListener("keydown",Bs),Ue(),()=>{oe&&cancelAnimationFrame(oe),Ye&&window.removeEventListener("resize",Ye),document.documentElement.classList.remove("rp-focus-open"),document.body.style.overflow="",document.removeEventListener("click",Ts),document.removeEventListener("keydown",Bs)}}return ue(st,kt)}const ln={key:0,class:"wrap"},on={class:"wrap sec-nav-wrap"},rn={class:"sec-nav","aria-label":"章节导航"},cn=["href","onClick"],dn={class:"sn-fab-shell"},pn={key:0,class:"sn-fab-menu",role:"menu","aria-label":"快速跳转章节"},un={class:"sn-fab-head"},vn={class:"sn-fab-grid"},hn=["onClick"],mn=["aria-expanded"],gn={class:"sn-fab-ico","aria-hidden":"true"},xn={class:"sn-fab-lbl"},fn=fa({__name:"ProtoRaceView",props:{payload:{},leagueLabel:{},embedded:{type:Boolean}},setup(s){const st=s,kt=Be(null),_t=Be("sec-results"),it=Be(!1);let B=null;const n=[{id:"sec-results",label:"成绩积分"},{id:"sec-replay",label:"实时重放"},{id:"sec-speed",label:"极速"},{id:"sec-ers",label:"ERS"},{id:"sec-qual",label:"排位"},{id:"sec-overtakes",label:"超车缠斗"},{id:"sec-charts",label:"节奏图表"},{id:"sec-strategy",label:"策略进站"},{id:"sec-telemetry",label:"深度遥测"},{id:"sec-thesis",label:"主线时间"},{id:"sec-takeaways",label:"结论"},{id:"sec-drivers",label:"车手详评"},{id:"sec-compare",label:"对决雷达"}];function Pt(){var lt;return((lt=n.find(N=>N.id===_t.value))==null?void 0:lt.label)||"章节导航"}function Z(lt){var A;const N=(A=kt.value)==null?void 0:A.querySelector("#"+lt);N&&(_t.value=lt,it.value=!1,N.scrollIntoView({behavior:"smooth",block:"start"}))}function Ot(){if(!kt.value)return;const lt=window.scrollY+180;let N=n[0].id;for(const A of n){const Ct=kt.value.querySelector("#"+A.id);Ct&&Ct.getBoundingClientRect().top+window.scrollY<=lt&&(N=A.id)}_t.value=N}async function Zt(){var A,Ct,pe,_;if(B==null||B(),B=null,await Ua(),!kt.value||!((A=st.payload)!=null&&A.analysis))return;const lt=an((Ct=st.payload.record)==null?void 0:Ct.track_id);let N="";if(lt)try{const b=await fetch(lt);b.ok&&(N=await b.text())}catch{}try{B=nn(kt.value,st.payload,N,{leagueLabel:st.leagueLabel||((_=(pe=st.payload.record)==null?void 0:pe.league)==null?void 0:_.toUpperCase())||"RINACE"})}catch(b){console.error("[ProtoRaceView]",b)}}return Da(()=>st.payload,()=>{Zt()}),Oa(()=>{Zt(),window.addEventListener("scroll",Ot,{passive:!0})}),Ga(()=>{B==null||B(),window.removeEventListener("scroll",Ot)}),(lt,N)=>(V(),K("div",{ref_key:"rootEl",ref:kt,class:"proto-race-root"},[s.embedded?wt("",!0):(V(),K("div",ln,[...N[3]||(N[3]=[v("section",{id:"hero",class:"hero","aria-label":"赛事概览"},null,-1)])])),v("div",on,[v("nav",rn,[(V(),K(Te,null,es(n,A=>v("a",{key:A.id,href:`#${A.id}`,class:ss(["sn-pill",{"is-active":_t.value===A.id}]),onClick:Va(Ct=>Z(A.id),["prevent"])},O(A.label),11,cn)),64))])]),it.value?(V(),K("div",{key:1,class:"sn-fab-backdrop",onClick:N[0]||(N[0]=A=>it.value=!1)})):wt("",!0),v("div",dn,[it.value?(V(),K("div",pn,[v("div",un,[N[4]||(N[4]=v("span",null,"章节导航",-1)),v("button",{type:"button",class:"sn-fab-close","aria-label":"关闭导航",onClick:N[1]||(N[1]=A=>it.value=!1)},"✕")]),v("div",vn,[(V(),K(Te,null,es(n,A=>v("button",{key:A.id,type:"button",class:ss(["sn-fab-item",{"is-active":_t.value===A.id}]),onClick:Ct=>Z(A.id)},O(A.label),11,hn)),64))])])):wt("",!0),v("button",{type:"button",class:"sn-fab-btn","aria-expanded":it.value?"true":"false","aria-label":"打开章节导航",onClick:N[2]||(N[2]=A=>it.value=!it.value)},[v("span",gn,O(it.value?"✕":"☰"),1),v("span",xn,O(Pt()),1)],8,mn)]),N[5]||(N[5]=Wa('<div class="wrap"><section id="sec-results" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Results &amp; Championship</span><h2 class="sec-title">正赛成绩与本场积分变化</h2></div><p class="sec-lead">发车位置到最终名次的完整演变、轮胎策略与本场对赛季积分榜的真实冲击，横向并排呈现。</p></div><div class="grid-results"><div class="card" id="resultsCard"></div><div class="card" id="champCard"></div></div></section><section id="sec-replay" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Event-Driven Live Replay · Lights Out to Chequered Flag</span><h2 class="sec-title">基于事件的实时名次演变动画</h2></div><p class="sec-lead">依据每一条毫秒级超车、进站、换胎、最快圈与退赛事件实时还原从熄灯发车到格子旗冲线的完整位置演变。</p></div><div class="card has-rim" id="replayCard"></div></section><section id="sec-speed" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Speed Trap · Interactive Gauge</span><h2 class="sec-title">车手极速仪表盘</h2></div><p class="sec-lead">支持点击右侧榜单或使用仪表盘左右箭头（← / →）切换车手，直观读取直道尾速与全场极速差。</p></div><div class="card has-rim cockpit" id="speedCockpit"></div></section><section id="sec-ers" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Energy Management · ERS Gauge</span><h2 class="sec-title">能量管理（ERS）仪表盘</h2></div><p class="sec-lead">在部署量相当的前提下，回收越多说明能量管理越高效；支持左右切换车手检视单圈峰值与最低余电。</p></div><div class="card cockpit" id="ersCockpit"></div></section><section id="sec-qual" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Qualifying · Sector Gauge</span><h2 class="sec-title">排位赛与分段紫标仪表</h2></div><p class="sec-lead">紫色标注全场最快排位圈与 S1 / S2 / S3 最快计时段，左右切换车手对照与杆位差距。</p></div><div class="card cockpit" id="qualCockpit"></div></section><section id="sec-overtakes" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Overtakes · Rhythm · Combat</span><h2 class="sec-title">超车战、逐圈节奏与缠斗热点</h2></div><p class="sec-lead">有效赛道超车与进站让位严格拆离，左侧仪表可切换检视每位车手的超车 / 被超 / 全场占比。</p></div><div class="card cockpit" id="overtakeCockpit"></div><div id="eventInsightsWrap" style="margin-top:18px;"></div><div class="grid-2" id="legacyCombatGrid" style="margin-top:18px;"><div class="card" id="rhythmCard"></div><div class="card" id="combatCard"></div></div></section><section id="sec-charts" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Charts · Pace · Sectors</span><h2 class="sec-title">比赛进程图表与分段时间节奏</h2></div><p class="sec-lead">位置走势与逐圈圈速共用同一组关注车手开关；下方可按 S1 / S2 / S3 / 均速 / 末段漂移切换仪表。</p></div><div class="card"><div id="chartDriverChips" class="chip-bar"></div><div class="grid-2"><div class="sub-card" id="posChartCard"></div><div class="sub-card" id="paceChartCard"></div></div></div><div class="card cockpit" style="margin-top:18px;" id="paceCockpit"></div></section><section id="sec-strategy" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Strategy · Stint Map · Pit &amp; Penalties</span><h2 class="sec-title">策略分档、轮胎时间轴与进站/车损/判罚</h2></div><p class="sec-lead">保留 png-race-report 完整两层策略口径，配逐圈胎段图与四维拆解。</p></div><div class="card" id="stintMapCard"></div><div class="card" style="margin-top:18px;" id="strategyCard"></div><div class="grid-4" style="margin-top:18px;" id="minedBento"></div></section><section id="sec-telemetry" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Deep Telemetry · Wear · Fuel · Slipstream · Assists</span><h2 class="sec-title">深度遥测：四轮胎损、燃油策略、尾流增益与辅助分布</h2></div><p class="sec-lead">直接从 PnG 逐圈遥测帧挖掘的高阶维度：跨胎段四轮胎损率、逐圈耗油余量、干净空气 vs 尾流极速与辅助配置。</p></div><div class="grid-2"><div class="card" id="tyreWearCard"></div><div class="card" id="fuelCard"></div></div><div class="grid-2" style="margin-top:18px;"><div class="card" id="slipstreamCard"></div><div class="card" id="assistsCard"></div></div></section><section id="sec-thesis" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Thesis · Weather · Race Flow</span><h2 class="sec-title">本场主线、天气约束与正赛时间线</h2></div><p class="sec-lead">三张主线判定卡 + 起步胎/配方分布与逐圈天空色带 + 关键圈里程碑。</p></div><div class="grid-2"><div class="card" id="thesisCard"></div><div class="card" id="weatherCard"></div></div><div class="card" style="margin-top:18px;" id="timelineCard"></div></section><section id="sec-takeaways" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Takeaways · Gauge Carousel</span><h2 class="sec-title">本场核心结论</h2></div><p class="sec-lead">完整保留 png-race-report 引擎输出的全部带证据结论，桌面 3 联 / 移动单卡平滑左右切换。</p></div><div id="takeawaysWrap"></div></section><section id="sec-drivers" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Driver Evaluations · 8-Dim Gauge</span><h2 class="sec-title">车手详评仪表盘（全量车手）</h2></div><p class="sec-lead">左右切换车手查看 8 维综合评分环与完整排位 / 正赛 / ERS 逐段详评，也可一键展开全览。</p></div><div class="card has-rim" id="driverCockpitWrap"></div></section><section id="sec-compare" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Head to Head · 8-Dim Radar</span><h2 class="sec-title">车手对决雷达与七项硬指标</h2></div><p class="sec-lead">任选两位车手或点选本场真实缠斗对决，八维雷达叠加与七项数据并排对比。</p></div><div class="card" id="compareCard"></div></section></div>',1))],512))}}),yn={key:0,class:"wrap"},bn={key:2,class:"wrap r-err"},$n={key:3,class:"wrap ro-shell"},Sn={key:0,class:"hero ro-hero"},wn={class:"hero-left"},kn={class:"eyebrow-row"},_n={key:0,class:"pill mono"},Cn={class:"pill mono"},Mn={class:"title-row"},qn={class:"hero-en"},Fn={class:"title-side"},En={class:"title-zh"},Ln={class:"hero-lead"},Tn={class:"hero-right"},Bn={class:"stat-pod"},An={class:"stat-orb orb-blue"},Pn={class:"stat-pod"},Rn={class:"stat-orb orb-purple is-wide"},Nn={class:"sec"},Hn={class:"card"},zn={class:"tbl-wrap"},jn={class:"rtbl"},In={key:0},Dn={key:1,class:"r"},On={class:"mono"},Gn={key:0,class:"mut"},Vn={key:1,class:"r mono"},Wn={class:"pill ro-st"},Un={class:"r mono"},Yn={key:0,class:"card"},Kn={class:"card-head"},Zn={class:"pill is-tonal"},Jn={key:0,class:"ro-sum"},Qn={class:"tbl-wrap"},Xn={class:"rtbl"},ti={class:"mono"},ei={class:"r mono"},si={class:"r mono"},ai=fa({__name:"RacePage",props:{seasonKey:{},slug:{},initialPayload:{},embedded:{type:Boolean}},setup(s){const st=s,kt=Ya(),_t=At(()=>kt.value.seasons.find(_=>_.key===st.seasonKey)),it=At(()=>kt.value.races.find(_=>_.slug===st.slug)),B=Be(null),n=At(()=>st.initialPayload??B.value),Pt=Be("");Ka(async()=>{if(!st.initialPayload){B.value=null,Pt.value="";try{B.value=await Za(st.slug)}catch(_){Pt.value=_ instanceof Error?_.message:String(_)}}});const Z=At(()=>{var _;return((_=n.value)==null?void 0:_.record)??null}),Ot=At(()=>{var _;return((_=n.value)==null?void 0:_.analysis)??null}),Zt=At(()=>{var _;return((_=Ot.value)==null?void 0:_.situation)??null}),lt={FINISHED:"完赛",DNF:"退赛",DSQ:"取消资格",DNS:"未发车",DNF_RETIRED:"退赛"},N=At(()=>{var _;return(((_=Z.value)==null?void 0:_.results)??[]).map(b=>({...b,posLabel:b.pos??"—",gridLabel:b.grid!=null?`P${b.grid}`:"—",statusLabel:lt[String(b.status??"")]??b.status??"—",ptsLabel:b.league_points??b.game_points??"—"}))}),A=At(()=>{var _;return(((_=Z.value)==null?void 0:_.results)??[]).some(b=>b.team)}),Ct=At(()=>{var _;return(((_=Z.value)==null?void 0:_.results)??[]).some(b=>b.grid!=null)}),pe=At(()=>{var ht,Lt;const _=_t.value;if(_)return[{label:_.leagueName,to:`/${_.league}/`},{label:`${_.seasonName} · ${_.divisionName||"正赛"}`,to:_.seasonPath},{label:((ht=it.value)==null?void 0:ht.track)||st.slug}];const b=kt.value.leagues.find(ue=>{var H;return ue.id===((H=it.value)==null?void 0:H.league)});return[...b?[{label:b.name,to:b.path}]:[],{label:((Lt=it.value)==null?void 0:Lt.track)||st.slug}]});return(_,b)=>{var Et,ht,Lt,ue,H,ot;return V(),K(Te,null,[s.embedded?wt("",!0):(V(),K("div",yn,[xa(en,{items:pe.value},null,8,["items"])])),n.value&&Ot.value&&Zt.value?(V(),Ja(fn,{key:1,payload:n.value,"league-label":_t.value?`${_t.value.leagueName} ${_t.value.seasonName}`:((ht=(Et=Z.value)==null?void 0:Et.league)==null?void 0:ht.toUpperCase())||"RINACE",embedded:s.embedded},null,8,["payload","league-label","embedded"])):Pt.value?(V(),K("p",bn,O(Pt.value),1)):Z.value&&!Ot.value?(V(),K("div",$n,[s.embedded?wt("",!0):(V(),K("section",Sn,[v("div",wn,[v("div",kn,[b[0]||(b[0]=v("span",{class:"pill is-tonal"},"RACE · 官方赛果版",-1)),Z.value.round!=null?(V(),K("span",_n,"ROUND "+O(Z.value.round),1)):wt("",!0),v("span",Cn,O(Z.value.date),1)]),v("div",Mn,[v("h1",qn,O((Z.value.track_en||Z.value.track||"").toUpperCase()),1),v("div",Fn,[v("span",En,O(Z.value.track),1),b[1]||(b[1]=v("span",{class:"title-sub mono"},"RESULT ONLY · NO TELEMETRY",-1))])]),v("p",Ln," 本站仅有"+O(((Lt=Z.value.source)==null?void 0:Lt.official)||"官方结算")+"提供的最终成绩，暂无 PnG 遥测归档，因此不展示圈速/轮胎/超车遥测图表。 ",1)]),v("div",Tn,[v("div",Bn,[v("span",An,O(N.value.length),1),b[2]||(b[2]=v("div",{class:"stat-meta"},[v("b",null,"参赛车手"),v("span",null,"官方完赛名单")],-1))]),v("div",Pn,[v("span",Rn,O(((ue=N.value[0])==null?void 0:ue.name)||"—"),1),b[3]||(b[3]=v("div",{class:"stat-meta"},[v("b",null,"分站冠军"),v("span",null,"P1 WINNER")],-1))])])])),v("section",Nn,[b[9]||(b[9]=v("div",{class:"sec-head"},[v("div",null,[v("span",{class:"sec-eyebrow"},"OFFICIAL RESULT"),v("h2",{class:"sec-title"},"官方正赛成绩")])],-1)),v("div",{class:ss((H=n.value)!=null&&H.championship?"grid-results":"")},[v("div",Hn,[v("div",zn,[v("table",jn,[v("thead",null,[v("tr",null,[b[4]||(b[4]=v("th",null,"名次",-1)),b[5]||(b[5]=v("th",null,"车手",-1)),A.value?(V(),K("th",In,"车队")):wt("",!0),Ct.value?(V(),K("th",Dn,"发车")):wt("",!0),b[6]||(b[6]=v("th",null,"状态",-1)),b[7]||(b[7]=v("th",{class:"r"},"积分",-1))])]),v("tbody",null,[(V(!0),K(Te,null,es(N.value,C=>(V(),K("tr",{key:C.name},[v("td",On,[v("b",null,O(C.posLabel),1)]),v("td",null,[xa(sn,{name:C.name,color:Qa(tn)(C.team)},null,8,["name","color"])]),A.value?(V(),K("td",Gn,O(C.team||"—"),1)):wt("",!0),Ct.value?(V(),K("td",Vn,O(C.gridLabel),1)):wt("",!0),v("td",null,[v("span",Wn,O(C.statusLabel),1)]),v("td",Un,[v("b",null,O(C.ptsLabel),1)])]))),128))])])])]),(ot=n.value)!=null&&ot.championship?(V(),K("div",Yn,[v("div",Kn,[v("h3",null,O(n.value.championship.isFinal?"赛季收官积分榜":"本场后积分榜"),1),v("span",Zn,"R"+O(n.value.championship.round),1)]),n.value.championship.summary?(V(),K("p",Jn,O(n.value.championship.summary),1)):wt("",!0),v("div",Qn,[v("table",Xn,[b[8]||(b[8]=v("thead",null,[v("tr",null,[v("th",null,"#"),v("th",null,"车手"),v("th",{class:"r"},"变化"),v("th",{class:"r"},"本场"),v("th",{class:"r"},"总分")])],-1)),v("tbody",null,[(V(!0),K(Te,null,es(n.value.championship.top.slice(0,12),C=>(V(),K("tr",{key:C.name},[v("td",ti,O(C.pos),1),v("td",null,[v("b",null,O(C.name),1)]),v("td",{class:ss(["r mono",C.delta>0?"pos-up":C.delta<0?"pos-dn":"mut"])},O(C.delta>0?`+${C.delta}`:C.delta<0?String(C.delta):"—"),3),v("td",ei,"+"+O(C.gain),1),v("td",si,[v("b",null,O(C.after),1)])]))),128))])])])])):wt("",!0)],2)])])):wt("",!0)],64)}}}),pi=Xa(ai,[["__scopeId","data-v-39cefdb8"]]);export{pi as default};
