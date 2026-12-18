import{d as Mt,l as Gt,f as Wt,g as Vt,o as N,c as I,b as u,i as xs,F as Pe,h as Ge,t as z,k as Ut,n as We,s as Kt,j as Re,O as Yt,u as Zt,K as Jt,z as Qt,a as Ft,y as Xt,v as sa,x as Cs,_ as ea}from"./index-Bwer90m8.js";import{t as ta}from"./teams-BoJAcNT1.js";import{B as aa}from"./Breadcrumbs-ImT5nLsO.js";import{D as na}from"./DriverName-B8Vnngbb.js";import{t as la}from"./trackOutline-6qFfK5T2.js";function ia(t,V,us="",bs={}){if(!t||!V||!V.analysis)return()=>{};const es={"Aston Martin '26":"#229971","Audi '26":"#E11D48","Haas '26":"#94A3B8","Ferrari '26":"#DC2626","Mercedes '26":"#06B6D4","Red Bull Racing '26":"#2563EB","Mclaren '26":"#F97316","McLaren '26":"#F97316","Alpine '26":"#EC4899","Williams '26":"#0284C7",RB:"#6366F1","Cadillac '26":"#CA8A04"},q=C=>es[C]||"#64748B",l=C=>String(C??"").replace(/[&<>"']/g,X=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[X]),$s={Soft:"软胎",Medium:"中性胎",Hard:"硬胎",Inter:"半雨胎",Wet:"全雨胎"},H={Soft:"S",Medium:"M",Hard:"H",Inter:"I",Wet:"W"},ts={Clear:"晴","Light Cloud":"少云",Overcast:"阴","Light Rain":"小雨","Heavy Rain":"大雨",Storm:"暴雨"},U={"track-limits":"赛道限制","multiple-warnings":"累计警告",collision:"碰撞相关",warning:"警告","illegal-overtake":"非法超车","pit-procedure":"进站程序",other:"其他"},K={dry:"干地作战",wet:"湿地雨战",mixed:"干湿转换"},vs={stop_count:"停站次数与窗口",pit_timing:"进站时机",tyre_life:"轮胎寿命",weather:"天气变化",pure_pace:"纯粹速度"},hs=[{key:"pace_score",label:"圈速",w:20,color:"#0EA5E9"},{key:"consistency_score",label:"稳定",w:12,color:"#3B82F6"},{key:"safety_score",label:"安全",w:12,color:"#10B981"},{key:"racecraft_score",label:"缠斗",w:12,color:"#8B5CF6"},{key:"qual_score",label:"排位",w:10,color:"#EC4899"},{key:"pit_score",label:"进站",w:10,color:"#F59E0B"},{key:"tyre_score",label:"胎管",w:12,color:"#14B8A6"},{key:"ers_score",label:"ERS",w:12,color:"#6366F1"}],Os={"Pit Straight":{x:64,y:80.5,label:"Pit Straight"},"S1 区段":{x:16,y:45,label:"S1"},Hairpin:{x:31.5,y:34,label:"T6 Hairpin"},"S2 区段":{x:58,y:34,label:"S2"},"S3 区段":{x:102,y:39,label:"S3"}};let Rs=0;function x({id:C,redFromFrac:X=-1,ticks:g=[],stops:L=null}){const A=C||`sg${++Rs}`,D=150,O=150,y=118,P=139,rs=135,zs=270,ys=(as,ns)=>[D+as*Math.cos(ns*Math.PI/180),O+as*Math.sin(ns*Math.PI/180)],Gs=(as,ns)=>{const[Ks,cs]=ys(y,as),[Ys,ae]=ys(y,ns),ls=ns-as>180?1:0;return`M ${Ks.toFixed(2)} ${cs.toFixed(2)} A ${y} ${y} 0 ${ls} 1 ${Ys.toFixed(2)} ${ae.toFixed(2)}`},Hs=Gs(rs,rs+zs),Ws=X>0?Gs(rs+zs*X,rs+zs):"",Vs=(L||[["0%","#0EA5E9"],["34%","#2563EB"],["66%","#7C5CFF"],["88%","#EC4899"],["100%","#EF445B"]]).map(([as,ns])=>`<stop offset="${as}" stop-color="${ns}"/>`).join("");let Us="";return g.length&&g.forEach((as,ns)=>{const Ks=rs+ns/Math.max(1,g.length-1)*zs,[cs,Ys]=ys(127,Ks),[ae,ls]=ys(131,Ks),[ne,Fs]=ys(P,Ks);Us+=`<line x1="${cs.toFixed(1)}" y1="${Ys.toFixed(1)}" x2="${ae.toFixed(1)}" y2="${ls.toFixed(1)}" stroke="var(--ink-3)" stroke-width="1.6" stroke-linecap="round" opacity=".42"/>`,Us+=`<text x="${ne.toFixed(1)}" y="${Fs.toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-family="var(--mono)" font-size="10.5" font-weight="600" fill="var(--ink-3)">${l(as)}</text>`}),`<svg viewBox="0 0 300 300" aria-hidden="true" data-gauge-id="${A}">
      <defs>
        <linearGradient id="${A}grad" gradientUnits="userSpaceOnUse" x1="56" y1="244" x2="244" y2="244">${Vs}</linearGradient>
      </defs>
      <path d="${Hs}" fill="none" stroke="var(--track-off)" stroke-width="13" stroke-linecap="round" pathLength="100"/>
      ${Ws?`<path d="${Ws}" fill="none" stroke="color-mix(in srgb, #EF445B 24%, var(--track-off))" stroke-width="13" stroke-linecap="round"/>`:""}
      <path class="g-arc-fill" d="${Hs}" fill="none" stroke="url(#${A}grad)" stroke-width="13" stroke-linecap="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/>
      ${Us}
      <g class="g-ptr-wrap" style="transform:rotate(-135deg)">
        <circle cx="150" cy="48" r="4.8" fill="var(--ui)"/>
      </g>
    </svg>`}const m=new WeakMap;function Ss(C,X,g,L,A){const D=Math.max(.02,Math.min(1,X)),O=C.querySelector(".g-arc-fill"),y=C.querySelector(".g-ptr-wrap");if(O&&(O.style.strokeDashoffset=(100-D*100).toFixed(2)),y&&(y.style.transform=`rotate(${(-135+D*270).toFixed(2)}deg)`),g&&typeof L=="number"&&!Number.isNaN(L)){const P=m.get(g);P!=null&&P.raf&&cancelAnimationFrame(P.raf);const rs=(P==null?void 0:P.val)??L;if(window.matchMedia("(prefers-reduced-motion: reduce)").matches||Math.abs(L-rs)<1e-4){g.textContent=A(L),m.set(g,{val:L,raf:0});return}const ys=performance.now(),Gs=420,Hs=ce=>{const Vs=Math.min(1,(ce-ys)/Gs),Us=1-Math.pow(1-Vs,3),as=rs+(L-rs)*Us;if(g.textContent=A(as),Vs<1){const ns=requestAnimationFrame(Hs);m.set(g,{val:as,raf:ns})}else g.textContent=A(L),m.set(g,{val:L,raf:0})},Ws=requestAnimationFrame(Hs);m.set(g,{val:rs,raf:Ws})}else g&&A&&(g.textContent=A(L))}function os(C){C&&(C.classList.remove("g-swap-anim"),C.offsetWidth,C.classList.add("g-swap-anim"))}function ks(C){if(C==null)return"—";const X=Math.floor(C/60),g=(C-X*60).toFixed(3).padStart(6,"0");return`${X}:${g}`}function te(C,X){var et,tt,at,nt,lt,it,ot,rt,ct,dt,pt,ut,vt,ht,mt,gt,xt,yt,ft,bt,$t;const g=C.record,L=C.analysis,A=L.session,D=L.overall,O=L.situation,y=L.drivers,P=C.championship,rs=new Map(y.map(s=>[s.name,s])),zs=(A.track_en||"LUSAIL").replace(/losail/i,"LUSAIL").toUpperCase(),ys=/LUSAIL|LOSAIL|QATAR/i.test(zs),Gs=(X||"").match(/viewBox="([^"]+)"/i),Hs=Gs?Gs[1]:"0 0 121 85",Ws=(X||"").match(/<svg[^>]*>([\s\S]*?)<\/svg>/i),ce=Ws?Ws[1]:"",Vs=ce.replace(/fill="currentColor"/g,'fill="url(#heroTrackGrad)"'),Us=g.results.slice(0,3).map((s,e)=>`
      <div class="pod-chip">
        <span class="pod-rank ${e===0?"p1":""}">P${s.pos}</span>
        <div class="pod-info">
          <b class="drv-id">${l(s.name)}</b>
          <span>${l(s.team||"")}</span>
        </div>
        <span class="pod-pts">${s.league_points??s.game_points??0} PTS</span>
      </div>`).join(""),as=Object.entries(D.penalty_causes||{}).sort((s,e)=>e[1]-s[1]).slice(0,2).map(([s,e])=>`${U[s]||s} ${e}`).join(" · "),ns=t.querySelector("#hero");ns&&(ns.innerHTML=`
      ${Vs?`<div class="hero-bg-track" aria-hidden="true"><svg viewBox="${Hs}" fill="none"><defs><linearGradient id="heroTrackGrad" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stop-color="#0EA5E9"/><stop offset="36%" stop-color="#3B82F6"/><stop offset="70%" stop-color="#8B5CF6"/><stop offset="100%" stop-color="#EC4899"/></linearGradient></defs>${Vs}</svg></div>`:""}
      <div>
        <div class="eyebrow-row">
          <span class="pill is-tonal">${l(bs.leagueLabel||"RINACE")} · ROUND ${g.round??"—"}</span>
          <span class="pill">${l(A.date)}</span>
          <span class="pill">${A.field_size} 车 · ${A.total_laps} 圈</span>
          <span class="pill">气温 ${A.air_temp}°C / 地温 ${A.track_temp}°C</span>
        </div>
        <div class="hero-h1-row">
          <h1 class="hero-h1">${l(zs)}</h1>
          <span class="hero-cn">${l(A.track)} · 正赛深度分析</span>
        </div>
        <p class="hero-lead">${l(O.thesis.headline)} — ${l(O.thesis.focus)}</p>
        <div class="podium-strip">${Us}</div>
      </div>
      <div class="hero-right">
        <div class="stat-orb-card">
          <div class="stat-orb orb-blue">${D.total_overtakes}</div>
          <div class="stat-orb-meta"><b>有效赛道超车</b><span>原始 ${D.raw_overtakes} · 进站让位 ${D.pit_induced_overtakes}</span></div>
        </div>
        <div class="stat-orb-card">
          <div class="stat-orb orb-rose">${D.total_collisions}</div>
          <div class="stat-orb-meta"><b>全场碰撞事件</b><span>赛道接触频繁</span></div>
        </div>
        <div class="stat-orb-card">
          <div class="stat-orb orb-amber">${D.total_penalties}</div>
          <div class="stat-orb-meta"><b>罚则事件</b><span>${l(as)}</span></div>
        </div>
        <div class="stat-orb-card">
          <div class="stat-orb is-wide orb-purple">${l(((et=D.fastest_lap)==null?void 0:et.time)||"—")}</div>
          <div class="stat-orb-meta"><b>全场最快圈</b><span class="drv-id" style="font-size:12px;">${l(((tt=D.fastest_lap)==null?void 0:tt.name)||"")}</span></div>
        </div>
      </div>`);const Ks=g.results.map(s=>{var c;const e=rs.get(s.name),a=s.grid!=null&&!s.dnf?s.grid-s.pos:null,r=a==null?'<span class="mut">—</span>':a>0?`<span class="up">+${a}</span>`:a<0?`<span class="dn">${a}</span>`:'<span class="mut">0</span>',n=((e==null?void 0:e.stints_visual)||[]).map(i=>`<span class="tyre tyre-${H[i]||"H"}">${H[i]||i[0]}</span>`).join(" "),o=((c=D.fastest_lap)==null?void 0:c.name)===s.name;return`<tr>
        <td><span class="pos-chip">P${s.pos}</span></td>
        <td><span style="display:inline-flex;align-items:center;gap:7px;"><i class="tdot" style="background:${q(s.team)}"></i><span class="drv-id">${l(s.name)}</span></span></td>
        <td class="mut">${l(s.team||"—")}</td>
        <td class="r mono">P${s.grid??"—"}</td>
        <td class="r mono">${r}</td>
        <td>${n||'<span class="mut">—</span>'}</td>
        <td class="r mono ${o?"fl-txt":""}">${l(s.best||"—")}</td>
        <td class="r mono"><b>${s.league_points??s.game_points??0}</b></td>
      </tr>`}).join("");if(t.querySelector("#resultsCard").innerHTML=`
      <h3 class="card-h">正赛成绩总表（16 位车手）<span class="pill">按官方赛后积分</span></h3>
      <div class="tbl-wrap"><table class="rtbl">
        <thead><tr><th>名次</th><th>车手</th><th>车队</th><th class="r">发车</th><th class="r">进位</th><th>轮胎策略</th><th class="r">最快圈</th><th class="r">积分</th></tr></thead>
        <tbody>${Ks}</tbody>
      </table></div>`,P){const s=typeof P.leader=="object"?(at=P.leader)==null?void 0:at.name:P.leader,e=P.top||[],a=P.isFinal?0:Math.max(0,(P.roundCount||0)-(P.round||0)),r=Math.max(...((nt=C.pointsRule)==null?void 0:nt.table)||[25]),n=a*r,o=i=>{var p,_,b;const v=e[i];return v?i===0&&(a===0||v.after-(((p=e[1])==null?void 0:p.after)??0)>n)?{cls:"gold",label:a===0?"总冠军":"锁定总冠军"}:i===1&&(a===0||e[0].after-v.after>n&&v.after-(((_=e[2])==null?void 0:_.after)??0)>n)?{cls:"silver",label:a===0?"总亚军":"锁定总亚军"}:i===2&&(a===0||e[1].after-v.after>n&&v.after-(((b=e[3])==null?void 0:b.after)??0)>n)?{cls:"bronze",label:a===0?"总季军":"锁定总季军"}:null:null},c=e.slice(0,10).map((i,v)=>{const p=i.delta||0,_=p>0?`<span class="up">▲${p}</span>`:p<0?`<span class="dn">▼${Math.abs(p)}</span>`:'<span class="mut">—</span>',b=o(v),B=b?`<span class="pos-medal clinch-${b.cls}" title="${b.label}">P${i.pos}</span>`:`<span class="pos-chip">P${i.pos}</span>`;return`<tr class="${b?`is-clinch-${b.cls}`:""}"${b?` title="${b.label}"`:""}>
          <td>${B}</td>
          <td><span class="drv-id">${l(i.name)}</span></td>
          <td class="r mono">${_}</td>
          <td class="r mono">${i.gain?`<span class="up">+${i.gain}</span>`:'<span class="mut">0</span>'}</td>
          <td class="r mono"><b>${i.after}</b></td>
        </tr>`}).join("");t.querySelector("#champCard").innerHTML=`
        <h3 class="card-h">赛季积分榜变化 <span class="pill is-tonal">R${P.round} / ${P.roundCount}${a>0?` · 余 ${a} 站`:" · 已收官"}</span></h3>
        <div class="grid-2" style="gap:10px;margin-bottom:14px;">
          <div class="sub-card">
            <span class="mut" style="font-size:11.5px;">榜首领跑</span>
            <div style="margin-top:4px;"><span class="drv-id" style="font-size:17px;">${l(s)}</span></div>
            <div class="mono mut" style="font-size:12px;margin-top:4px;">领先第 2 名 ${P.gap} 分（剩余上限 ${n} 分）</div>
          </div>
          <div class="sub-card">
            <span class="mut" style="font-size:11.5px;">本场格局</span>
            <div style="font-size:13px;line-height:1.5;margin-top:4px;">${l(P.summary||"")}</div>
          </div>
        </div>
        <div class="tbl-wrap"><table class="rtbl">
          <thead><tr><th>位次</th><th>车手</th><th class="r">变动</th><th class="r">本场</th><th class="r">总分</th></tr></thead>
          <tbody>${c}</tbody>
        </table></div>`}else{const s=t.querySelector("#champCard");s&&(s.style.display="none");const e=t.querySelector(".grid-results");e&&(e.style.gridTemplateColumns="1fr")}const cs=[...y].filter(s=>(s.top_speed||0)>0).sort((s,e)=>e.top_speed-s.top_speed),Ys=((lt=cs[0])==null?void 0:lt.top_speed)||355,ae=Math.min(...cs.map(s=>s.top_speed));let ls=0;t.querySelector("#speedCockpit").innerHTML=`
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
          ${x({id:"spdG",redFromFrac:.81,ticks:["280","300","320","340","360"]})}
          <div class="g-center">
            <span class="g-tag" id="spdTag"></span>
            <strong class="g-val" id="spdVal"></strong>
            <span class="g-unit">KM/H · TOP SPEED</span>
            <span class="g-sub" id="spdCtx"></span>
          </div>
        </div>
        <div class="g-metrics">
          <div class="g-m"><b>${Ys.toFixed(1)}</b><span>全场极速</span></div>
          <div class="g-m"><b id="spdDiff"></b><span>距榜首差</span></div>
          <div class="g-m"><b id="spdOv"></b><span>有效超车</span></div>
        </div>
      </div>
      <div>
        <h3 class="card-h">全场 ${cs.length} 位车手极速排行 <span class="pill">点击任意车手平滑切换仪表</span></h3>
        <div class="rank-grid-2" id="spdList">
          ${cs.map((s,e)=>{const a=Math.max(12,(s.top_speed-(ae-6))/(Ys-(ae-6))*100);return`<button type="button" class="rank-row" data-sidx="${e}">
              <span class="rank-num">${e+1}</span>
              <span class="rank-name"><i class="tdot" style="background:${q(s.team)}"></i><span class="drv-id">${l(s.name)}</span></span>
              <span class="bar-track"><span class="bar-fill" style="width:${a.toFixed(1)}%"></span></span>
              <span class="rank-val">${s.top_speed.toFixed(1)} <span class="mut" style="font-weight:500;font-size:10.5px;">km/h</span></span>
            </button>`}).join("")}
        </div>
      </div>`;function ne(s=!0){const e=cs[ls],a=Math.max(.05,Math.min(1,(e.top_speed-280)/80)),r=(e.top_speed-Ys).toFixed(1);t.querySelector("#spdDot").style.background=q(e.team),t.querySelector("#spdName").textContent=e.name,t.querySelector("#spdSub").textContent=`SPEED TRAP #${ls+1} / ${cs.length} · ${e.team||""}`,t.querySelector("#spdTag").textContent=ls===0?"SPEED KING":`${r} KM/H`,t.querySelector("#spdCtx").textContent=`完赛 P${e.finish} · 排位 P${e.qual_pos??"—"}`,t.querySelector("#spdDiff").textContent=ls===0?"0.0":r,t.querySelector("#spdOv").textContent=`${e.ov_made??0} 次`,s&&os(t.querySelector("#spdWho")),Ss(t.querySelector("#spdGaugeBox"),a,t.querySelector("#spdVal"),e.top_speed,n=>n.toFixed(1)),document.querySelectorAll("#spdList [data-sidx]").forEach(n=>n.classList.toggle("is-active",Number(n.dataset.sidx)===ls))}t.querySelector("#spdPrev").onclick=()=>{ls=(ls-1+cs.length)%cs.length,ne(!0)},t.querySelector("#spdNext").onclick=()=>{ls=(ls+1)%cs.length,ne(!0)},document.querySelectorAll("#spdList [data-sidx]").forEach(s=>{s.onclick=()=>{ls=Number(s.dataset.sidx),ne(!0)}}),ne(!1);const Fs=((it=O.ers)==null?void 0:it.rows)||[];let Ns=0;if(Fs.length){let s=function(e=!0){const a=Fs[Ns],r=a.eff!=null?a.eff*100:0,n=Math.max(.05,Math.min(1,(r-60)/45));t.querySelector("#ersDot").style.background=q(a.team),t.querySelector("#ersName").textContent=a.name,t.querySelector("#ersSub").textContent=`ERS #${Ns+1} / ${Fs.length} · 效率第 ${a.eff_rank??"—"} 名`,t.querySelector("#ersTag").textContent=a.eff_verdict||"ERS",t.querySelector("#ersCtx").textContent=`净耗 ${a.net>0?"+":""}${a.net.toFixed(1)} MJ · 枯竭 ${a.depleted_laps} 圈`,t.querySelector("#ersDep").textContent=`${a.deploy.toFixed(1)} MJ`,t.querySelector("#ersHar").textContent=`${a.harvest.toFixed(1)} MJ`,t.querySelector("#ersMin").textContent=`${a.min_store_mj.toFixed(2)} MJ`,e&&os(t.querySelector("#ersWho")),Ss(t.querySelector("#ersGaugeBox"),n,t.querySelector("#ersVal"),r,o=>`${o.toFixed(1)}%`),document.querySelectorAll("#ersTbody [data-eidx]").forEach(o=>o.classList.toggle("is-active",Number(o.dataset.eidx)===Ns))};t.querySelector("#ersCockpit").innerHTML=`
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
            ${x({id:"ersG",ticks:["60%","72%","84%","96%","105%"],stops:[["0%","#F59E0B"],["40%","#0EA5E9"],["75%","#3B82F6"],["100%","#10B981"]]})}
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
          <h3 class="card-h">全场 ERS 能量遥测明细 <span class="pill">${l(O.ers.coverage_note||"全量覆盖")}</span></h3>
          <div class="tbl-wrap"><table class="rtbl">
            <thead><tr><th>车手</th><th class="r">部署 MJ</th><th class="r">回收 MJ</th><th class="r">净值</th><th class="r">峰值/圈</th><th class="r">均余电</th><th class="r">效率</th><th>评级</th></tr></thead>
            <tbody id="ersTbody">
              ${Fs.map((e,a)=>`
                <tr class="is-click" data-eidx="${a}">
                  <td><span style="display:inline-flex;align-items:center;gap:6px;"><i class="tdot" style="background:${q(e.team)}"></i><span class="drv-id">${l(e.name)}</span>${e.stale?" ⛔":""}</span></td>
                  <td class="r mono">${e.deploy.toFixed(1)}</td>
                  <td class="r mono">${e.harvest.toFixed(1)}</td>
                  <td class="r mono ${e.net>=0?"up":"dn"}">${e.net>0?"+":""}${e.net.toFixed(1)}</td>
                  <td class="r mono">${e.max_deploy.toFixed(2)}</td>
                  <td class="r mono">${e.avg_store_mj.toFixed(2)}</td>
                  <td class="r mono"><b>${e.eff!=null?(e.eff*100).toFixed(1)+"%":"—"}</b></td>
                  <td><span class="pill ${e.eff_verdict==="高效"?"is-pos":e.eff_verdict==="高耗"?"is-neg":""}" style="height:22px;font-size:11px;">${l(e.eff_verdict||"—")}</span></td>
                </tr>`).join("")}
            </tbody>
          </table></div>
        </div>`,t.querySelector("#ersPrev").onclick=()=>{Ns=(Ns-1+Fs.length)%Fs.length,s(!0)},t.querySelector("#ersNext").onclick=()=>{Ns=(Ns+1)%Fs.length,s(!0)},document.querySelectorAll("#ersTbody [data-eidx]").forEach(e=>{e.onclick=()=>{Ns=Number(e.dataset.eidx),s(!0)}}),s(!1)}const Ms=[...y].filter(s=>s.qual_pos!=null).sort((s,e)=>s.qual_pos-e.qual_pos),xe=Math.min(...Ms.map(s=>s.qual_best_ms||9e9)),ye=Math.max(1.6,...Ms.map(s=>s.qual_best_ms?(s.qual_best_ms-xe)/1e3:0)),fe=[0,1,2].map(s=>Math.min(...Ms.map(e=>{var a;return((a=e.qual_sector_bests_ms)==null?void 0:a[`sector-${s+1}`])||9e9})));let Zs=0;if(Ms.length){let s=function(e=!0){var o;const a=Ms[Zs],r=a.qual_best_ms?(a.qual_best_ms-xe)/1e3:ye,n=Math.max(.06,Math.min(1,1-r/(ye*1.05)));t.querySelector("#qDot").style.background=q(a.team),t.querySelector("#qName").textContent=a.name,t.querySelector("#qSub").textContent=`QUAL P${a.qual_pos} · 正赛完赛 P${a.finish}`,t.querySelector("#qTag").textContent=r===0?"POLE POSITION":`+${r.toFixed(3)}s`,t.querySelector("#qCtx").textContent=`排位分 ${((o=a.qual_score)==null?void 0:o.toFixed(1))??"—"} · 有效圈 ${a.qual_valid_laps??"—"}`,t.querySelector("#qSectors").innerHTML=[1,2,3].map(c=>{var _,b;const i=(_=a.qual_sector_bests_ms)==null?void 0:_[`sector-${c}`],v=((b=a.qual_sector_bests)==null?void 0:b[`sector-${c}`])||"—",p=i&&i===fe[c-1];return`<div class="g-m"><b class="${p?"fl-txt":""}">${l(v)}</b><span>S${c}${p?" · 紫标":""}</span></div>`}).join(""),e&&os(t.querySelector("#qWho")),Ss(t.querySelector("#qGaugeBox"),n,t.querySelector("#qVal"),a.qual_best_ms?a.qual_best_ms/1e3:null,c=>c?ks(c):"—"),document.querySelectorAll("#qTbody [data-qidx]").forEach(c=>c.classList.toggle("is-active",Number(c.dataset.qidx)===Zs))};t.querySelector("#qualCockpit").innerHTML=`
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
            ${x({id:"qualG",ticks:[`+${ye.toFixed(1)}s`,`+${(ye*.5).toFixed(1)}s`,"POLE"]})}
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
              ${Ms.map((e,a)=>{var v,p,_,b,B,M;const r=e.qual_best_ms?(e.qual_best_ms-xe)/1e3:null,n=e.qual_best_ms===xe,o=((v=e.qual_sector_bests_ms)==null?void 0:v["sector-1"])===fe[0],c=((p=e.qual_sector_bests_ms)==null?void 0:p["sector-2"])===fe[1],i=((_=e.qual_sector_bests_ms)==null?void 0:_["sector-3"])===fe[2];return`<tr class="is-click" data-qidx="${a}">
                  <td><b class="mono">P${e.qual_pos}</b></td>
                  <td><span style="display:inline-flex;align-items:center;gap:6px;"><i class="tdot" style="background:${q(e.team)}"></i><span class="drv-id">${l(e.name)}</span></span></td>
                  <td class="r mono ${n?"fl-txt":""}">${l(e.qual_best_str||"—")}</td>
                  <td class="r mono mut">${r==null?"—":r===0?"POLE":`+${r.toFixed(3)}s`}</td>
                  <td class="r mono ${o?"fl-txt":""}">${l(((b=e.qual_sector_bests)==null?void 0:b["sector-1"])||"—")}</td>
                  <td class="r mono ${c?"fl-txt":""}">${l(((B=e.qual_sector_bests)==null?void 0:B["sector-2"])||"—")}</td>
                  <td class="r mono ${i?"fl-txt":""}">${l(((M=e.qual_sector_bests)==null?void 0:M["sector-3"])||"—")}</td>
                </tr>`}).join("")}
            </tbody>
          </table></div>
        </div>`,t.querySelector("#qPrev").onclick=()=>{Zs=(Zs-1+Ms.length)%Ms.length,s(!0)},t.querySelector("#qNext").onclick=()=>{Zs=(Zs+1)%Ms.length,s(!0)},document.querySelectorAll("#qTbody [data-qidx]").forEach(e=>{e.onclick=()=>{Zs=Number(e.dataset.qidx),s(!0)}}),s(!1)}const Js=[...y].filter(s=>(s.ov_made||0)>0).sort((s,e)=>e.ov_made-s.ov_made),be=((ot=Js[0])==null?void 0:ot.ov_made)||1;let Ls=0;t.querySelector("#overtakeCockpit").innerHTML=`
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
          ${x({id:"ovG",ticks:["0",String(Math.round(be*.5)),String(be)]})}
          <div class="g-center">
            <span class="g-tag" id="ovTag"></span>
            <strong class="g-val" id="ovVal"></strong>
            <span class="g-unit">次有效超车</span>
            <span class="g-sub" id="ovCtx"></span>
          </div>
        </div>
        <div class="g-metrics">
          <div class="g-m"><b>${D.total_overtakes}</b><span>全场有效</span></div>
          <div class="g-m"><b>${D.raw_overtakes}</b><span>原始事件</span></div>
          <div class="g-m"><b>${D.pit_induced_overtakes}</b><span>进站让位</span></div>
        </div>
      </div>
      <div>
        <h3 class="card-h">全场超车归属排行 <span class="pill">点击任意车手平滑切换仪表</span></h3>
        <div class="rank-grid-2" id="ovList">
          ${Js.map((s,e)=>`
            <button type="button" class="rank-row" data-oidx="${e}">
              <span class="rank-num">${e+1}</span>
              <span class="rank-name"><i class="tdot" style="background:${q(s.team)}"></i><span class="drv-id">${l(s.name)}</span></span>
              <span class="bar-track"><span class="bar-fill" style="width:${(s.ov_made/be*100).toFixed(1)}%"></span></span>
              <span class="rank-val">${s.ov_made} <span class="mut" style="font-size:10.5px;">/ 被超 ${s.ov_lost??0}</span></span>
            </button>`).join("")}
        </div>
      </div>`;function $e(s=!0){const e=Js[Ls],a=D.total_overtakes?Math.round(e.ov_made/D.total_overtakes*100):0,r=(e.ov_made||0)-(e.ov_lost||0),n=Math.max(.06,e.ov_made/be);t.querySelector("#ovDot").style.background=q(e.team),t.querySelector("#ovName").textContent=e.name,t.querySelector("#ovSub").textContent=`OVERTAKE #${Ls+1} / ${Js.length} · 占全场 ${a}%`,t.querySelector("#ovTag").textContent=Ls===0?"超车王":`净 ${r>=0?"+":""}${r}`,t.querySelector("#ovCtx").textContent=`被超 ${e.ov_lost??0} 次 · 缠斗分 ${e.racecraft_score??"—"}`,s&&os(t.querySelector("#ovWho")),Ss(t.querySelector("#ovGaugeBox"),n,t.querySelector("#ovVal"),e.ov_made,o=>String(Math.round(o))),document.querySelectorAll("#ovList [data-oidx]").forEach(o=>o.classList.toggle("is-active",Number(o.dataset.oidx)===Ls))}t.querySelector("#ovPrev").onclick=()=>{Ls=(Ls-1+Js.length)%Js.length,$e(!0)},t.querySelector("#ovNext").onclick=()=>{Ls=(Ls+1)%Js.length,$e(!0)},document.querySelectorAll("#ovList [data-oidx]").forEach(s=>{s.onclick=()=>{Ls=Number(s.dataset.oidx),$e(!0)}}),$e(!1);const de=((rt=O.timeline)==null?void 0:rt.per_lap)||[];if(de.length){const c=Math.max(10,...de.map(p=>Math.max(p.overtake||0,p.collision||0))),i=516/de.length;let v="";de.forEach((p,_)=>{const b=32+_*i,B=(p.overtake||0)/c*179,M=(p.collision||0)/c*179;v+=`<rect x="${(b+2).toFixed(1)}" y="${(197-B).toFixed(1)}" width="${Math.max(4,i*.44).toFixed(1)}" height="${B.toFixed(1)}" rx="3" fill="#3B82F6"/>`,v+=`<rect x="${(b+i*.5).toFixed(1)}" y="${(197-M).toFixed(1)}" width="${Math.max(4,i*.38).toFixed(1)}" height="${M.toFixed(1)}" rx="3" fill="#F43F5E"/>`,(_%2===0||_===de.length-1)&&(v+=`<text x="${(b+i/2).toFixed(1)}" y="215" text-anchor="middle" font-family="var(--mono)" font-size="10.5" fill="var(--ink-3)">L${p.lap}</text>`)}),t.querySelector("#rhythmCard").innerHTML=`
        <h3 class="card-h">逐圈超车与碰撞节奏 <span class="pill">蓝 = 超车 · 粉 = 碰撞</span></h3>
        <div class="chart-box"><svg viewBox="0 0 560 225">${v}</svg></div>
        <div class="grid-2" style="gap:8px;margin-top:12px;">
          ${(((ct=O.combat)==null?void 0:ct.rivalry)||[]).slice(0,6).map(p=>`
            <div class="sub-card" style="padding:9px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <span class="drv-id" style="font-size:12.5px;">${l(p.a)} <span class="mut">↔</span> ${l(p.b)}</span>
              <span class="pill is-tonal" style="height:22px;font-size:11px;">${p.n} 次</span>
            </div>`).join("")}
        </div>`}const Se=L.overtake_zones||[],Ve=Math.max(1,...Se.map(s=>s.count||0));let ke=0;const le=["#2563EB","#0EA5E9","#8B5CF6","#EC4899","#F59E0B"];function Ue(){const s=ys?Se.map((r,n)=>{const o=Os[r.zone]||{x:60,y:42,label:r.zone},c=le[n%le.length],i=4.2+Math.sqrt((r.count||1)/Ve)*5.2,v=n===ke;return`<g class="zone-pin ${v?"is-active":""}" data-zidx="${n}">
          <circle cx="${o.x}" cy="${o.y}" r="${(i+(v?4.5:2.5)).toFixed(1)}" fill="${c}" opacity="${v?.3:.16}"/>
          <circle cx="${o.x}" cy="${o.y}" r="${i.toFixed(1)}" fill="${c}" stroke="var(--surface)" stroke-width="1.4"/>
          <text x="${o.x}" y="${o.y}" text-anchor="middle" dominant-baseline="central" font-family="var(--mono)" font-size="4.6" font-weight="700" fill="#FFFFFF">${r.count}</text>
        </g>`}).join(""):"",e=Se.map((r,n)=>`
        <button type="button" class="zone-list-btn ${n===ke?"is-active":""}" data-zidx="${n}">
          <span style="display:inline-flex;align-items:center;gap:6px;font-size:12.5px;font-weight:600;">
            <i class="tdot" style="background:${le[n%le.length]}"></i>${l(r.zone)}
          </span>
          <span class="bar-track"><span class="bar-fill" style="width:${(r.count/Ve*100).toFixed(1)}%;background:${le[n%le.length]}"></span></span>
          <span class="mono r" style="font-size:12px;font-weight:700;">${r.count}次</span>
        </button>`).join(""),a=Se[ke];t.querySelector("#combatCard").innerHTML=`
        <h3 class="card-h">2D 赛道超车热点分布图 <span class="pill is-tonal">${l(a?`${a.zone} · ${a.count} 次`:A.track||"赛道")}</span></h3>
        <div class="zone-map-grid">
          <div class="zone-map-box">
            <svg viewBox="${ys?"-6 -4 133 96":Hs}" fill="none">
              <g style="color:var(--ink-3);opacity:.38;">${ce}</g>
              ${s}
            </svg>
            <div class="mut mono" style="font-size:11px;text-align:center;margin-top:6px;">${ys?"点按圆标或右侧区段高亮对应弯道（顺时针行驶）":`${l(A.track||"")} · 右侧列出本场各区段超车分布`}</div>
          </div>
          <div style="display:grid;gap:4px;">${e}</div>
        </div>`,document.querySelectorAll("#combatCard [data-zidx]").forEach(r=>{r.onclick=()=>{ke=Number(r.dataset.zidx),Ue()}})}Ue();const Es=new Set(y.slice(0,6).map(s=>s.index)),Ds=A.total_laps||20;function Ke(){t.querySelector("#chartDriverChips").innerHTML=y.map(d=>`
        <button type="button" class="chip-btn ${Es.has(d.index)?"is-active":""}" data-cidx="${d.index}">
          <i class="tdot" style="background:${q(d.team)}"></i>P${d.finish} <span class="drv-id">${l(d.name)}</span>
        </button>`).join(""),document.querySelectorAll("#chartDriverChips [data-cidx]").forEach(d=>{d.onclick=()=>{const h=Number(d.dataset.cidx);Es.has(h)&&Es.size>1?Es.delete(h):Es.add(h),Ke()}});const s=560,e=264,a=34,r=16,n=16,o=28,c=L.position_history||{},i=d=>a+d/Math.max(1,Ds)*(s-a-r),v=d=>n+(d-1)/Math.max(1,y.length-1)*(e-n-o);let p="";for(const d of[1,4,8,12,16]){const h=v(d);p+=`<line x1="${a}" y1="${h.toFixed(1)}" x2="${s-r}" y2="${h.toFixed(1)}" stroke="var(--track-off)" stroke-width="1"/>`,p+=`<text x="${a-6}" y="${h.toFixed(1)}" text-anchor="end" dominant-baseline="central" font-family="var(--mono)" font-size="10.5" fill="var(--ink-3)">P${d}</text>`}for(const d of[0,5,10,15,Ds])p+=`<text x="${i(d).toFixed(1)}" y="${e-8}" text-anchor="middle" font-family="var(--mono)" font-size="10.5" fill="var(--ink-3)">${d===0?"Grid":"L"+d}</text>`;let _="";y.forEach(d=>{const h=c[d.name]||c[String(d.index)]||[];if(!h.length)return;const S=Es.has(d.index),E=h.map(J=>{const ee=J["lap-number"]??J.lap??0,me=J.position??J.pos??16;return`${i(ee).toFixed(1)},${v(me).toFixed(1)}`}).join(" ");_+=`<polyline fill="none" points="${E}" stroke="${S?q(d.team):"var(--track-off)"}" stroke-width="${S?2.6:1}" opacity="${S?.95:.4}" stroke-linejoin="round" stroke-linecap="round"/>`}),t.querySelector("#posChartCard").innerHTML=`
        <h4 class="card-h" style="margin-bottom:8px;">逐圈位置走势（Grid → L${Ds}）<span class="mut" style="font-size:11.5px;">已选 ${Es.size} 人</span></h4>
        <div class="chart-box"><svg viewBox="0 0 ${s} ${e}">${p}${_}</svg></div>`;const b=L.curves||{},B=[];y.forEach(d=>{if(!Es.has(d.index))return;(b[String(d.index)]||[]).forEach(S=>{const E=S!=null&&S.ms?S.ms/1e3:null;E&&E>75&&E<105&&B.push(E)})});const M=Math.max(82,Math.floor((B.length?Math.min(...B):84)-.5)),Y=Math.min(96,Math.ceil((B.length?Math.max(...B):92)+.5)),Z=d=>a+(d-1)/Math.max(1,Ds-1)*(s-a-r),ws=d=>n+(d-M)/Math.max(1,Y-M)*(e-n-o);let G="";for(let d=0;d<=4;d++){const h=M+d/4*(Y-M),S=ws(h);G+=`<line x1="${a}" y1="${S.toFixed(1)}" x2="${s-r}" y2="${S.toFixed(1)}" stroke="var(--track-off)" stroke-width="1"/>`,G+=`<text x="${a-4}" y="${S.toFixed(1)}" text-anchor="end" dominant-baseline="central" font-family="var(--mono)" font-size="10.5" fill="var(--ink-3)">${h.toFixed(1)}</text>`}for(const d of[1,5,10,15,Ds])G+=`<text x="${Z(d).toFixed(1)}" y="${e-8}" text-anchor="middle" font-family="var(--mono)" font-size="10.5" fill="var(--ink-3)">L${d}</text>`;const _s=ws(Math.min(Y,Math.max(M,O.thesis.field_median_pace||86)));G+=`<line x1="${a}" y1="${_s.toFixed(1)}" x2="${s-r}" y2="${_s.toFixed(1)}" stroke="var(--ui)" stroke-width="1.2" stroke-dasharray="4 4" opacity=".55"/>`;let w="";y.forEach(d=>{if(!Es.has(d.index))return;const h=b[String(d.index)]||[],S=[];h.forEach(E=>{const J=E!=null&&E.ms?E.ms/1e3:null;J&&J>=M-1&&J<=Y+4&&S.push(`${Z(E.lap).toFixed(1)},${ws(Math.min(Y,Math.max(M,J))).toFixed(1)}`)}),S.length>1&&(w+=`<polyline fill="none" points="${S.join(" ")}" stroke="${q(d.team)}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>`)}),t.querySelector("#paceChartCard").innerHTML=`
        <h4 class="card-h" style="margin-bottom:8px;">逐圈单圈耗时（秒 · 虚线 = 全场中位 ${O.thesis.field_median_pace}s）</h4>
        <div class="chart-box"><svg viewBox="0 0 ${s} ${e}">${G}${w}</svg></div>`}Ke();const ze=[{key:"pace_avg",label:"正赛均速",get:s=>s.pace_avg,fmt:s=>ks(s),lowerBetter:!0,unit:"AVG PACE"},{key:"s1",label:"S1 平均段",get:s=>{var e,a;return(a=(e=s.race_sectors)==null?void 0:e.avg)!=null&&a[0]?s.race_sectors.avg[0]/1e3:null},fmt:s=>s.toFixed(3)+"s",lowerBetter:!0,unit:"SECTOR 1 AVG"},{key:"s2",label:"S2 平均段",get:s=>{var e,a;return(a=(e=s.race_sectors)==null?void 0:e.avg)!=null&&a[1]?s.race_sectors.avg[1]/1e3:null},fmt:s=>s.toFixed(3)+"s",lowerBetter:!0,unit:"SECTOR 2 AVG"},{key:"s3",label:"S3 平均段",get:s=>{var e,a;return(a=(e=s.race_sectors)==null?void 0:e.avg)!=null&&a[2]?s.race_sectors.avg[2]/1e3:null},fmt:s=>s.toFixed(3)+"s",lowerBetter:!0,unit:"SECTOR 3 AVG"},{key:"drift",label:"末段漂移 Drift",get:s=>s.drift,fmt:s=>`${s>0?"+":""}${s.toFixed(2)}s`,lowerBetter:!0,unit:"LATE DRIFT"}];let we=0,ds=0;t.querySelector("#paceCockpit").innerHTML=`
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
          ${x({id:"paceG",ticks:["慢","中位","最快"]})}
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
      </div>`;let ss=[];function Ye(){var r,n;const s=ze[we];ss=y.map(o=>({d:o,v:s.get(o)})).filter(o=>o.v!=null).sort((o,c)=>s.lowerBetter?o.v-c.v:c.v-o.v),ds=Math.min(ds,Math.max(0,ss.length-1));const e=((r=ss[0])==null?void 0:r.v)??0,a=((n=ss[ss.length-1])==null?void 0:n.v)??1;t.querySelector("#pTabs").innerHTML=ze.map((o,c)=>`<button type="button" class="chip-btn ${c===we?"is-active":""}" data-ptab="${c}">${l(o.label)}</button>`).join(""),t.querySelector("#pList").innerHTML=ss.map((o,c)=>{const i=a===e?100:Math.max(14,(1-(o.v-e)/(a-e))*100);return`<button type="button" class="rank-row ${c===ds?"is-active":""}" data-pdrv="${c}">
          <span class="rank-num">${c+1}</span>
          <span class="rank-name"><i class="tdot" style="background:${q(o.d.team)}"></i><span class="drv-id">${l(o.d.name)}</span></span>
          <span class="bar-track"><span class="bar-fill" style="width:${i.toFixed(1)}%"></span></span>
          <span class="rank-val">${l(s.fmt(o.v))}</span>
        </button>`}).join(""),document.querySelectorAll("#pTabs [data-ptab]").forEach(o=>{o.onclick=()=>{we=Number(o.dataset.ptab),ds=0,Ye(),pe(!0)}}),document.querySelectorAll("#pList [data-pdrv]").forEach(o=>{o.onclick=()=>{ds=Number(o.dataset.pdrv),pe(!0)}})}function pe(s=!0){var c,i;if(!ss.length)return;const e=ze[we],a=ss[0].v,r=ss[ss.length-1].v,n=ss[ds],o=r===a?1:Math.max(.08,1-(n.v-a)/(r-a));t.querySelector("#pDot").style.background=q(n.d.team),t.querySelector("#pName").textContent=n.d.name,t.querySelector("#pSub").textContent=`${e.label} #${ds+1} / ${ss.length}`,t.querySelector("#pTag").textContent=ds===0?"FASTEST":`+${(n.v-a).toFixed(3)}s`,t.querySelector("#pUnit").textContent=e.unit,t.querySelector("#pCtx").textContent=`节奏波动 SD ${n.d.pace_sd!=null?n.d.pace_sd.toFixed(2)+"s":"—"}`,t.querySelector("#pM1").textContent=((c=n.d.pace_score)==null?void 0:c.toFixed(1))??"—",t.querySelector("#pM2").textContent=((i=n.d.consistency_score)==null?void 0:i.toFixed(1))??"—",t.querySelector("#pM3").textContent=`${n.d.pace_laps??"—"} 圈`,s&&os(t.querySelector("#pWho")),Ss(t.querySelector("#pGaugeBox"),o,t.querySelector("#pVal"),n.v,v=>e.fmt(v)),document.querySelectorAll("#pList [data-pdrv]").forEach(v=>v.classList.toggle("is-active",Number(v.dataset.pdrv)===ds))}t.querySelector("#pPrev").onclick=()=>{ds=(ds-1+ss.length)%ss.length,pe(!0)},t.querySelector("#pNext").onclick=()=>{ds=(ds+1)%ss.length,pe(!0)},Ye(),pe(!1);const Lt=(L.stints_timeline||[]).map(s=>{var a;const e=(s.segments||[]).map(r=>{const n=Math.max(1,r.end-r.start+1),o=n/Ds*100,c=H[r.compound]||"H",i=n<=4?c:`${c} ${n}L`;return`<div class="stint-seg ${c}" style="width:${o.toFixed(1)}%" title="${$s[r.compound]||r.compound} · ${n} 圈 (L${r.start}–L${r.end})">${i}</div>`}).join("");return`<div class="stint-row">
        <span style="font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;"><span class="mono mut">P${s.finish}</span> <span class="drv-id">${l(s.name)}</span></span>
        <div class="stint-bar-wrap">${e}</div>
        <span class="mono mut r" style="font-size:11.5px;">${(a=s.pit_laps)!=null&&a.length?"Pit L"+s.pit_laps.join(","):"0 停"}</span>
      </div>`}).join("");t.querySelector("#stintMapCard").innerHTML=`
      <h3 class="card-h">轮胎策略时间轴（16 位车手逐圈胎段）<span class="pill">红 S 软 · 黄 M 中 · 灰 H 硬</span></h3>
      <div class="grid-2" style="gap:4px 28px;">${Lt}</div>`;const Et=(((dt=O.strategy)==null?void 0:dt.lap_windows)||[]).map(s=>`
      <div class="sub-card" style="padding:10px 14px;display:inline-flex;align-items:center;gap:10px;">
        <span class="pill is-tonal" style="height:24px;">L${s.lap} 首停</span>
        <b class="mono ${s.avg_net>0?"up":s.avg_net<0?"dn":""}">${s.avg_net>0?"+":""}${s.avg_net} 位</b>
        <span class="mut" style="font-size:12px;">${s.n}人 · 均P${s.avg_finish}</span>
      </div>`).join(""),Tt=Object.entries(L.strategy_groups||{}).map(([s,e])=>{const a=s.replace(/Soft/g,"软胎").replace(/Medium/g,"中性胎").replace(/Hard/g,"硬胎"),r=Array.isArray(e)?e:e.members||[],n=r.map(o=>{const c=typeof o=="string"?o:o.name,i=rs.get(c);return`<span class="pill" style="height:24px;font-size:11.5px;">P${(i==null?void 0:i.finish)??"—"} <span class="drv-id">${l(c)}</span></span>`}).join(" ");return`<div class="sub-card">
        <div style="font-size:13.5px;font-weight:700;margin-bottom:8px;">${l(a)} <span class="mut mono" style="font-size:11.5px;">(${r.length}人)</span></div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;">${n}</div>
      </div>`}).join("");t.querySelector("#strategyCard").innerHTML=`
      <h3 class="card-h">首次进站窗口与策略分组（全部 ${Object.keys(L.strategy_groups||{}).length} 组）</h3>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px;">${Et}</div>
      <div class="grid-2" style="gap:12px;">${Tt}</div>`;const Bt=[...y].filter(s=>s.pit_delta_settled!=null).sort((s,e)=>e.pit_delta_settled-s.pit_delta_settled).slice(0,6).map(s=>`<div style="display:flex;justify-content:space-between;padding:4px 0;font-size:12.5px;"><span class="drv-id">${l(s.name)}</span><b class="mono ${s.pit_delta_settled>0?"up":s.pit_delta_settled<0?"dn":"mut"}">${s.pit_delta_settled>0?"+":""}${s.pit_delta_settled} 位</b></div>`).join(""),He={Soft:[],Medium:[],Hard:[]};(L.stints_timeline||[]).forEach(s=>(s.segments||[]).forEach(e=>{He[e.compound]&&He[e.compound].push(e.end-e.start+1)}));const At=Object.entries(He).map(([s,e])=>{const a=[...e].sort((n,o)=>n-o),r=a.length?a[Math.floor(a.length/2)]:0;return`<div style="display:flex;justify-content:space-between;align-items:center;padding:6px 0;font-size:13px;"><span><span class="tyre tyre-${H[s]}">${H[s]}</span> ${$s[s]}</span><b class="mono">${r} 圈中位 · ${e.length} 段</b></div>`}).join(""),Pt=[...y].filter(s=>(s.collisions||0)>0).sort((s,e)=>e.collisions-s.collisions).slice(0,6).map(s=>`<div style="display:flex;justify-content:space-between;padding:4px 0;font-size:12.5px;"><span class="drv-id">${l(s.name)}</span><b class="mono dn">${s.collisions} 起</b></div>`).join(""),Rt=Object.entries(D.penalty_causes||{}).sort((s,e)=>e[1]-s[1]).map(([s,e])=>`<div style="display:flex;justify-content:space-between;padding:4px 0;font-size:12.5px;"><span>${l(U[s]||s)}</span><b class="mono">${e} 次</b></div>`).join("");t.querySelector("#minedBento").innerHTML=`
      <div class="card"><h4 class="card-h">进站落定得失</h4>${Bt}</div>
      <div class="card"><h4 class="card-h">轮胎段寿命</h4>${At}</div>
      <div class="card"><h4 class="card-h">事故与碰撞榜</h4>${Pt}</div>
      <div class="card"><h4 class="card-h">违规原因构成</h4>${Rt}</div>`;const ms=O.thesis;t.querySelector("#thesisCard").innerHTML=`
      <h3 class="card-h">本场主线三卡判定</h3>
      <div style="display:grid;gap:10px;">
        <div class="sub-card"><b>🎯 比赛性质 · ${K[ms.regime]||ms.regime}</b><p style="margin:6px 0 0;font-size:13px;color:var(--ink-2);">${l(ms.focus)}</p></div>
        <div class="sub-card"><b>⚖️ 胜负手 · ${vs[ms.driver_factor]||ms.driver_factor}</b><p style="margin:6px 0 0;font-size:13px;color:var(--ink-2);">${l(ms.headline)}</p></div>
        <div class="sub-card"><b>🌡️ 环境基准</b><p style="margin:6px 0 0;font-size:13px;color:var(--ink-2);">天气 ${ts[ms.weather]||ms.weather} · 气温 ${A.air_temp}°C / 地温 ${A.track_temp}°C · 全场中位圈速 ${ms.field_median_pace}s</p></div>
      </div>`;const zt=Array.from({length:Ds},(s,e)=>`<div class="wx-cell" title="L${e+1}: 晴">${e+1}</div>`).join("");t.querySelector("#weatherCard").innerHTML=`
      <h3 class="card-h">天气与轮胎约束 <span class="pill is-pos">全程晴天 · 零变天</span></h3>
      <div class="grid-2" style="gap:10px;">
        <div class="sub-card"><span class="mut" style="font-size:11.5px;">起步胎种</span><div style="font-size:20px;font-weight:700;margin-top:4px;">${((pt=ms.start_kinds)==null?void 0:pt.dry)||16} 干 / ${((ut=ms.start_kinds)==null?void 0:ut.wet)||0} 雨</div></div>
        <div class="sub-card"><span class="mut" style="font-size:11.5px;">降雨预报峰值</span><div style="font-size:20px;font-weight:700;margin-top:4px;">${ms.forecast_rain_max??0}%</div></div>
      </div>
      <div style="margin-top:14px;font-size:12px;color:var(--ink-3);font-weight:600;">逐圈天空状态色带（L1–L${Ds} · 晴）</div>
      <div class="wx-band">${zt}</div>`;const Ht=(((vt=O.timeline)==null?void 0:vt.milestones)||[]).map(s=>`
      <div class="ms-card">
        <div class="ms-head"><span class="ms-lap">${l(s.lap)}</span><span class="pill" style="height:22px;font-size:11px;">${l(s.tag)}</span></div>
        <h4>${l(s.title)}</h4>
        <p>${l(s.detail)}</p>
      </div>`).join("");t.querySelector("#timelineCard").innerHTML=`
      <h3 class="card-h">正赛时间线里程碑（全部 ${(((ht=O.timeline)==null?void 0:ht.milestones)||[]).length} 个关键圈）</h3>
      <div class="grid-3">${Ht}</div>`;const js=O.conclusions||[];let ps=0;const Ne=()=>window.innerWidth<=720?1:window.innerWidth<=980?2:3,Nt=(s,e)=>{const r=(100-(s+1)/e*100).toFixed(1);return`<svg viewBox="0 0 80 80" aria-hidden="true">
        <defs><linearGradient id="cdg${s}" gradientUnits="userSpaceOnUse" x1="12" y1="68" x2="68" y2="12"><stop offset="0%" stop-color="#0EA5E9"/><stop offset="55%" stop-color="#7C5CFF"/><stop offset="100%" stop-color="#EC4899"/></linearGradient></defs>
        <path d="M 18.8 61.2 A 30 30 0 1 1 61.2 61.2" fill="none" stroke="var(--track-off)" stroke-width="6.5" stroke-linecap="round" pathLength="100"/>
        <path d="M 18.8 61.2 A 30 30 0 1 1 61.2 61.2" fill="none" stroke="url(#cdg${s})" stroke-width="6.5" stroke-linecap="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="${r}"/>
      </svg>`};t.querySelector("#takeawaysWrap").innerHTML=`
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
          ${js.map((s,e)=>`
            <article class="conc-slide">
              <div class="conc-top">
                <div class="conc-mini-dial">
                  ${Nt(e,js.length)}
                  <span class="conc-mini-num">${String(e+1).padStart(2,"0")}</span>
                </div>
                <div style="min-width:0;">
                  <span class="pill is-tonal" style="height:22px;font-size:10.5px;margin-bottom:6px;">INSIGHT ${String(e+1).padStart(2,"0")} / ${String(js.length).padStart(2,"0")}</span>
                  <h3 style="margin:0;font-size:15px;font-weight:700;line-height:1.35;">${l(s.headline)}</h3>
                </div>
              </div>
              <p style="margin:0;font-size:13px;color:var(--ink-2);line-height:1.65;flex:1;">${l(s.body)}</p>
              <div style="display:flex;flex-wrap:wrap;gap:6px;">
                ${(s.evidence||[]).map(a=>`<span class="pill" style="height:24px;font-size:11px;">${l(a)}</span>`).join("")}
              </div>
            </article>`).join("")}
        </div>
      </div>`;function ue(){const s=Ne(),e=Math.max(0,js.length-s);ps=Math.max(0,Math.min(e,ps));const a=t.querySelector("#concTrack"),r=a.querySelector(".conc-slide"),n=r?r.getBoundingClientRect().width+16:0;a.style.transform=`translate3d(${(-ps*n).toFixed(1)}px, 0, 0)`,t.querySelector("#concCounter").textContent=`${ps+1}–${Math.min(js.length,ps+s)} / ${js.length}`;const o=t.querySelector("#concDots");o.innerHTML=Array.from({length:e+1},(c,i)=>`<button type="button" class="conc-dot ${i===ps?"is-active":""}" data-cpos="${i}" aria-label="跳至第 ${i+1} 组"></button>`).join(""),o.querySelectorAll("[data-cpos]").forEach(c=>{c.onclick=()=>{ps=Number(c.dataset.cpos),ue()}})}t.querySelector("#concPrev").onclick=()=>{const s=Math.max(0,js.length-Ne());ps=ps<=0?s:ps-1,ue()},t.querySelector("#concNext").onclick=()=>{const s=Math.max(0,js.length-Ne());ps=ps>=s?0:ps+1,ue()},window.addEventListener("resize",ue),ue();let Qs=0,_e=!1;t.querySelector("#driverCockpitWrap").innerHTML=`
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:14px;">
        <div class="chip-bar" id="drvPills" style="margin:0;flex:1;">
          ${y.map((s,e)=>`<button type="button" class="chip-btn" data-didx="${e}"><i class="tdot" style="background:${q(s.team)}"></i>P${s.finish} <span class="drv-id">${l(s.name)}</span></button>`).join("")}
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
            ${x({id:"drvG",ticks:["0","25","50","75","100"]})}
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
      <div id="dAllGrid"></div>`;function qe(s=!0){const e=y[Qs],a=e.narrative||{},r=e.overall??e.race_score??0;t.querySelector("#dDot").style.background=q(e.team),t.querySelector("#dName").textContent=e.name,t.querySelector("#dSub").textContent=`P${e.finish} 完赛 · ${e.team||""}`,t.querySelector("#dTag").textContent=a.label||e.eval_tag||"EVAL",t.querySelector("#dCtx").textContent=`排位 P${e.qual_pos??"—"} → 正赛 P${e.finish}`,t.querySelector("#dDims").innerHTML=hs.map(n=>{const o=e[n.key]??0;return`<div class="dim-item">
          <div class="dim-top"><span>${n.label} (${n.w}%)</span><b>${o.toFixed(1)}</b></div>
          <div class="bar-track"><div class="bar-fill" style="width:${Math.min(100,o).toFixed(1)}%;background:${n.color}"></div></div>
        </div>`}).join(""),t.querySelector("#dNarrBox").innerHTML=`
        <h3 style="margin:0 0 12px;font-size:20px;font-weight:700;">${l(a.headline||e.name)}</h3>
        <div class="narr-block"><h4>排位表现</h4><p>${l(a.qual_analysis||"无排位记录")}</p></div>
        <div class="narr-block"><h4>正赛逐段详评（完整保留引擎叙事）</h4><p>${l(a.race_analysis||"")}</p></div>
        <div class="narr-block"><h4>ERS 能量管理</h4><p>${l(a.ers_analysis||"")}</p></div>`,s&&(os(t.querySelector("#dWho")),os(t.querySelector("#dNarrBox"))),Ss(t.querySelector("#dGaugeBox"),r/100,t.querySelector("#dVal"),r,n=>n.toFixed(1)),document.querySelectorAll("#drvPills [data-didx]").forEach(n=>n.classList.toggle("is-active",Number(n.dataset.didx)===Qs))}t.querySelector("#dPrev").onclick=()=>{Qs=(Qs-1+y.length)%y.length,qe(!0)},t.querySelector("#dNext").onclick=()=>{Qs=(Qs+1)%y.length,qe(!0)},document.querySelectorAll("#drvPills [data-didx]").forEach(s=>{s.onclick=()=>{Qs=Number(s.dataset.didx),qe(!0)}}),t.querySelector("#toggleAllDrv").onclick=()=>{_e=!_e,t.querySelector("#toggleAllDrv").textContent=_e?"收起 16 人全览":"展开全部 16 人详评",t.querySelector("#dAllGrid").innerHTML=_e?`
        <div class="grid-2" style="margin-top:18px;gap:12px;">
          ${y.map(s=>{const e=s.narrative||{};return`<div class="sub-card">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                <span><b class="mono">P${s.finish}</b> <span class="drv-id">${l(s.name)}</span> · <span class="mut">${l(s.team||"")}</span></span>
                <span class="pill is-tonal" style="height:24px;">${(s.overall??0).toFixed(1)} 分</span>
              </div>
              <p style="margin:0 0 6px;font-size:12.5px;color:var(--ink-2);line-height:1.55;">${l(e.race_analysis||"")}</p>
              <p style="margin:0;font-size:12px;color:var(--ink-3);">${l(e.ers_analysis||"")}</p>
            </div>`}).join("")}
        </div>`:""},qe(!1);let Ce=0,Fe=1;function Ze(s,e,a){const r=y[e];return`<div class="g-select" id="${s}">
        <button type="button" class="g-select-btn" aria-haspopup="listbox" aria-expanded="false">
          <i class="tdot" style="background:${a}"></i>
          <span class="drv-id">P${r.finish} ${l(r.name)}</span>
          <span class="mono mut" style="font-size:11.5px;">${(r.overall??0).toFixed(1)}</span>
          <svg class="g-select-chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>
        </button>
        <div class="g-select-menu" role="listbox">
          ${y.map((n,o)=>`
            <button type="button" class="g-select-opt ${o===e?"is-selected":""}" data-val="${o}" role="option">
              <span style="display:inline-flex;align-items:center;gap:7px;"><i class="tdot" style="background:${q(n.team)}"></i><span class="drv-id">P${n.finish} ${l(n.name)}</span></span>
              <span class="mono mut" style="font-size:11.5px;">${(n.overall??0).toFixed(1)}</span>
            </button>`).join("")}
        </div>
      </div>`}function Me(){var Y,Z,ws,G,_s;const s=y[Ce],e=y[Fe],a=(((Y=O.combat)==null?void 0:Y.rivalry)||[]).slice(0,4).map(w=>`<button type="button" class="chip-btn" data-ra="${l(w.a)}" data-rb="${l(w.b)}"><span class="drv-id">${l(w.a)}</span> vs <span class="drv-id">${l(w.b)}</span> (${w.n})</button>`).join(""),r=160,n=150,o=104,c=(w,d)=>{const h=-Math.PI/2+w/hs.length*Math.PI*2,S=Math.max(0,Math.min(100,d))/100*o;return[r+S*Math.cos(h),n+S*Math.sin(h)]};let i="",v="";for(const w of[25,50,75,100]){const d=hs.map((h,S)=>c(S,w).map(E=>E.toFixed(1)).join(",")).join(" ");i+=`<polygon points="${d}" fill="none" stroke="var(--track-off)" stroke-width="1"/>`}hs.forEach((w,d)=>{const[h,S]=c(d,100),[E,J]=c(d,118);v+=`<line x1="${r}" y1="${n}" x2="${h.toFixed(1)}" y2="${S.toFixed(1)}" stroke="var(--track-off)" stroke-width="1"/>`,v+=`<text x="${E.toFixed(1)}" y="${J.toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-size="11.5" font-weight="600" fill="var(--ink-2)">${w.label}</text>`});const p=hs.map((w,d)=>c(d,s[w.key]??0).map(h=>h.toFixed(1)).join(",")).join(" "),_=hs.map((w,d)=>c(d,e[w.key]??0).map(h=>h.toFixed(1)).join(",")).join(" "),B=[["综合评分",(s.overall??0).toFixed(1),(e.overall??0).toFixed(1)],["正赛完赛",`P${s.finish}`,`P${e.finish}`],["排位名次",`P${s.qual_pos??"—"}`,`P${e.qual_pos??"—"}`],["直道极速",`${((Z=s.top_speed)==null?void 0:Z.toFixed(1))??"—"} km/h`,`${((ws=e.top_speed)==null?void 0:ws.toFixed(1))??"—"} km/h`],["有效超车",`${s.ov_made??0} 次`,`${e.ov_made??0} 次`],["正赛均速",ks(s.pace_avg),ks(e.pace_avg)],["ERS 部署",`${((G=s.ers_total_deploy)==null?void 0:G.toFixed(1))??"—"} MJ`,`${((_s=e.ers_total_deploy)==null?void 0:_s.toFixed(1))??"—"} MJ`]].map(([w,d,h])=>`
        <div class="sub-card" style="padding:10px 14px;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:12px;">
          <b class="mono" style="color:#3B82F6;">${l(d)}</b>
          <span class="mut" style="font-size:12px;font-weight:600;">${w}</span>
          <b class="mono r" style="color:#EC4899;">${l(h)}</b>
        </div>`).join("");t.querySelector("#compareCard").innerHTML=`
        <div class="h2h-controls">
          ${Ze("gSelA",Ce,"#3B82F6")}
          <span class="mono mut">VS</span>
          ${Ze("gSelB",Fe,"#EC4899")}
          <span style="flex:1"></span>
          ${a}
        </div>
        <div class="cockpit">
          <div class="gauge-panel">
            <svg viewBox="0 0 320 300" style="width:100%;max-width:320px;">
              ${i}${v}
              <polygon points="${p}" fill="rgba(59,130,246,.22)" stroke="#3B82F6" stroke-width="2.4"/>
              <polygon points="${_}" fill="rgba(236,72,153,.20)" stroke="#EC4899" stroke-width="2.4"/>
            </svg>
            <div style="display:flex;gap:16px;margin-top:8px;font-size:12.5px;font-weight:600;">
              <span style="color:#3B82F6;">● <span class="drv-id" style="color:inherit;">${l(s.name)}</span></span>
              <span style="color:#EC4899;">● <span class="drv-id" style="color:inherit;">${l(e.name)}</span></span>
            </div>
          </div>
          <div style="display:grid;gap:8px;">${B}</div>
        </div>`;const M=(w,d)=>{const h=t.querySelector("#"+w);if(!h)return;const S=h.querySelector(".g-select-btn");S.onclick=E=>{E.stopPropagation(),document.querySelectorAll(".g-select.is-open").forEach(ee=>{ee!==h&&ee.classList.remove("is-open")});const J=h.classList.toggle("is-open");S.setAttribute("aria-expanded",String(J))},h.querySelectorAll(".g-select-opt").forEach(E=>{E.onclick=()=>{h.classList.remove("is-open"),d(Number(E.dataset.val))}})};M("gSelA",w=>{Ce=w,Me()}),M("gSelB",w=>{Fe=w,Me()}),document.querySelectorAll("#compareCard [data-ra]").forEach(w=>{w.onclick=()=>{const d=y.findIndex(S=>S.name===w.dataset.ra),h=y.findIndex(S=>S.name===w.dataset.rb);d>=0&&h>=0&&(Ce=d,Fe=h,Me())}})}const De=t.querySelector("#sec-telemetry"),ve=y.filter(s=>s.tyre_corners&&Array.isArray(s.tyre_corners.perLapPct)),je=y.filter(s=>s.fuel&&s.fuel.perLapKg!=null),Ie=y.filter(s=>s.speed_profile&&s.speed_profile.median!=null),Xs=y.filter(s=>s.assists&&(s.assists.tc!=null||s.assists.abs!=null));if(y.filter(s=>s.brake_bias&&s.brake_bias.avg!=null),De&&!ve.length&&!je.length&&!Ie.length&&!Xs.length)De.style.display="none";else if(De){const s=t.querySelector("#tyreWearCard");if(s)if(!ve.length)s.innerHTML='<h3 class="card-h">四轮胎损热力与衰退曲线</h3><p class="mut">本场暂无逐圈胎损数据。</p>';else{let n=0;const o=()=>{const c=ve[n]||ve[0],i=c.tyre_corners,[v,p,_,b]=i.perLapPct||[0,0,0,0],B=Math.max(v,p,_,b,1),M=d=>{const h=d/B;return h>=.85?"#EF4444":h>=.6?"#F59E0B":"#10B981"},Y=(d,h)=>`
              <div class="sub-card" style="padding:12px 14px;display:flex;align-items:center;justify-content:space-between;gap:8px;">
                <span class="mono" style="font-size:11px;font-weight:700;color:var(--ink-3);">${d}</span>
                <b class="mono" style="font-size:16px;color:${M(h)};">${h.toFixed(2)}<span style="font-size:10px;font-weight:500;"> %/圈</span></b>
              </div>`,Z=i.curve||[];let ws="";if(Z.length>=2){const me=Math.max(2,...Z.map(W=>W[0])),Le=Math.max(20,Math.ceil(Math.max(...Z.map(W=>W[2]))/10)*10),Ts=W=>36+(W-1)/Math.max(1,me-1)*470,ie=W=>14+(1-W/Le)*125;let oe="";for(let W=0;W<=3;W++){const Bs=Math.round(W/3*Le),Is=ie(Bs);oe+=`<line x1="36" y1="${Is.toFixed(1)}" x2="506" y2="${Is.toFixed(1)}" stroke="var(--track-off)" stroke-width="1"/>`,oe+=`<text x="30" y="${Is.toFixed(1)}" text-anchor="end" dominant-baseline="central" font-family="var(--mono)" font-size="10" fill="var(--ink-3)">${Bs}%</text>`}const re=Z.map(W=>`${Ts(W[0]).toFixed(1)},${ie(W[1]).toFixed(1)}`).join(" "),ge=Z.map(W=>`${Ts(W[0]).toFixed(1)},${ie(W[2]).toFixed(1)}`).join(" ");ws=`
                <div class="chart-box" style="margin-top:12px;">
                  <svg viewBox="0 0 520 165" style="width:100%;height:auto;display:block;">
                    ${oe}
                    <polyline fill="none" points="${ge}" stroke="#F43F5E" stroke-width="2" stroke-dasharray="4 3" opacity="0.85"/>
                    <polyline fill="none" points="${re}" stroke="#2563EB" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
                  </svg>
                  <div style="display:flex;gap:14px;justify-content:flex-end;font-size:11px;color:var(--ink-3);margin-top:4px;">
                    <span><i class="tdot" style="background:#2563EB;margin-right:4px;"></i>四轮均损</span>
                    <span><i class="tdot" style="background:#F43F5E;margin-right:4px;"></i>最重单轮峰值 (${l(i.peakCornerName||"FL")} ${i.peakCorner??"—"}%)</span>
                  </div>
                </div>`}const G=ve.slice(0,10).map((d,h)=>`
              <button type="button" class="pill ${h===n?"is-tonal":""}" data-widx="${h}" style="cursor:pointer;height:28px;font-size:11.5px;border:0;">
                <i class="tdot" style="background:${q(d.team)}"></i>${l(d.name)}
              </button>`).join(""),_s=i.frontRearBias>.15?`前轮偏重 (+${i.frontRearBias}%)`:i.frontRearBias<-.15?`后轮偏重 (${i.frontRearBias}%)`:"前后均衡",w=i.leftRightBias>.15?`左侧偏重 (+${i.leftRightBias}%)`:i.leftRightBias<-.15?`右侧偏重 (${i.leftRightBias}%)`:"左右均衡";s.innerHTML=`
              <h3 class="card-h">四轮胎损热力与衰退曲线 <span class="pill is-tonal">${l(c.name)} · 峰值 ${i.peakCorner??"—"}%</span></h3>
              <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;">${G}</div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                ${Y("左前 FL",v)}${Y("右前 FR",p)}
                ${Y("左后 RL",_)}${Y("右后 RR",b)}
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;">
                <span class="pill">前后荷载：${_s}</span>
                <span class="pill">左右荷载：${w}</span>
                <span class="pill">完赛均损：${i.finalAvg??"—"}%</span>
              </div>
              ${ws}`,s.querySelectorAll("[data-widx]").forEach(d=>{d.onclick=()=>{n=Number(d.dataset.widx),o()}})};o()}const e=t.querySelector("#fuelCard");if(e)if(!je.length)e.innerHTML='<h3 class="card-h">燃油策略与单圈耗油</h3><p class="mut">本场暂无燃油遥测数据。</p>';else{const n=[...je].sort((v,p)=>(v.fuel.perLapKg??99)-(p.fuel.perLapKg??99)),o=((mt=n[0])==null?void 0:mt.fuel.perLapKg)??1,c=((gt=n[n.length-1])==null?void 0:gt.fuel.perLapKg)??2,i=n.slice(0,10).map(v=>{const p=v.fuel,_=p.endRemLaps!=null?`${p.endRemLaps>=0?"+":""}${p.endRemLaps.toFixed(2)} 圈`:`${p.endKg} kg`,b=p.minRemLaps!=null?`${p.minRemLaps>=0?"+":""}${p.minRemLaps.toFixed(2)}`:"—",B=p.minRemLaps!=null&&p.minRemLaps<-.3;return`<tr>
              <td><i class="tdot" style="background:${q(v.team)};margin-right:6px;"></i><span class="drv-id">${l(v.name)}</span></td>
              <td class="r mono">${p.startKg} kg</td>
              <td class="r mono"><b>${p.perLapKg.toFixed(3)}</b></td>
              <td class="r mono">${_}</td>
              <td class="r mono" style="color:${B?"var(--neg)":"var(--ink-3)"};font-weight:${B?"700":"500"};">${b}</td>
            </tr>`}).join("");e.innerHTML=`
            <h3 class="card-h">燃油策略与单圈耗油 <span class="pill is-tonal">最省油 ${l(((xt=n[0])==null?void 0:xt.name)||"—")} · ${o.toFixed(3)} kg/圈</span></h3>
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
              <span class="pill">全场最低单圈耗油 ${o.toFixed(3)} kg</span>
              <span class="pill">最高 ${c.toFixed(3)} kg</span>
            </div>
            <div class="tbl-wrap"><table class="rtbl">
              <thead><tr><th>车手</th><th class="r">起步油量</th><th class="r">kg/圈</th><th class="r">完赛余量</th><th class="r">最低余量</th></tr></thead>
              <tbody>${i}</tbody>
            </table></div>`}const a=t.querySelector("#slipstreamCard");if(a)if(!Ie.length)a.innerHTML='<h3 class="card-h">干净空气 vs 尾流/DRS 极速拆解</h3><p class="mut">本场暂无逐圈极速分布数据。</p>';else{const n=[...Ie].sort((i,v)=>(v.speed_profile.slipstreamGain??0)-(i.speed_profile.slipstreamGain??0)),o=Math.max(1,((yt=n[0])==null?void 0:yt.speed_profile.slipstreamGain)??1),c=n.slice(0,10).map(i=>{const v=i.speed_profile,p=Math.min(100,Math.max(10,v.slipstreamGain/o*100));return`<div style="display:grid;grid-template-columns:minmax(0,118px) 62px minmax(0,1fr) 74px;align-items:center;gap:10px;padding:7px 12px;border-radius:999px;background:var(--surface-2);">
              <span style="display:flex;align-items:center;gap:6px;min-width:0;"><i class="tdot" style="background:${q(i.team)}"></i><span class="drv-id" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${l(i.name)}</span></span>
              <span class="mono mut" style="font-size:11.5px;text-align:right;">${v.median.toFixed(0)} km/h</span>
              <span class="bar-track"><span class="bar-fill" style="width:${p.toFixed(1)}%;background:linear-gradient(90deg,#0EA5E9,#8B5CF6);"></span></span>
              <span class="mono r" style="font-size:12px;font-weight:700;color:var(--accent);">+${v.slipstreamGain.toFixed(1)}</span>
            </div>`}).join("");a.innerHTML=`
            <h3 class="card-h">干净空气 vs 尾流/DRS 极速增益 <span class="pill is-tonal">最大增益 +${o.toFixed(1)} km/h</span></h3>
            <p class="mut" style="font-size:12px;margin:0 0 12px;">左侧为逐圈中位极速（干净空气基准），右侧条形为本场峰值极速相对中位值的尾流/DRS 额外增益。</p>
            <div style="display:grid;gap:7px;">${c}</div>`}const r=t.querySelector("#assistsCard");if(r){const n=Xs.filter(p=>p.assists.isNoAssist).length,o=Xs.filter(p=>p.assists.abs).length,c=Xs.filter(p=>String(p.assists.tc||"").toUpperCase()==="MEDIUM").length,i=Xs.filter(p=>String(p.assists.tc||"").toUpperCase()==="FULL").length,v=Xs.map(p=>{const _=p.assists,b=String(_.tc||"OFF").toUpperCase();return`<tr>
            <td><i class="tdot" style="background:${q(p.team)};margin-right:6px;"></i><span class="drv-id">${l(p.name)}</span></td>
            <td><span class="pill ${b==="OFF"?"is-tonal":""}" style="height:22px;font-size:10.5px;">TC ${l(b)}</span></td>
            <td><span class="pill ${_.abs?"":"is-tonal"}" style="height:22px;font-size:10.5px;">${_.abs?"ABS ON":"ABS OFF"}</span></td>
            <td class="mono mut" style="font-size:11.5px;">${l((_.mixModes||[_.fuel_mix||"Standard"]).join("/"))}</td>
          </tr>`}).join("");r.innerHTML=`
          <h3 class="card-h">车手辅助配置分布 <span class="pill is-tonal">纯手操 ${n}/${Xs.length||y.length}</span></h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
            <span class="pill is-tonal">纯手操 ${n} 人</span>
            <span class="pill">TC 中 ${c} · 全 ${i}</span>
            <span class="pill">ABS 开 ${o} 人</span>
          </div>
          <div class="tbl-wrap"><table class="rtbl">
            <thead><tr><th>车手</th><th>牵引力</th><th>防抱死</th><th>燃油模式</th></tr></thead>
            <tbody>${v}</tbody>
          </table></div>`}}let se=0;const gs=t.querySelector("#replayCard"),Je=t.querySelector("#sec-replay"),fs=L.event_replay,Qe=s=>{const e=String(s||"").toUpperCase();return e==="S"||e.includes("SOFT")?["S","#E53935","#fff"]:e==="M"||e.includes("MED")?["M","#F5B82E","#1a1200"]:e==="H"||e.includes("HARD")?["H","#CBD5E1","#0B192C"]:e==="I"||e.includes("INTER")?["I","#2E9E5B","#fff"]:e==="W"||e.includes("WET")?["W","#2563EB","#fff"]:["","transparent","inherit"]},he=s=>{const e=Math.max(0,s),a=Math.floor(e/60),r=Math.floor(e%60),n=Math.floor((e-Math.floor(e))*10);return`${String(a).padStart(2,"0")}:${String(r).padStart(2,"0")}.${n}`},Dt=s=>{if(!s)return"";const e=Math.floor(s/6e4),a=(s%6e4/1e3).toFixed(3).padStart(6,"0");return`${e}:${a}`};if(gs&&fs&&Array.isArray(fs.events)&&fs.events.length&&Array.isArray(fs.grid)&&fs.grid.length){const s=new Map(y.map($=>[$.index,$])),e=fs.grid.filter($=>s.has($)),a=new Map(e.map(($,k)=>[$,k+1])),r=new Map(e.map($=>{const k=s.get($),F=k.stints_visual&&k.stints_visual[0]||k.stints_brief&&k.stints_brief[0]&&k.stints_brief[0].compound||"";return[$,Qe(F)[0]]})),n=Number(fs.duration)||Math.max(1,fs.events[fs.events.length-1][0]),o=(fs.finish||[]).filter($=>s.has($)),c=[];let i=[...e];const v=new Set,p=new Set,_=new Map(r),b=new Map(e.map($=>[$,0]));let B=null,M=1,Y="";const Z=($,k,F,T=null,R=null)=>({t:$,lap:k,order:[...i],retired:new Set(v),pitting:new Set(p),tyres:new Map(_),ovCount:new Map(b),flHolder:B,scState:Y,feedItem:F,flashA:T,flashB:R});c.push(Z(0,1,{t:0,lap:1,tag:"START",tone:"tonal",txt:"五灯熄灭，正赛发车！"}));for(const $ of fs.events){const[k,F,T,R,As,f]=$;M=Math.max(M,F||1);const j=((ft=s.get(R))==null?void 0:ft.name)||`#${R}`,is=((bt=s.get(As))==null?void 0:bt.name)||`#${As}`;let Q=null,Ee=null,Te=null;if(T==="OV"){if(i.includes(R)&&i.includes(As)&&!v.has(R)&&!v.has(As)){const Ps=i.indexOf(R),Be=i.indexOf(As);Ps>Be&&(i.splice(Ps,1),i.splice(Be,0,R),f!=="PIT"&&b.set(R,(b.get(R)||0)+1),Ee=R,Te=As,Q={t:k,lap:F,tag:f==="PIT"?"PIT OV":"OVERTAKE",tone:f==="PIT"?"plain":"pos",txt:`${j} 超越 ${is} · ${f==="PIT"?"进站让位":f||"赛道超车"}`})}}else if(T==="PIT")p.add(R),Q={t:k,lap:F,tag:"PIT IN",tone:"warn",txt:`${j} 驶入维修区`};else if(T==="TYR")p.delete(R),f&&_.set(R,f),Q={t:k,lap:F,tag:"TYRE",tone:"tonal",txt:`${j} 换上 ${f} 胎出站`};else if(T==="FL")B=R,Q={t:k,lap:F,tag:"FASTEST",tone:"fl",txt:`${j} 刷出全场最快圈 ${Dt(As)}`};else if(T==="COL")Q={t:k,lap:F,tag:"CONTACT",tone:"neg",txt:`${j} 与 ${is} 发生碰撞 (${f})`};else if(T==="DNF"){v.add(R),p.delete(R);const Ps=i.indexOf(R);Ps>=0&&(i.splice(Ps,1),i.push(R)),Q={t:k,lap:F,tag:"DNF",tone:"neg",txt:`${j} 退赛 (${f||"Retired"})`}}else T==="SC"&&(Y=String(f||""),Q={t:k,lap:F,tag:"SC",tone:"warn",txt:`安全车状态：${Y}`});Q&&c.push(Z(k,M,Q,Ee,Te))}o.length===i.length&&o.some(($,k)=>i[k]!==$)?(i=[...o],p.clear(),c.push(Z(n+.5,M,{t:n+.5,lap:M,tag:"FINISH",tone:"tonal",txt:"格子旗挥动 · 计入赛后罚时，官方最终名次落定"}))):(p.clear(),c.push(Z(n,M,{t:n,lap:M,tag:"FINISH",tone:"tonal",txt:`格子旗挥动 · ${(($t=s.get(i[0]))==null?void 0:$t.name)||""} 率先冲线夺冠！`})));const G=c[c.length-1].t,_s=44,w=e.length*_s+8;gs.innerHTML=`
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
            <button type="button" id="rpPlayBtn" class="pill" style="height:34px;padding:0 18px;font-weight:700;cursor:pointer;border:0;background:var(--accent);color:#fff;">▶ 实时播放</button>
            <button type="button" id="rpResetBtn" class="pill" style="height:34px;padding:0 14px;cursor:pointer;border:0;">↺ 熄灯发车</button>
            <div style="display:inline-flex;gap:4px;" id="rpSpeedBtns">
              <button type="button" class="pill" data-spd="10" style="height:30px;cursor:pointer;border:0;">10×</button>
              <button type="button" class="pill is-tonal" data-spd="30" style="height:30px;cursor:pointer;border:0;">30×</button>
              <button type="button" class="pill" data-spd="60" style="height:30px;cursor:pointer;border:0;">60×</button>
              <button type="button" class="pill" data-spd="120" style="height:30px;cursor:pointer;border:0;">120×</button>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="pill is-tonal mono" id="rpClockBadge" style="height:30px;font-size:12px;">00:00.0 / ${he(G)}</span>
            <span class="pill mono" id="rpLapBadge" style="height:30px;font-size:12px;">LAP 01</span>
            <span class="pill" id="rpEvCount" style="height:30px;font-size:11.5px;">0 / ${c.length-1} 事件</span>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
          <span class="mono mut" style="font-size:11px;">00:00</span>
          <input type="range" id="rpSlider" min="0" max="${G.toFixed(1)}" step="0.5" value="0" style="flex:1;accent-color:var(--accent);cursor:pointer;" aria-label="比赛实时时间轴"/>
          <span class="mono mut" style="font-size:11px;">${he(G)}</span>
        </div>
        <div id="rpTicker" style="display:grid;gap:6px;margin-bottom:14px;padding:12px 16px;border-radius:20px;background:var(--surface-2);min-height:64px;"></div>
        <div id="rpStage" style="position:relative;height:${w}px;overflow:hidden;">
          ${e.map($=>{const k=s.get($);return`<div class="rp-row" data-ridx="${$}" style="position:absolute;left:0;right:0;top:0;height:38px;display:grid;grid-template-columns:36px minmax(0,142px) 26px minmax(0,1fr) 74px 56px;align-items:center;gap:10px;padding:0 14px 0 8px;border-radius:999px;background:var(--surface-2);transition:transform 0.42s cubic-bezier(0.22,1,0.36,1),background-color 0.22s ease,opacity 0.25s ease;">
              <span class="rp-pos mono" style="width:28px;height:24px;border-radius:999px;display:grid;place-items:center;font-size:11px;font-weight:800;background:var(--surface);color:var(--ink);"></span>
              <span style="display:flex;align-items:center;gap:6px;min-width:0;">
                <i class="tdot" style="background:${q(k.team)};flex:none;"></i>
                <span class="drv-id" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${l(k.name)}</span>
              </span>
              <span class="rp-tyre" style="width:22px;height:22px;border-radius:50%;display:grid;place-items:center;font:800 10.5px/1 var(--mono);"></span>
              <span class="bar-track" style="height:8px;"><span class="rp-bar bar-fill" style="width:100%;transition:width 0.42s cubic-bezier(0.22,1,0.36,1);"></span></span>
              <span class="rp-ov mono" style="text-align:right;font-size:11px;color:var(--ink-3);white-space:nowrap;"></span>
              <span class="rp-delta mono" style="text-align:right;font-size:11.5px;font-weight:700;white-space:nowrap;"></span>
            </div>`}).join("")}
        </div>`;const d=new Map;gs.querySelectorAll(".rp-row").forEach($=>d.set(Number($.dataset.ridx),$));const h=gs.querySelector("#rpSlider"),S=gs.querySelector("#rpPlayBtn"),E=gs.querySelector("#rpResetBtn"),J=gs.querySelector("#rpClockBadge"),ee=gs.querySelector("#rpLapBadge"),me=gs.querySelector("#rpEvCount"),Le=gs.querySelector("#rpTicker");let Ts=0,ie=-1,oe=30,re=!1,ge=0;const W=$=>{let k=0,F=c.length-1;for(;k<F;){const T=k+F+1>>1;c[T].t<=$?k=T:F=T-1}return k},Bs=($,k=!1)=>{Ts=Math.max(0,Math.min(G,$)),h.value=Ts.toFixed(1),J.textContent=`${he(Ts)} / ${he(G)}`;const F=W(Ts);if(!k&&F===ie)return;ie=F;const T=c[F];ee.textContent=`LAP ${String(T.lap).padStart(2,"0")}`,me.textContent=`${F} / ${c.length-1} 事件`;const R=[];for(let f=F;f>=Math.max(0,F-2);f--)c[f].feedItem&&R.push(c[f].feedItem);Le.innerHTML=R.map((f,j)=>{const is=f.tone==="pos"?"color-mix(in srgb,var(--pos) 14%,transparent)":f.tone==="neg"?"color-mix(in srgb,var(--neg) 14%,transparent)":f.tone==="warn"?"color-mix(in srgb,var(--warn) 16%,transparent)":f.tone==="fl"?"var(--flp-soft)":"var(--tonal)",Q=f.tone==="pos"?"var(--pos)":f.tone==="neg"?"var(--neg)":f.tone==="warn"?"var(--warn)":f.tone==="fl"?"var(--flp)":"var(--tonal-ink)";return`<div style="display:flex;align-items:center;gap:8px;font-size:${j===0?"13px":"11.5px"};opacity:${j===0?"1":"0.68"};font-weight:${j===0?"600":"400"};">
            <span class="mono mut" style="font-size:11px;flex:none;">${he(f.t)} · L${f.lap}</span>
            <span class="mono" style="padding:2px 8px;border-radius:999px;font-size:10px;font-weight:700;background:${is};color:${Q};flex:none;">${l(f.tag)}</span>
            <span style="color:var(--ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${l(f.txt)}</span>
          </div>`}).join("");const As=T.order.length;T.order.forEach((f,j)=>{var Ct;const is=d.get(f);if(!is)return;const Q=T.retired.has(f),Ee=T.pitting.has(f),Te=(T.flashA===f||T.flashB===f)&&F>0;is.style.transform=`translateY(${j*_s}px)`,is.style.opacity=Q?"0.42":"1",is.style.background=j===0?"var(--tonal)":Te?"color-mix(in srgb, var(--accent) 12%, var(--surface-2))":"var(--surface-2)";const Ps=is.querySelector(".rp-pos");Ps.textContent=Q?"DNF":`P${j+1}`,Ps.style.background=j===0?"var(--accent)":"var(--surface)",Ps.style.color=j===0?"#fff":"var(--ink)";const[Be,kt,It]=Qe(T.tyres.get(f)),Oe=is.querySelector(".rp-tyre");Oe.textContent=Be,Oe.style.background=kt,Oe.style.color=It;const Ot=Q?6:Math.max(14,100-j*(82/Math.max(1,As-1))),wt=is.querySelector(".rp-bar");wt.style.width=`${Ot.toFixed(1)}%`,wt.style.background=j===0?"linear-gradient(90deg,#0EA5E9,#3B82F6,#8B5CF6,#EC4899)":q((Ct=s.get(f))==null?void 0:Ct.team);const _t=is.querySelector(".rp-ov"),qt=T.ovCount.get(f)||0;T.flHolder===f?_t.innerHTML='<span class="fl-purple" style="font-size:10px;padding:2px 6px;">FL</span>':_t.textContent=qt>0?`超 ${qt} 次`:"";const qs=is.querySelector(".rp-delta");if(Ee)qs.textContent="PIT",qs.style.color="var(--warn)";else if(Q)qs.textContent="OUT",qs.style.color="var(--neg)";else{const Ae=(a.get(f)||j+1)-(j+1);Ae>0?(qs.textContent=`▲+${Ae}`,qs.style.color="var(--pos)"):Ae<0?(qs.textContent=`▼${Ae}`,qs.style.color="var(--neg)"):(qs.textContent="—",qs.style.color="var(--ink-3)")}})},Is=()=>{re=!1,se&&(cancelAnimationFrame(se),se=0),S.textContent="▶ 实时播放"},St=$=>{if(!re)return;const k=Math.min(.1,($-ge)/1e3);ge=$;const F=Ts+k*oe;if(F>=G){Bs(G,!0),Is();return}Bs(F),se=requestAnimationFrame(St)},jt=()=>{Ts>=G-.1&&Bs(0,!0),re=!0,S.textContent="⏸ 暂停",ge=performance.now(),se=requestAnimationFrame(St)};S.onclick=()=>{re?Is():jt()},E.onclick=()=>{Is(),Bs(0,!0)},h.oninput=()=>{Is(),Bs(Number(h.value),!0)},gs.querySelectorAll("#rpSpeedBtns [data-spd]").forEach($=>{$.onclick=()=>{oe=Number($.dataset.spd),gs.querySelectorAll("#rpSpeedBtns [data-spd]").forEach(k=>k.classList.toggle("is-tonal",k===$))}}),Bs(0,!0)}else Je&&(Je.style.display="none");const Xe=()=>t.querySelectorAll(".g-select.is-open").forEach(s=>s.classList.remove("is-open"));document.addEventListener("click",Xe);const st=s=>{s.key==="Escape"&&t.querySelectorAll(".g-select.is-open").forEach(e=>e.classList.remove("is-open"))};return document.addEventListener("keydown",st),Me(),()=>{se&&cancelAnimationFrame(se),document.removeEventListener("click",Xe),document.removeEventListener("keydown",st)}}return te(V,us)}const oa={key:0,class:"wrap"},ra={key:1,class:"sec-nav","aria-label":"章节导航"},ca=["href","onClick"],da=Mt({__name:"ProtoRaceView",props:{payload:{},leagueLabel:{},embedded:{type:Boolean}},setup(t){const V=t,us=Re(null),bs=Re("sec-results");let es=null;const q=[{id:"sec-results",label:"正赛成绩 & 积分"},{id:"sec-replay",label:"名次演变动画"},{id:"sec-speed",label:"极速仪表盘"},{id:"sec-ers",label:"ERS 能量仪表"},{id:"sec-qual",label:"排位赛仪表"},{id:"sec-overtakes",label:"超车战 & 缠斗"},{id:"sec-charts",label:"进程图表 & 节奏"},{id:"sec-strategy",label:"策略 & 轮胎时间轴"},{id:"sec-telemetry",label:"深度遥测（胎损/燃油/尾流/辅助）"},{id:"sec-thesis",label:"主线 & 天气 & 时间线"},{id:"sec-takeaways",label:"核心结论"},{id:"sec-drivers",label:"车手详评仪表"},{id:"sec-compare",label:"车手对决雷达"}];function l(ts){var K;const U=(K=us.value)==null?void 0:K.querySelector("#"+ts);U&&(bs.value=ts,U.scrollIntoView({behavior:"smooth",block:"start"}))}function $s(){if(!us.value)return;const ts=window.scrollY+180;let U=q[0].id;for(const K of q){const vs=us.value.querySelector("#"+K.id);vs&&vs.getBoundingClientRect().top+window.scrollY<=ts&&(U=K.id)}bs.value=U}async function H(){var K,vs,hs,Os;if(es==null||es(),es=null,await Yt(),!us.value||!((K=V.payload)!=null&&K.analysis))return;const ts=la((vs=V.payload.record)==null?void 0:vs.track_id);let U="";if(ts)try{const Rs=await fetch(ts);Rs.ok&&(U=await Rs.text())}catch{}try{es=ia(us.value,V.payload,U,{leagueLabel:V.leagueLabel||((Os=(hs=V.payload.record)==null?void 0:hs.league)==null?void 0:Os.toUpperCase())||"RINACE"})}catch(Rs){console.error("[ProtoRaceView]",Rs)}}return Gt(()=>V.payload,()=>{H()}),Wt(()=>{H(),window.addEventListener("scroll",$s,{passive:!0})}),Vt(()=>{es==null||es(),window.removeEventListener("scroll",$s)}),(ts,U)=>(N(),I("div",{ref_key:"rootEl",ref:us,class:"proto-race-root"},[t.embedded?xs("",!0):(N(),I("div",oa,[...U[0]||(U[0]=[u("section",{id:"hero",class:"hero","aria-label":"赛事概览"},null,-1)])])),t.embedded?xs("",!0):(N(),I("nav",ra,[(N(),I(Pe,null,Ge(q,K=>u("a",{key:K.id,href:`#${K.id}`,class:We(["sn-pill",{"is-active":bs.value===K.id}]),onClick:Ut(vs=>l(K.id),["prevent"])},z(K.label),11,ca)),64))])),U[1]||(U[1]=Kt('<div class="wrap"><section id="sec-results" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Results &amp; Championship</span><h2 class="sec-title">正赛成绩与本场积分变化</h2></div><p class="sec-lead">发车位置到最终名次的完整演变、轮胎策略与本场对赛季积分榜的真实冲击，横向并排呈现。</p></div><div class="grid-results"><div class="card" id="resultsCard"></div><div class="card" id="champCard"></div></div></section><section id="sec-replay" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Event-Driven Live Replay · Lights Out to Chequered Flag</span><h2 class="sec-title">基于事件的实时名次演变动画</h2></div><p class="sec-lead">依据每一条毫秒级超车、进站、换胎、最快圈与退赛事件实时还原从熄灯发车到格子旗冲线的完整位置演变。</p></div><div class="card has-rim" id="replayCard"></div></section><section id="sec-speed" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Speed Trap · Interactive Gauge</span><h2 class="sec-title">车手极速仪表盘</h2></div><p class="sec-lead">支持点击右侧榜单或使用仪表盘左右箭头（← / →）切换车手，直观读取直道尾速与全场极速差。</p></div><div class="card has-rim cockpit" id="speedCockpit"></div></section><section id="sec-ers" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Energy Management · ERS Gauge</span><h2 class="sec-title">能量管理（ERS）仪表盘</h2></div><p class="sec-lead">在部署量相当的前提下，回收越多说明能量管理越高效；支持左右切换车手检视单圈峰值与最低余电。</p></div><div class="card cockpit" id="ersCockpit"></div></section><section id="sec-qual" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Qualifying · Sector Gauge</span><h2 class="sec-title">排位赛与分段紫标仪表</h2></div><p class="sec-lead">紫色标注全场最快排位圈与 S1 / S2 / S3 最快计时段，左右切换车手对照与杆位差距。</p></div><div class="card cockpit" id="qualCockpit"></div></section><section id="sec-overtakes" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Overtakes · Rhythm · Combat</span><h2 class="sec-title">超车战、逐圈节奏与缠斗热点</h2></div><p class="sec-lead">有效赛道超车与进站让位严格拆离，左侧仪表可切换检视每位车手的超车 / 被超 / 全场占比。</p></div><div class="card cockpit" id="overtakeCockpit"></div><div class="grid-2" style="margin-top:18px;"><div class="card" id="rhythmCard"></div><div class="card" id="combatCard"></div></div></section><section id="sec-charts" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Charts · Pace · Sectors</span><h2 class="sec-title">比赛进程图表与分段时间节奏</h2></div><p class="sec-lead">位置走势与逐圈圈速共用同一组关注车手开关；下方可按 S1 / S2 / S3 / 均速 / 末段漂移切换仪表。</p></div><div class="card"><div id="chartDriverChips" class="chip-bar"></div><div class="grid-2"><div class="sub-card" id="posChartCard"></div><div class="sub-card" id="paceChartCard"></div></div></div><div class="card cockpit" style="margin-top:18px;" id="paceCockpit"></div></section><section id="sec-strategy" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Strategy · Stint Map · Pit &amp; Penalties</span><h2 class="sec-title">策略分档、轮胎时间轴与进站/车损/判罚</h2></div><p class="sec-lead">保留 png-race-report 完整两层策略口径，配逐圈胎段图与四维拆解。</p></div><div class="card" id="stintMapCard"></div><div class="card" style="margin-top:18px;" id="strategyCard"></div><div class="grid-4" style="margin-top:18px;" id="minedBento"></div></section><section id="sec-telemetry" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Deep Telemetry · Wear · Fuel · Slipstream · Assists</span><h2 class="sec-title">深度遥测：四轮胎损、燃油策略、尾流增益与辅助分布</h2></div><p class="sec-lead">直接从 PnG 逐圈遥测帧挖掘的高阶维度：跨胎段四轮胎损率、逐圈耗油余量、干净空气 vs 尾流极速与辅助配置。</p></div><div class="grid-2"><div class="card" id="tyreWearCard"></div><div class="card" id="fuelCard"></div></div><div class="grid-2" style="margin-top:18px;"><div class="card" id="slipstreamCard"></div><div class="card" id="assistsCard"></div></div></section><section id="sec-thesis" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Thesis · Weather · Race Flow</span><h2 class="sec-title">本场主线、天气约束与正赛时间线</h2></div><p class="sec-lead">三张主线判定卡 + 起步胎/配方分布与逐圈天空色带 + 关键圈里程碑。</p></div><div class="grid-2"><div class="card" id="thesisCard"></div><div class="card" id="weatherCard"></div></div><div class="card" style="margin-top:18px;" id="timelineCard"></div></section><section id="sec-takeaways" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Takeaways · Gauge Carousel</span><h2 class="sec-title">本场核心结论</h2></div><p class="sec-lead">完整保留 png-race-report 引擎输出的全部带证据结论，桌面 3 联 / 移动单卡平滑左右切换。</p></div><div id="takeawaysWrap"></div></section><section id="sec-drivers" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Driver Evaluations · 8-Dim Gauge</span><h2 class="sec-title">车手详评仪表盘（全量车手）</h2></div><p class="sec-lead">左右切换车手查看 8 维综合评分环与完整排位 / 正赛 / ERS 逐段详评，也可一键展开全览。</p></div><div class="card has-rim" id="driverCockpitWrap"></div></section><section id="sec-compare" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Head to Head · 8-Dim Radar</span><h2 class="sec-title">车手对决雷达与七项硬指标</h2></div><p class="sec-lead">任选两位车手或点选本场真实缠斗对决，八维雷达叠加与七项数据并排对比。</p></div><div class="card" id="compareCard"></div></section></div>',1))],512))}}),pa={key:0,class:"wrap"},ua={key:2,class:"wrap r-err"},va={key:3,class:"wrap ro-shell"},ha={key:0,class:"hero ro-hero"},ma={class:"hero-left"},ga={class:"eyebrow-row"},xa={key:0,class:"pill mono"},ya={class:"pill mono"},fa={class:"title-row"},ba={class:"hero-en"},$a={class:"title-side"},Sa={class:"title-zh"},ka={class:"hero-lead"},wa={class:"hero-right"},_a={class:"stat-pod"},qa={class:"stat-orb orb-blue"},Ca={class:"stat-pod"},Fa={class:"stat-orb orb-purple is-wide"},Ma={class:"sec"},La={class:"card"},Ea={class:"tbl-wrap"},Ta={class:"rtbl"},Ba={key:0},Aa={key:1,class:"r"},Pa={class:"mono"},Ra={key:0,class:"mut"},za={key:1,class:"r mono"},Ha={class:"pill ro-st"},Na={class:"r mono"},Da={key:0,class:"card"},ja={class:"card-head"},Ia={class:"pill is-tonal"},Oa={key:0,class:"ro-sum"},Ga={class:"tbl-wrap"},Wa={class:"rtbl"},Va={class:"mono"},Ua={class:"r mono"},Ka={class:"r mono"},Ya=Mt({__name:"RacePage",props:{seasonKey:{},slug:{},initialPayload:{},embedded:{type:Boolean}},setup(t){const V=t,us=Zt(),bs=Cs(()=>us.value.seasons.find(x=>x.key===V.seasonKey)),es=Cs(()=>us.value.races.find(x=>x.slug===V.slug)),q=Re(null),l=Cs(()=>V.initialPayload??q.value),$s=Re("");Jt(async()=>{if(!V.initialPayload){q.value=null,$s.value="";try{q.value=await Qt(V.slug)}catch(x){$s.value=x instanceof Error?x.message:String(x)}}});const H=Cs(()=>{var x;return((x=l.value)==null?void 0:x.record)??null}),ts=Cs(()=>{var x;return((x=l.value)==null?void 0:x.analysis)??null}),U=Cs(()=>{var x;return((x=ts.value)==null?void 0:x.situation)??null}),K={FINISHED:"完赛",DNF:"退赛",DSQ:"取消资格",DNS:"未发车",DNF_RETIRED:"退赛"},vs=Cs(()=>{var x;return(((x=H.value)==null?void 0:x.results)??[]).map(m=>({...m,posLabel:m.pos??"—",gridLabel:m.grid!=null?`P${m.grid}`:"—",statusLabel:K[String(m.status??"")]??m.status??"—",ptsLabel:m.league_points??m.game_points??"—"}))}),hs=Cs(()=>{var x;return(((x=H.value)==null?void 0:x.results)??[]).some(m=>m.team)}),Os=Cs(()=>{var x;return(((x=H.value)==null?void 0:x.results)??[]).some(m=>m.grid!=null)}),Rs=Cs(()=>{var os,ks;const x=bs.value;if(x)return[{label:x.leagueName,to:`/${x.league}/`},{label:`${x.seasonName} · ${x.divisionName||"正赛"}`,to:x.seasonPath},{label:((os=es.value)==null?void 0:os.track)||V.slug}];const m=us.value.leagues.find(te=>{var C;return te.id===((C=es.value)==null?void 0:C.league)});return[...m?[{label:m.name,to:m.path}]:[],{label:((ks=es.value)==null?void 0:ks.track)||V.slug}]});return(x,m)=>{var Ss,os,ks,te,C,X;return N(),I(Pe,null,[t.embedded?xs("",!0):(N(),I("div",pa,[Ft(aa,{items:Rs.value},null,8,["items"])])),l.value&&ts.value&&U.value?(N(),Xt(da,{key:1,payload:l.value,"league-label":bs.value?`${bs.value.leagueName} ${bs.value.seasonName}`:((os=(Ss=H.value)==null?void 0:Ss.league)==null?void 0:os.toUpperCase())||"RINACE",embedded:t.embedded},null,8,["payload","league-label","embedded"])):$s.value?(N(),I("p",ua,z($s.value),1)):H.value&&!ts.value?(N(),I("div",va,[t.embedded?xs("",!0):(N(),I("section",ha,[u("div",ma,[u("div",ga,[m[0]||(m[0]=u("span",{class:"pill is-tonal"},"RACE · 官方赛果版",-1)),H.value.round!=null?(N(),I("span",xa,"ROUND "+z(H.value.round),1)):xs("",!0),u("span",ya,z(H.value.date),1)]),u("div",fa,[u("h1",ba,z((H.value.track_en||H.value.track||"").toUpperCase()),1),u("div",$a,[u("span",Sa,z(H.value.track),1),m[1]||(m[1]=u("span",{class:"title-sub mono"},"RESULT ONLY · NO TELEMETRY",-1))])]),u("p",ka," 本站仅有"+z(((ks=H.value.source)==null?void 0:ks.official)||"官方结算")+"提供的最终成绩，暂无 PnG 遥测归档，因此不展示圈速/轮胎/超车遥测图表。 ",1)]),u("div",wa,[u("div",_a,[u("span",qa,z(vs.value.length),1),m[2]||(m[2]=u("div",{class:"stat-meta"},[u("b",null,"参赛车手"),u("span",null,"官方完赛名单")],-1))]),u("div",Ca,[u("span",Fa,z(((te=vs.value[0])==null?void 0:te.name)||"—"),1),m[3]||(m[3]=u("div",{class:"stat-meta"},[u("b",null,"分站冠军"),u("span",null,"P1 WINNER")],-1))])])])),u("section",Ma,[m[9]||(m[9]=u("div",{class:"sec-head"},[u("div",null,[u("span",{class:"sec-eyebrow"},"OFFICIAL RESULT"),u("h2",{class:"sec-title"},"官方正赛成绩")])],-1)),u("div",{class:We((C=l.value)!=null&&C.championship?"grid-results":"")},[u("div",La,[u("div",Ea,[u("table",Ta,[u("thead",null,[u("tr",null,[m[4]||(m[4]=u("th",null,"名次",-1)),m[5]||(m[5]=u("th",null,"车手",-1)),hs.value?(N(),I("th",Ba,"车队")):xs("",!0),Os.value?(N(),I("th",Aa,"发车")):xs("",!0),m[6]||(m[6]=u("th",null,"状态",-1)),m[7]||(m[7]=u("th",{class:"r"},"积分",-1))])]),u("tbody",null,[(N(!0),I(Pe,null,Ge(vs.value,g=>(N(),I("tr",{key:g.name},[u("td",Pa,[u("b",null,z(g.posLabel),1)]),u("td",null,[Ft(na,{name:g.name,color:sa(ta)(g.team)},null,8,["name","color"])]),hs.value?(N(),I("td",Ra,z(g.team||"—"),1)):xs("",!0),Os.value?(N(),I("td",za,z(g.gridLabel),1)):xs("",!0),u("td",null,[u("span",Ha,z(g.statusLabel),1)]),u("td",Na,[u("b",null,z(g.ptsLabel),1)])]))),128))])])])]),(X=l.value)!=null&&X.championship?(N(),I("div",Da,[u("div",ja,[u("h3",null,z(l.value.championship.isFinal?"赛季收官积分榜":"本场后积分榜"),1),u("span",Ia,"R"+z(l.value.championship.round),1)]),l.value.championship.summary?(N(),I("p",Oa,z(l.value.championship.summary),1)):xs("",!0),u("div",Ga,[u("table",Wa,[m[8]||(m[8]=u("thead",null,[u("tr",null,[u("th",null,"#"),u("th",null,"车手"),u("th",{class:"r"},"变化"),u("th",{class:"r"},"本场"),u("th",{class:"r"},"总分")])],-1)),u("tbody",null,[(N(!0),I(Pe,null,Ge(l.value.championship.top.slice(0,12),g=>(N(),I("tr",{key:g.name},[u("td",Va,z(g.pos),1),u("td",null,[u("b",null,z(g.name),1)]),u("td",{class:We(["r mono",g.delta>0?"pos-up":g.delta<0?"pos-dn":"mut"])},z(g.delta>0?`+${g.delta}`:g.delta<0?String(g.delta):"—"),3),u("td",Ua,"+"+z(g.gain),1),u("td",Ka,[u("b",null,z(g.after),1)])]))),128))])])])])):xs("",!0)],2)])])):xs("",!0)],64)}}}),an=ea(Ya,[["__scopeId","data-v-39cefdb8"]]);export{an as default};
