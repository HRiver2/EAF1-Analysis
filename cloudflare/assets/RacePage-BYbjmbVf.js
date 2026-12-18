import{d as ha,l as ja,f as Ia,g as Da,o as W,c as K,b as p,i as ws,F as qe,h as Ke,k as Oa,n as Ze,t as D,s as Ga,j as Me,O as Va,u as Wa,K as Ua,z as Ya,a as va,y as Ka,v as Za,x as Bs,_ as Ja}from"./index-BJPHSaGu.js";import{t as Qa}from"./teams-BoJAcNT1.js";import{B as Xa}from"./Breadcrumbs-CEshEDI5.js";import{D as sn}from"./DriverName-pu_fOxAL.js";import{t as en}from"./trackOutline-DhghOtRo.js";function tn(t,X,ks="",_s={}){if(!t||!X||!X.analysis)return()=>{};const as={"Aston Martin '26":"#229971","Audi '26":"#E11D48","Haas '26":"#94A3B8","Ferrari '26":"#DC2626","Mercedes '26":"#06B6D4","Red Bull Racing '26":"#2563EB","Mclaren '26":"#F97316","McLaren '26":"#F97316","Alpine '26":"#EC4899","Williams '26":"#0284C7",RB:"#6366F1","Cadillac '26":"#CA8A04"},F=R=>as[R]||"#64748B",n=R=>String(R??"").replace(/[&<>"']/g,ls=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[ls]),As={Soft:"软胎",Medium:"中性胎",Hard:"硬胎",Inter:"半雨胎",Wet:"全雨胎"},Z={Soft:"S",Medium:"M",Hard:"H",Inter:"I",Wet:"W"},Ds={Clear:"晴","Light Cloud":"少云",Overcast:"阴","Light Rain":"小雨","Heavy Rain":"大雨",Storm:"暴雨"},Ks={"track-limits":"赛道限制","multiple-warnings":"累计警告",collision:"碰撞相关",warning:"警告","illegal-overtake":"非法超车","pit-procedure":"进站程序",other:"其他"},ns={dry:"干地作战",wet:"湿地雨战",mixed:"干湿转换"},A={stop_count:"停站次数与窗口",pit_timing:"进站时机",tyre_life:"轮胎寿命",weather:"天气变化",pure_pace:"纯粹速度"},B=[{key:"pace_score",label:"圈速",w:20,color:"#0EA5E9"},{key:"consistency_score",label:"稳定",w:12,color:"#3B82F6"},{key:"safety_score",label:"安全",w:12,color:"#10B981"},{key:"racecraft_score",label:"缠斗",w:12,color:"#8B5CF6"},{key:"qual_score",label:"排位",w:10,color:"#EC4899"},{key:"pit_score",label:"进站",w:10,color:"#F59E0B"},{key:"tyre_score",label:"胎管",w:12,color:"#14B8A6"},{key:"ers_score",label:"ERS",w:12,color:"#6366F1"}],Cs={"Pit Straight":{x:64,y:80.5,label:"Pit Straight"},"S1 区段":{x:16,y:45,label:"S1"},Hairpin:{x:31.5,y:34,label:"T6 Hairpin"},"S2 区段":{x:58,y:34,label:"S2"},"S3 区段":{x:102,y:39,label:"S3"}};let re=0;function w({id:R,redFromFrac:ls=-1,ticks:k=[],stops:H=null}){const U=R||`sg${++re}`,J=150,Q=150,_=118,Y=139,hs=135,Os=270,Ms=(cs,ds)=>[J+cs*Math.cos(ds*Math.PI/180),Q+cs*Math.sin(ds*Math.PI/180)],Zs=(cs,ds)=>{const[se,ms]=Ms(_,cs),[ee,de]=Ms(_,ds),ps=ds-cs>180?1:0;return`M ${se.toFixed(2)} ${ms.toFixed(2)} A ${_} ${_} 0 ${ps} 1 ${ee.toFixed(2)} ${de.toFixed(2)}`},Gs=Zs(hs,hs+Os),Js=ls>0?Zs(hs+Os*ls,hs+Os):"",Qs=(H||[["0%","#0EA5E9"],["34%","#2563EB"],["66%","#7C5CFF"],["88%","#EC4899"],["100%","#EF445B"]]).map(([cs,ds])=>`<stop offset="${cs}" stop-color="${ds}"/>`).join("");let Xs="";return k.length&&k.forEach((cs,ds)=>{const se=hs+ds/Math.max(1,k.length-1)*Os,[ms,ee]=Ms(127,se),[de,ps]=Ms(131,se),[pe,Ps]=Ms(Y,se);Xs+=`<line x1="${ms.toFixed(1)}" y1="${ee.toFixed(1)}" x2="${de.toFixed(1)}" y2="${ps.toFixed(1)}" stroke="var(--ink-3)" stroke-width="1.6" stroke-linecap="round" opacity=".42"/>`,Xs+=`<text x="${pe.toFixed(1)}" y="${Ps.toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-family="var(--mono)" font-size="10.5" font-weight="600" fill="var(--ink-3)">${n(cs)}</text>`}),`<svg viewBox="0 0 300 300" aria-hidden="true" data-gauge-id="${U}">
      <defs>
        <linearGradient id="${U}grad" gradientUnits="userSpaceOnUse" x1="56" y1="244" x2="244" y2="244">${Qs}</linearGradient>
      </defs>
      <path d="${Gs}" fill="none" stroke="var(--track-off)" stroke-width="13" stroke-linecap="round" pathLength="100"/>
      ${Js?`<path d="${Js}" fill="none" stroke="color-mix(in srgb, #EF445B 24%, var(--track-off))" stroke-width="13" stroke-linecap="round"/>`:""}
      <path class="g-arc-fill" d="${Gs}" fill="none" stroke="url(#${U}grad)" stroke-width="13" stroke-linecap="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/>
      ${Xs}
      <g class="g-ptr-wrap" style="transform:rotate(-135deg)">
        <circle cx="150" cy="48" r="4.8" fill="var(--ui)"/>
      </g>
    </svg>`}const b=new WeakMap;function Fs(R,ls,k,H,U){const J=Math.max(.02,Math.min(1,ls)),Q=R.querySelector(".g-arc-fill"),_=R.querySelector(".g-ptr-wrap");if(Q&&(Q.style.strokeDashoffset=(100-J*100).toFixed(2)),_&&(_.style.transform=`rotate(${(-135+J*270).toFixed(2)}deg)`),k&&typeof H=="number"&&!Number.isNaN(H)){const Y=b.get(k);Y!=null&&Y.raf&&cancelAnimationFrame(Y.raf);const hs=(Y==null?void 0:Y.val)??H;if(window.matchMedia("(prefers-reduced-motion: reduce)").matches||Math.abs(H-hs)<1e-4){k.textContent=U(H),b.set(k,{val:H,raf:0});return}const Ms=performance.now(),Zs=420,Gs=fe=>{const Qs=Math.min(1,(fe-Ms)/Zs),Xs=1-Math.pow(1-Qs,3),cs=hs+(H-hs)*Xs;if(k.textContent=U(cs),Qs<1){const ds=requestAnimationFrame(Gs);b.set(k,{val:cs,raf:ds})}else k.textContent=U(H),b.set(k,{val:H,raf:0})},Js=requestAnimationFrame(Gs);b.set(k,{val:hs,raf:Js})}else k&&U&&(k.textContent=U(H))}function vs(R){R&&(R.classList.remove("g-swap-anim"),R.offsetWidth,R.classList.add("g-swap-anim"))}function Es(R){if(R==null)return"—";const ls=Math.floor(R/60),k=(R-ls*60).toFixed(3).padStart(6,"0");return`${ls}:${k}`}function ce(R,ls){var Ft,Et,Lt,Tt,Bt,At,Pt,Rt,Nt,Ht,zt,jt,It,Dt,Ot,Gt,Vt,Wt,Ut,Yt,Kt;const k=R.record,H=R.analysis,U=H.session,J=H.overall,Q=H.situation,_=H.drivers,Y=R.championship,hs=new Map(_.map(s=>[s.name,s])),Os=(U.track_en||"LUSAIL").replace(/losail/i,"LUSAIL").toUpperCase(),Ms=/LUSAIL|LOSAIL|QATAR/i.test(Os),Zs=(ls||"").match(/viewBox="([^"]+)"/i),Gs=Zs?Zs[1]:"0 0 121 85",Js=(ls||"").match(/<svg[^>]*>([\s\S]*?)<\/svg>/i),fe=Js?Js[1]:"",Qs=fe.replace(/fill="currentColor"/g,'fill="url(#heroTrackGrad)"'),Xs=k.results.slice(0,3).map((s,e)=>`
      <div class="pod-chip">
        <span class="pod-rank ${e===0?"p1":""}">P${s.pos}</span>
        <div class="pod-info">
          <b class="drv-id">${n(s.name)}</b>
          <span>${n(s.team||"")}</span>
        </div>
        <span class="pod-pts">${s.league_points??s.game_points??0} PTS</span>
      </div>`).join(""),cs=Object.entries(J.penalty_causes||{}).sort((s,e)=>e[1]-s[1]).slice(0,2).map(([s,e])=>`${Ks[s]||s} ${e}`).join(" · "),ds=t.querySelector("#hero");ds&&(ds.innerHTML=`
      ${Qs?`<div class="hero-bg-track" aria-hidden="true"><svg viewBox="${Gs}" fill="none"><defs><linearGradient id="heroTrackGrad" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stop-color="#0EA5E9"/><stop offset="36%" stop-color="#3B82F6"/><stop offset="70%" stop-color="#8B5CF6"/><stop offset="100%" stop-color="#EC4899"/></linearGradient></defs>${Qs}</svg></div>`:""}
      <div>
        <div class="eyebrow-row">
          <span class="pill is-tonal">${n(_s.leagueLabel||"RINACE")} · ROUND ${k.round??"—"}</span>
          <span class="pill">${n(U.date)}</span>
          <span class="pill">${U.field_size} 车 · ${U.total_laps} 圈</span>
          <span class="pill">气温 ${U.air_temp}°C / 地温 ${U.track_temp}°C</span>
        </div>
        <div class="hero-h1-row">
          <h1 class="hero-h1">${n(Os)}</h1>
          <span class="hero-cn">${n(U.track)} · 正赛深度分析</span>
        </div>
        <p class="hero-lead">${n(Q.thesis.headline)} — ${n(Q.thesis.focus)}</p>
        <div class="podium-strip">${Xs}</div>
      </div>
      <div class="hero-right">
        <div class="stat-orb-card">
          <div class="stat-orb orb-blue">${J.total_overtakes}</div>
          <div class="stat-orb-meta"><b>有效赛道超车</b><span>原始 ${J.raw_overtakes} · 进站让位 ${J.pit_induced_overtakes}</span></div>
        </div>
        <div class="stat-orb-card">
          <div class="stat-orb orb-rose">${J.total_collisions}</div>
          <div class="stat-orb-meta"><b>全场碰撞事件</b><span>赛道接触频繁</span></div>
        </div>
        <div class="stat-orb-card">
          <div class="stat-orb orb-amber">${J.total_penalties}</div>
          <div class="stat-orb-meta"><b>罚则事件</b><span>${n(cs)}</span></div>
        </div>
        <div class="stat-orb-card">
          <div class="stat-orb is-wide orb-purple">${n(((Ft=J.fastest_lap)==null?void 0:Ft.time)||"—")}</div>
          <div class="stat-orb-meta"><b>全场最快圈</b><span class="drv-id" style="font-size:12px;">${n(((Et=J.fastest_lap)==null?void 0:Et.name)||"")}</span></div>
        </div>
      </div>`);const se=k.results.map(s=>{var v;const e=hs.get(s.name),a=s.grid!=null&&!s.dnf?s.grid-s.pos:null,o=a==null?'<span class="mut">—</span>':a>0?`<span class="up">+${a}</span>`:a<0?`<span class="dn">${a}</span>`:'<span class="mut">0</span>',l=((e==null?void 0:e.stints_visual)||[]).map(c=>`<span class="tyre tyre-${Z[c]||"H"}">${Z[c]||c[0]}</span>`).join(" "),r=((v=J.fastest_lap)==null?void 0:v.name)===s.name;return`<tr>
        <td><span class="pos-chip">P${s.pos}</span></td>
        <td><span style="display:inline-flex;align-items:center;gap:7px;"><i class="tdot" style="background:${F(s.team)}"></i><span class="drv-id">${n(s.name)}</span></span></td>
        <td class="mut">${n(s.team||"—")}</td>
        <td class="r mono">P${s.grid??"—"}</td>
        <td class="r mono">${o}</td>
        <td>${l||'<span class="mut">—</span>'}</td>
        <td class="r mono ${r?"fl-txt":""}">${n(s.best||"—")}</td>
        <td class="r mono"><b>${s.league_points??s.game_points??0}</b></td>
      </tr>`}).join("");if(t.querySelector("#resultsCard").innerHTML=`
      <h3 class="card-h">正赛成绩总表（16 位车手）<span class="pill">按官方赛后积分</span></h3>
      <div class="tbl-wrap"><table class="rtbl">
        <thead><tr><th>名次</th><th>车手</th><th>车队</th><th class="r">发车</th><th class="r">进位</th><th>轮胎策略</th><th class="r">最快圈</th><th class="r">积分</th></tr></thead>
        <tbody>${se}</tbody>
      </table></div>`,Y){const s=typeof Y.leader=="object"?(Lt=Y.leader)==null?void 0:Lt.name:Y.leader,e=Y.top||[],a=Y.isFinal?0:Math.max(0,(Y.roundCount||0)-(Y.round||0)),o=Math.max(...((Tt=R.pointsRule)==null?void 0:Tt.table)||[25]),l=a*o,r=c=>{var h,E,$;const g=e[c];return g?c===0&&(a===0||g.after-(((h=e[1])==null?void 0:h.after)??0)>l)?{cls:"gold",label:a===0?"总冠军":"锁定总冠军"}:c===1&&(a===0||e[0].after-g.after>l&&g.after-(((E=e[2])==null?void 0:E.after)??0)>l)?{cls:"silver",label:a===0?"总亚军":"锁定总亚军"}:c===2&&(a===0||e[1].after-g.after>l&&g.after-((($=e[3])==null?void 0:$.after)??0)>l)?{cls:"bronze",label:a===0?"总季军":"锁定总季军"}:null:null},v=e.slice(0,10).map((c,g)=>{const h=c.delta||0,E=h>0?`<span class="up">▲${h}</span>`:h<0?`<span class="dn">▼${Math.abs(h)}</span>`:'<span class="mut">—</span>',$=r(g),M=$?`<span class="pos-medal clinch-${$.cls}" title="${$.label}">P${c.pos}</span>`:`<span class="pos-chip">P${c.pos}</span>`;return`<tr class="${$?`is-clinch-${$.cls}`:""}"${$?` title="${$.label}"`:""}>
          <td>${M}</td>
          <td><span class="drv-id">${n(c.name)}</span></td>
          <td class="r mono">${E}</td>
          <td class="r mono">${c.gain?`<span class="up">+${c.gain}</span>`:'<span class="mut">0</span>'}</td>
          <td class="r mono"><b>${c.after}</b></td>
        </tr>`}).join("");t.querySelector("#champCard").innerHTML=`
        <h3 class="card-h">赛季积分榜变化 <span class="pill is-tonal">R${Y.round} / ${Y.roundCount}${a>0?` · 余 ${a} 站`:" · 已收官"}</span></h3>
        <div class="grid-2" style="gap:10px;margin-bottom:14px;">
          <div class="sub-card">
            <span class="mut" style="font-size:11.5px;">榜首领跑</span>
            <div style="margin-top:4px;"><span class="drv-id" style="font-size:17px;">${n(s)}</span></div>
            <div class="mono mut" style="font-size:12px;margin-top:4px;">领先第 2 名 ${Y.gap} 分（剩余上限 ${l} 分）</div>
          </div>
          <div class="sub-card">
            <span class="mut" style="font-size:11.5px;">本场格局</span>
            <div style="font-size:13px;line-height:1.5;margin-top:4px;">${n(Y.summary||"")}</div>
          </div>
        </div>
        <div class="tbl-wrap"><table class="rtbl">
          <thead><tr><th>位次</th><th>车手</th><th class="r">变动</th><th class="r">本场</th><th class="r">总分</th></tr></thead>
          <tbody>${v}</tbody>
        </table></div>`}else{const s=t.querySelector("#champCard");s&&(s.style.display="none");const e=t.querySelector(".grid-results");e&&(e.style.gridTemplateColumns="1fr")}const ms=[..._].filter(s=>(s.top_speed||0)>0).sort((s,e)=>e.top_speed-s.top_speed),ee=((Bt=ms[0])==null?void 0:Bt.top_speed)||355,de=Math.min(...ms.map(s=>s.top_speed));let ps=0;t.querySelector("#speedCockpit").innerHTML=`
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
          <div class="g-m"><b>${ee.toFixed(1)}</b><span>全场极速</span></div>
          <div class="g-m"><b id="spdDiff"></b><span>距榜首差</span></div>
          <div class="g-m"><b id="spdOv"></b><span>有效超车</span></div>
        </div>
      </div>
      <div>
        <h3 class="card-h">全场 ${ms.length} 位车手极速排行 <span class="pill">点击任意车手平滑切换仪表</span></h3>
        <div class="rank-grid-2" id="spdList">
          ${ms.map((s,e)=>{const a=Math.max(12,(s.top_speed-(de-6))/(ee-(de-6))*100);return`<button type="button" class="rank-row" data-sidx="${e}">
              <span class="rank-num">${e+1}</span>
              <span class="rank-name"><i class="tdot" style="background:${F(s.team)}"></i><span class="drv-id">${n(s.name)}</span></span>
              <span class="bar-track"><span class="bar-fill" style="width:${a.toFixed(1)}%"></span></span>
              <span class="rank-val">${s.top_speed.toFixed(1)} <span class="mut" style="font-weight:500;font-size:10.5px;">km/h</span></span>
            </button>`}).join("")}
        </div>
      </div>`;function pe(s=!0){const e=ms[ps],a=Math.max(.05,Math.min(1,(e.top_speed-280)/80)),o=(e.top_speed-ee).toFixed(1);t.querySelector("#spdDot").style.background=F(e.team),t.querySelector("#spdName").textContent=e.name,t.querySelector("#spdSub").textContent=`SPEED TRAP #${ps+1} / ${ms.length} · ${e.team||""}`,t.querySelector("#spdTag").textContent=ps===0?"SPEED KING":`${o} KM/H`,t.querySelector("#spdCtx").textContent=`完赛 P${e.finish} · 排位 P${e.qual_pos??"—"}`,t.querySelector("#spdDiff").textContent=ps===0?"0.0":o,t.querySelector("#spdOv").textContent=`${e.ov_made??0} 次`,s&&vs(t.querySelector("#spdWho")),Fs(t.querySelector("#spdGaugeBox"),a,t.querySelector("#spdVal"),e.top_speed,l=>l.toFixed(1)),document.querySelectorAll("#spdList [data-sidx]").forEach(l=>l.classList.toggle("is-active",Number(l.dataset.sidx)===ps))}t.querySelector("#spdPrev").onclick=()=>{ps=(ps-1+ms.length)%ms.length,pe(!0)},t.querySelector("#spdNext").onclick=()=>{ps=(ps+1)%ms.length,pe(!0)},document.querySelectorAll("#spdList [data-sidx]").forEach(s=>{s.onclick=()=>{ps=Number(s.dataset.sidx),pe(!0)}}),pe(!1);const Ps=((At=Q.ers)==null?void 0:At.rows)||[];let Vs=0;if(Ps.length){let s=function(e=!0){const a=Ps[Vs],o=a.eff!=null?a.eff*100:0,l=Math.max(.05,Math.min(1,(o-60)/45));t.querySelector("#ersDot").style.background=F(a.team),t.querySelector("#ersName").textContent=a.name,t.querySelector("#ersSub").textContent=`ERS #${Vs+1} / ${Ps.length} · 效率第 ${a.eff_rank??"—"} 名`,t.querySelector("#ersTag").textContent=a.eff_verdict||"ERS",t.querySelector("#ersCtx").textContent=`净耗 ${a.net>0?"+":""}${a.net.toFixed(1)} MJ · 枯竭 ${a.depleted_laps} 圈`,t.querySelector("#ersDep").textContent=`${a.deploy.toFixed(1)} MJ`,t.querySelector("#ersHar").textContent=`${a.harvest.toFixed(1)} MJ`,t.querySelector("#ersMin").textContent=`${a.min_store_mj.toFixed(2)} MJ`,e&&vs(t.querySelector("#ersWho")),Fs(t.querySelector("#ersGaugeBox"),l,t.querySelector("#ersVal"),o,r=>`${r.toFixed(1)}%`),document.querySelectorAll("#ersTbody [data-eidx]").forEach(r=>r.classList.toggle("is-active",Number(r.dataset.eidx)===Vs))};t.querySelector("#ersCockpit").innerHTML=`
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
          <h3 class="card-h">全场 ERS 能量遥测明细 <span class="pill">${n(Q.ers.coverage_note||"全量覆盖")}</span></h3>
          <div class="tbl-wrap"><table class="rtbl">
            <thead><tr><th>车手</th><th class="r">部署 MJ</th><th class="r">回收 MJ</th><th class="r">净值</th><th class="r">峰值/圈</th><th class="r">均余电</th><th class="r">效率</th><th>评级</th></tr></thead>
            <tbody id="ersTbody">
              ${Ps.map((e,a)=>`
                <tr class="is-click" data-eidx="${a}">
                  <td><span style="display:inline-flex;align-items:center;gap:6px;"><i class="tdot" style="background:${F(e.team)}"></i><span class="drv-id">${n(e.name)}</span>${e.stale?" ⛔":""}</span></td>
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
        </div>`,t.querySelector("#ersPrev").onclick=()=>{Vs=(Vs-1+Ps.length)%Ps.length,s(!0)},t.querySelector("#ersNext").onclick=()=>{Vs=(Vs+1)%Ps.length,s(!0)},document.querySelectorAll("#ersTbody [data-eidx]").forEach(e=>{e.onclick=()=>{Vs=Number(e.dataset.eidx),s(!0)}}),s(!1)}const Rs=[..._].filter(s=>s.qual_pos!=null).sort((s,e)=>s.qual_pos-e.qual_pos),Fe=Math.min(...Rs.map(s=>s.qual_best_ms||9e9)),Ee=Math.max(1.6,...Rs.map(s=>s.qual_best_ms?(s.qual_best_ms-Fe)/1e3:0)),Le=[0,1,2].map(s=>Math.min(...Rs.map(e=>{var a;return((a=e.qual_sector_bests_ms)==null?void 0:a[`sector-${s+1}`])||9e9})));let te=0;if(Rs.length){let s=function(e=!0){var r;const a=Rs[te],o=a.qual_best_ms?(a.qual_best_ms-Fe)/1e3:Ee,l=Math.max(.06,Math.min(1,1-o/(Ee*1.05)));t.querySelector("#qDot").style.background=F(a.team),t.querySelector("#qName").textContent=a.name,t.querySelector("#qSub").textContent=`QUAL P${a.qual_pos} · 正赛完赛 P${a.finish}`,t.querySelector("#qTag").textContent=o===0?"POLE POSITION":`+${o.toFixed(3)}s`,t.querySelector("#qCtx").textContent=`排位分 ${((r=a.qual_score)==null?void 0:r.toFixed(1))??"—"} · 有效圈 ${a.qual_valid_laps??"—"}`,t.querySelector("#qSectors").innerHTML=[1,2,3].map(v=>{var E,$;const c=(E=a.qual_sector_bests_ms)==null?void 0:E[`sector-${v}`],g=(($=a.qual_sector_bests)==null?void 0:$[`sector-${v}`])||"—",h=c&&c===Le[v-1];return`<div class="g-m"><b class="${h?"fl-txt":""}">${n(g)}</b><span>S${v}${h?" · 紫标":""}</span></div>`}).join(""),e&&vs(t.querySelector("#qWho")),Fs(t.querySelector("#qGaugeBox"),l,t.querySelector("#qVal"),a.qual_best_ms?a.qual_best_ms/1e3:null,v=>v?Es(v):"—"),document.querySelectorAll("#qTbody [data-qidx]").forEach(v=>v.classList.toggle("is-active",Number(v.dataset.qidx)===te))};t.querySelector("#qualCockpit").innerHTML=`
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
            ${w({id:"qualG",ticks:[`+${Ee.toFixed(1)}s`,`+${(Ee*.5).toFixed(1)}s`,"POLE"]})}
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
              ${Rs.map((e,a)=>{var g,h,E,$,M,j;const o=e.qual_best_ms?(e.qual_best_ms-Fe)/1e3:null,l=e.qual_best_ms===Fe,r=((g=e.qual_sector_bests_ms)==null?void 0:g["sector-1"])===Le[0],v=((h=e.qual_sector_bests_ms)==null?void 0:h["sector-2"])===Le[1],c=((E=e.qual_sector_bests_ms)==null?void 0:E["sector-3"])===Le[2];return`<tr class="is-click" data-qidx="${a}">
                  <td><b class="mono">P${e.qual_pos}</b></td>
                  <td><span style="display:inline-flex;align-items:center;gap:6px;"><i class="tdot" style="background:${F(e.team)}"></i><span class="drv-id">${n(e.name)}</span></span></td>
                  <td class="r mono ${l?"fl-txt":""}">${n(e.qual_best_str||"—")}</td>
                  <td class="r mono mut">${o==null?"—":o===0?"POLE":`+${o.toFixed(3)}s`}</td>
                  <td class="r mono ${r?"fl-txt":""}">${n((($=e.qual_sector_bests)==null?void 0:$["sector-1"])||"—")}</td>
                  <td class="r mono ${v?"fl-txt":""}">${n(((M=e.qual_sector_bests)==null?void 0:M["sector-2"])||"—")}</td>
                  <td class="r mono ${c?"fl-txt":""}">${n(((j=e.qual_sector_bests)==null?void 0:j["sector-3"])||"—")}</td>
                </tr>`}).join("")}
            </tbody>
          </table></div>
        </div>`,t.querySelector("#qPrev").onclick=()=>{te=(te-1+Rs.length)%Rs.length,s(!0)},t.querySelector("#qNext").onclick=()=>{te=(te+1)%Rs.length,s(!0)},document.querySelectorAll("#qTbody [data-qidx]").forEach(e=>{e.onclick=()=>{te=Number(e.dataset.qidx),s(!0)}}),s(!1)}const ae=[..._].filter(s=>(s.ov_made||0)>0).sort((s,e)=>e.ov_made-s.ov_made),Te=((Pt=ae[0])==null?void 0:Pt.ov_made)||1;let Ns=0;t.querySelector("#overtakeCockpit").innerHTML=`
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
          ${w({id:"ovG",ticks:["0",String(Math.round(Te*.5)),String(Te)]})}
          <div class="g-center">
            <span class="g-tag" id="ovTag"></span>
            <strong class="g-val" id="ovVal"></strong>
            <span class="g-unit">次有效超车</span>
            <span class="g-sub" id="ovCtx"></span>
          </div>
        </div>
        <div class="g-metrics">
          <div class="g-m"><b>${J.total_overtakes}</b><span>全场有效</span></div>
          <div class="g-m"><b>${J.raw_overtakes}</b><span>原始事件</span></div>
          <div class="g-m"><b>${J.pit_induced_overtakes}</b><span>进站让位</span></div>
        </div>
      </div>
      <div>
        <h3 class="card-h">全场超车归属排行 <span class="pill">点击任意车手平滑切换仪表</span></h3>
        <div class="rank-grid-2" id="ovList">
          ${ae.map((s,e)=>`
            <button type="button" class="rank-row" data-oidx="${e}">
              <span class="rank-num">${e+1}</span>
              <span class="rank-name"><i class="tdot" style="background:${F(s.team)}"></i><span class="drv-id">${n(s.name)}</span></span>
              <span class="bar-track"><span class="bar-fill" style="width:${(s.ov_made/Te*100).toFixed(1)}%"></span></span>
              <span class="rank-val">${s.ov_made} <span class="mut" style="font-size:10.5px;">/ 被超 ${s.ov_lost??0}</span></span>
            </button>`).join("")}
        </div>
      </div>`;function Be(s=!0){const e=ae[Ns],a=J.total_overtakes?Math.round(e.ov_made/J.total_overtakes*100):0,o=(e.ov_made||0)-(e.ov_lost||0),l=Math.max(.06,e.ov_made/Te);t.querySelector("#ovDot").style.background=F(e.team),t.querySelector("#ovName").textContent=e.name,t.querySelector("#ovSub").textContent=`OVERTAKE #${Ns+1} / ${ae.length} · 占全场 ${a}%`,t.querySelector("#ovTag").textContent=Ns===0?"超车王":`净 ${o>=0?"+":""}${o}`,t.querySelector("#ovCtx").textContent=`被超 ${e.ov_lost??0} 次 · 缠斗分 ${e.racecraft_score??"—"}`,s&&vs(t.querySelector("#ovWho")),Fs(t.querySelector("#ovGaugeBox"),l,t.querySelector("#ovVal"),e.ov_made,r=>String(Math.round(r))),document.querySelectorAll("#ovList [data-oidx]").forEach(r=>r.classList.toggle("is-active",Number(r.dataset.oidx)===Ns))}t.querySelector("#ovPrev").onclick=()=>{Ns=(Ns-1+ae.length)%ae.length,Be(!0)},t.querySelector("#ovNext").onclick=()=>{Ns=(Ns+1)%ae.length,Be(!0)},document.querySelectorAll("#ovList [data-oidx]").forEach(s=>{s.onclick=()=>{Ns=Number(s.dataset.oidx),Be(!0)}}),Be(!1);const xe=((Rt=Q.timeline)==null?void 0:Rt.per_lap)||[];if(xe.length){const v=Math.max(10,...xe.map(h=>Math.max(h.overtake||0,h.collision||0))),c=516/xe.length;let g="";xe.forEach((h,E)=>{const $=32+E*c,M=(h.overtake||0)/v*179,j=(h.collision||0)/v*179;g+=`<rect x="${($+2).toFixed(1)}" y="${(197-M).toFixed(1)}" width="${Math.max(4,c*.44).toFixed(1)}" height="${M.toFixed(1)}" rx="3" fill="#3B82F6"/>`,g+=`<rect x="${($+c*.5).toFixed(1)}" y="${(197-j).toFixed(1)}" width="${Math.max(4,c*.38).toFixed(1)}" height="${j.toFixed(1)}" rx="3" fill="#F43F5E"/>`,(E%2===0||E===xe.length-1)&&(g+=`<text x="${($+c/2).toFixed(1)}" y="215" text-anchor="middle" font-family="var(--mono)" font-size="10.5" fill="var(--ink-3)">L${h.lap}</text>`)}),t.querySelector("#rhythmCard").innerHTML=`
        <h3 class="card-h">逐圈超车与碰撞节奏 <span class="pill">蓝 = 超车 · 粉 = 碰撞</span></h3>
        <div class="chart-box"><svg viewBox="0 0 560 225">${g}</svg></div>
        <div class="grid-2" style="gap:8px;margin-top:12px;">
          ${(((Nt=Q.combat)==null?void 0:Nt.rivalry)||[]).slice(0,6).map(h=>`
            <div class="sub-card" style="padding:9px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <span class="drv-id" style="font-size:12.5px;">${n(h.a)} <span class="mut">↔</span> ${n(h.b)}</span>
              <span class="pill is-tonal" style="height:22px;font-size:11px;">${h.n} 次</span>
            </div>`).join("")}
        </div>`}const Ae=H.overtake_zones||[],ft=Math.max(1,...Ae.map(s=>s.count||0));let Pe=0;const ue=["#2563EB","#0EA5E9","#8B5CF6","#EC4899","#F59E0B"];function xt(){const s=Ms?Ae.map((o,l)=>{const r=Cs[o.zone]||{x:60,y:42,label:o.zone},v=ue[l%ue.length],c=4.2+Math.sqrt((o.count||1)/ft)*5.2,g=l===Pe;return`<g class="zone-pin ${g?"is-active":""}" data-zidx="${l}">
          <circle cx="${r.x}" cy="${r.y}" r="${(c+(g?4.5:2.5)).toFixed(1)}" fill="${v}" opacity="${g?.3:.16}"/>
          <circle cx="${r.x}" cy="${r.y}" r="${c.toFixed(1)}" fill="${v}" stroke="var(--surface)" stroke-width="1.4"/>
          <text x="${r.x}" y="${r.y}" text-anchor="middle" dominant-baseline="central" font-family="var(--mono)" font-size="4.6" font-weight="700" fill="#FFFFFF">${o.count}</text>
        </g>`}).join(""):"",e=Ae.map((o,l)=>`
        <button type="button" class="zone-list-btn ${l===Pe?"is-active":""}" data-zidx="${l}">
          <span style="display:inline-flex;align-items:center;gap:6px;font-size:12.5px;font-weight:600;">
            <i class="tdot" style="background:${ue[l%ue.length]}"></i>${n(o.zone)}
          </span>
          <span class="bar-track"><span class="bar-fill" style="width:${(o.count/ft*100).toFixed(1)}%;background:${ue[l%ue.length]}"></span></span>
          <span class="mono r" style="font-size:12px;font-weight:700;">${o.count}次</span>
        </button>`).join(""),a=Ae[Pe];t.querySelector("#combatCard").innerHTML=`
        <h3 class="card-h">2D 赛道超车热点分布图 <span class="pill is-tonal">${n(a?`${a.zone} · ${a.count} 次`:U.track||"赛道")}</span></h3>
        <div class="zone-map-grid">
          <div class="zone-map-box">
            <svg viewBox="${Ms?"-6 -4 133 96":Gs}" fill="none">
              <g style="color:var(--ink-3);opacity:.38;">${fe}</g>
              ${s}
            </svg>
            <div class="mut mono" style="font-size:11px;text-align:center;margin-top:6px;">${Ms?"点按圆标或右侧区段高亮对应弯道（顺时针行驶）":`${n(U.track||"")} · 右侧列出本场各区段超车分布`}</div>
          </div>
          <div style="display:grid;gap:4px;">${e}</div>
        </div>`,document.querySelectorAll("#combatCard [data-zidx]").forEach(o=>{o.onclick=()=>{Pe=Number(o.dataset.zidx),xt()}})}xt();const Hs=new Set(_.slice(0,6).map(s=>s.index)),Ws=U.total_laps||20;function yt(){t.querySelector("#chartDriverChips").innerHTML=_.map(u=>`
        <button type="button" class="chip-btn ${Hs.has(u.index)?"is-active":""}" data-cidx="${u.index}">
          <i class="tdot" style="background:${F(u.team)}"></i>P${u.finish} <span class="drv-id">${n(u.name)}</span>
        </button>`).join(""),document.querySelectorAll("#chartDriverChips [data-cidx]").forEach(u=>{u.onclick=()=>{const x=Number(u.dataset.cidx);Hs.has(x)&&Hs.size>1?Hs.delete(x):Hs.add(x),yt()}});const s=560,e=264,a=34,o=16,l=16,r=28,v=H.position_history||{},c=u=>a+u/Math.max(1,Ws)*(s-a-o),g=u=>l+(u-1)/Math.max(1,_.length-1)*(e-l-r);let h="";for(const u of[1,4,8,12,16]){const x=g(u);h+=`<line x1="${a}" y1="${x.toFixed(1)}" x2="${s-o}" y2="${x.toFixed(1)}" stroke="var(--track-off)" stroke-width="1"/>`,h+=`<text x="${a-6}" y="${x.toFixed(1)}" text-anchor="end" dominant-baseline="central" font-family="var(--mono)" font-size="10.5" fill="var(--ink-3)">P${u}</text>`}for(const u of[0,5,10,15,Ws])h+=`<text x="${c(u).toFixed(1)}" y="${e-8}" text-anchor="middle" font-family="var(--mono)" font-size="10.5" fill="var(--ink-3)">${u===0?"Grid":"L"+u}</text>`;let E="";_.forEach(u=>{const x=v[u.name]||v[String(u.index)]||[];if(!x.length)return;const S=Hs.has(u.index),z=x.map(ss=>{const js=ss["lap-number"]??ss.lap??0,ve=ss.position??ss.pos??16;return`${c(js).toFixed(1)},${g(ve).toFixed(1)}`}).join(" ");E+=`<polyline fill="none" points="${z}" stroke="${S?F(u.team):"var(--track-off)"}" stroke-width="${S?2.6:1}" opacity="${S?.95:.4}" stroke-linejoin="round" stroke-linecap="round"/>`}),t.querySelector("#posChartCard").innerHTML=`
        <h4 class="card-h" style="margin-bottom:8px;">逐圈位置走势（Grid → L${Ws}）<span class="mut" style="font-size:11.5px;">已选 ${Hs.size} 人</span></h4>
        <div class="chart-box"><svg viewBox="0 0 ${s} ${e}">${h}${E}</svg></div>`;const $=H.curves||{},M=[];_.forEach(u=>{if(!Hs.has(u.index))return;($[String(u.index)]||[]).forEach(S=>{const z=S!=null&&S.ms?S.ms/1e3:null;z&&z>75&&z<105&&M.push(z)})});const j=Math.max(82,Math.floor((M.length?Math.min(...M):84)-.5)),i=Math.min(96,Math.ceil((M.length?Math.max(...M):92)+.5)),I=u=>a+(u-1)/Math.max(1,Ws-1)*(s-a-o),es=u=>l+(u-j)/Math.max(1,i-j)*(e-l-r);let ys="";for(let u=0;u<=4;u++){const x=j+u/4*(i-j),S=es(x);ys+=`<line x1="${a}" y1="${S.toFixed(1)}" x2="${s-o}" y2="${S.toFixed(1)}" stroke="var(--track-off)" stroke-width="1"/>`,ys+=`<text x="${a-4}" y="${S.toFixed(1)}" text-anchor="end" dominant-baseline="central" font-family="var(--mono)" font-size="10.5" fill="var(--ink-3)">${x.toFixed(1)}</text>`}for(const u of[1,5,10,15,Ws])ys+=`<text x="${I(u).toFixed(1)}" y="${e-8}" text-anchor="middle" font-family="var(--mono)" font-size="10.5" fill="var(--ink-3)">L${u}</text>`;const rs=es(Math.min(i,Math.max(j,Q.thesis.field_median_pace||86)));ys+=`<line x1="${a}" y1="${rs.toFixed(1)}" x2="${s-o}" y2="${rs.toFixed(1)}" stroke="var(--ui)" stroke-width="1.2" stroke-dasharray="4 4" opacity=".55"/>`;let C="";_.forEach(u=>{if(!Hs.has(u.index))return;const x=$[String(u.index)]||[],S=[];x.forEach(z=>{const ss=z!=null&&z.ms?z.ms/1e3:null;ss&&ss>=j-1&&ss<=i+4&&S.push(`${I(z.lap).toFixed(1)},${es(Math.min(i,Math.max(j,ss))).toFixed(1)}`)}),S.length>1&&(C+=`<polyline fill="none" points="${S.join(" ")}" stroke="${F(u.team)}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>`)}),t.querySelector("#paceChartCard").innerHTML=`
        <h4 class="card-h" style="margin-bottom:8px;">逐圈单圈耗时（秒 · 虚线 = 全场中位 ${Q.thesis.field_median_pace}s）</h4>
        <div class="chart-box"><svg viewBox="0 0 ${s} ${e}">${ys}${C}</svg></div>`}yt();const Je=[{key:"pace_avg",label:"正赛均速",get:s=>s.pace_avg,fmt:s=>Es(s),lowerBetter:!0,unit:"AVG PACE"},{key:"s1",label:"S1 平均段",get:s=>{var e,a;return(a=(e=s.race_sectors)==null?void 0:e.avg)!=null&&a[0]?s.race_sectors.avg[0]/1e3:null},fmt:s=>s.toFixed(3)+"s",lowerBetter:!0,unit:"SECTOR 1 AVG"},{key:"s2",label:"S2 平均段",get:s=>{var e,a;return(a=(e=s.race_sectors)==null?void 0:e.avg)!=null&&a[1]?s.race_sectors.avg[1]/1e3:null},fmt:s=>s.toFixed(3)+"s",lowerBetter:!0,unit:"SECTOR 2 AVG"},{key:"s3",label:"S3 平均段",get:s=>{var e,a;return(a=(e=s.race_sectors)==null?void 0:e.avg)!=null&&a[2]?s.race_sectors.avg[2]/1e3:null},fmt:s=>s.toFixed(3)+"s",lowerBetter:!0,unit:"SECTOR 3 AVG"},{key:"drift",label:"末段漂移 Drift",get:s=>s.drift,fmt:s=>`${s>0?"+":""}${s.toFixed(2)}s`,lowerBetter:!0,unit:"LATE DRIFT"}];let Re=0,gs=0;t.querySelector("#paceCockpit").innerHTML=`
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
      </div>`;let is=[];function bt(){var o,l;const s=Je[Re];is=_.map(r=>({d:r,v:s.get(r)})).filter(r=>r.v!=null).sort((r,v)=>s.lowerBetter?r.v-v.v:v.v-r.v),gs=Math.min(gs,Math.max(0,is.length-1));const e=((o=is[0])==null?void 0:o.v)??0,a=((l=is[is.length-1])==null?void 0:l.v)??1;t.querySelector("#pTabs").innerHTML=Je.map((r,v)=>`<button type="button" class="chip-btn ${v===Re?"is-active":""}" data-ptab="${v}">${n(r.label)}</button>`).join(""),t.querySelector("#pList").innerHTML=is.map((r,v)=>{const c=a===e?100:Math.max(14,(1-(r.v-e)/(a-e))*100);return`<button type="button" class="rank-row ${v===gs?"is-active":""}" data-pdrv="${v}">
          <span class="rank-num">${v+1}</span>
          <span class="rank-name"><i class="tdot" style="background:${F(r.d.team)}"></i><span class="drv-id">${n(r.d.name)}</span></span>
          <span class="bar-track"><span class="bar-fill" style="width:${c.toFixed(1)}%"></span></span>
          <span class="rank-val">${n(s.fmt(r.v))}</span>
        </button>`}).join(""),document.querySelectorAll("#pTabs [data-ptab]").forEach(r=>{r.onclick=()=>{Re=Number(r.dataset.ptab),gs=0,bt(),ye(!0)}}),document.querySelectorAll("#pList [data-pdrv]").forEach(r=>{r.onclick=()=>{gs=Number(r.dataset.pdrv),ye(!0)}})}function ye(s=!0){var v,c;if(!is.length)return;const e=Je[Re],a=is[0].v,o=is[is.length-1].v,l=is[gs],r=o===a?1:Math.max(.08,1-(l.v-a)/(o-a));t.querySelector("#pDot").style.background=F(l.d.team),t.querySelector("#pName").textContent=l.d.name,t.querySelector("#pSub").textContent=`${e.label} #${gs+1} / ${is.length}`,t.querySelector("#pTag").textContent=gs===0?"FASTEST":`+${(l.v-a).toFixed(3)}s`,t.querySelector("#pUnit").textContent=e.unit,t.querySelector("#pCtx").textContent=`节奏波动 SD ${l.d.pace_sd!=null?l.d.pace_sd.toFixed(2)+"s":"—"}`,t.querySelector("#pM1").textContent=((v=l.d.pace_score)==null?void 0:v.toFixed(1))??"—",t.querySelector("#pM2").textContent=((c=l.d.consistency_score)==null?void 0:c.toFixed(1))??"—",t.querySelector("#pM3").textContent=`${l.d.pace_laps??"—"} 圈`,s&&vs(t.querySelector("#pWho")),Fs(t.querySelector("#pGaugeBox"),r,t.querySelector("#pVal"),l.v,g=>e.fmt(g)),document.querySelectorAll("#pList [data-pdrv]").forEach(g=>g.classList.toggle("is-active",Number(g.dataset.pdrv)===gs))}t.querySelector("#pPrev").onclick=()=>{gs=(gs-1+is.length)%is.length,ye(!0)},t.querySelector("#pNext").onclick=()=>{gs=(gs+1)%is.length,ye(!0)},bt(),ye(!1);const ma=(H.stints_timeline||[]).map(s=>{var a;const e=(s.segments||[]).map(o=>{const l=Math.max(1,o.end-o.start+1),r=l/Ws*100,v=Z[o.compound]||"H",c=l<=4?v:`${v} ${l}L`;return`<div class="stint-seg ${v}" style="width:${r.toFixed(1)}%" title="${As[o.compound]||o.compound} · ${l} 圈 (L${o.start}–L${o.end})">${c}</div>`}).join("");return`<div class="stint-row">
        <span style="font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;"><span class="mono mut">P${s.finish}</span> <span class="drv-id">${n(s.name)}</span></span>
        <div class="stint-bar-wrap">${e}</div>
        <span class="mono mut r" style="font-size:11.5px;">${(a=s.pit_laps)!=null&&a.length?"Pit L"+s.pit_laps.join(","):"0 停"}</span>
      </div>`}).join("");t.querySelector("#stintMapCard").innerHTML=`
      <h3 class="card-h">轮胎策略时间轴（16 位车手逐圈胎段）<span class="pill">红 S 软 · 黄 M 中 · 灰 H 硬</span></h3>
      <div class="grid-2" style="gap:4px 28px;">${ma}</div>`;const ga=(((Ht=Q.strategy)==null?void 0:Ht.lap_windows)||[]).map(s=>`
      <div class="sub-card" style="padding:10px 14px;display:inline-flex;align-items:center;gap:10px;">
        <span class="pill is-tonal" style="height:24px;">L${s.lap} 首停</span>
        <b class="mono ${s.avg_net>0?"up":s.avg_net<0?"dn":""}">${s.avg_net>0?"+":""}${s.avg_net} 位</b>
        <span class="mut" style="font-size:12px;">${s.n}人 · 均P${s.avg_finish}</span>
      </div>`).join(""),fa=Object.entries(H.strategy_groups||{}).map(([s,e])=>{const a=s.replace(/Soft/g,"软胎").replace(/Medium/g,"中性胎").replace(/Hard/g,"硬胎"),o=Array.isArray(e)?e:e.members||[],l=o.map(r=>{const v=typeof r=="string"?r:r.name,c=hs.get(v);return`<span class="pill" style="height:24px;font-size:11.5px;">P${(c==null?void 0:c.finish)??"—"} <span class="drv-id">${n(v)}</span></span>`}).join(" ");return`<div class="sub-card">
        <div style="font-size:13.5px;font-weight:700;margin-bottom:8px;">${n(a)} <span class="mut mono" style="font-size:11.5px;">(${o.length}人)</span></div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;">${l}</div>
      </div>`}).join("");t.querySelector("#strategyCard").innerHTML=`
      <h3 class="card-h">首次进站窗口与策略分组（全部 ${Object.keys(H.strategy_groups||{}).length} 组）</h3>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px;">${ga}</div>
      <div class="grid-2" style="gap:12px;">${fa}</div>`;const xa=[..._].filter(s=>s.pit_delta_settled!=null).sort((s,e)=>e.pit_delta_settled-s.pit_delta_settled).slice(0,6).map(s=>`<div style="display:flex;justify-content:space-between;padding:4px 0;font-size:12.5px;"><span class="drv-id">${n(s.name)}</span><b class="mono ${s.pit_delta_settled>0?"up":s.pit_delta_settled<0?"dn":"mut"}">${s.pit_delta_settled>0?"+":""}${s.pit_delta_settled} 位</b></div>`).join(""),Qe={Soft:[],Medium:[],Hard:[]};(H.stints_timeline||[]).forEach(s=>(s.segments||[]).forEach(e=>{Qe[e.compound]&&Qe[e.compound].push(e.end-e.start+1)}));const ya=Object.entries(Qe).map(([s,e])=>{const a=[...e].sort((l,r)=>l-r),o=a.length?a[Math.floor(a.length/2)]:0;return`<div style="display:flex;justify-content:space-between;align-items:center;padding:6px 0;font-size:13px;"><span><span class="tyre tyre-${Z[s]}">${Z[s]}</span> ${As[s]}</span><b class="mono">${o} 圈中位 · ${e.length} 段</b></div>`}).join(""),ba=[..._].filter(s=>(s.collisions||0)>0).sort((s,e)=>e.collisions-s.collisions).slice(0,6).map(s=>`<div style="display:flex;justify-content:space-between;padding:4px 0;font-size:12.5px;"><span class="drv-id">${n(s.name)}</span><b class="mono dn">${s.collisions} 起</b></div>`).join(""),$a=Object.entries(J.penalty_causes||{}).sort((s,e)=>e[1]-s[1]).map(([s,e])=>`<div style="display:flex;justify-content:space-between;padding:4px 0;font-size:12.5px;"><span>${n(Ks[s]||s)}</span><b class="mono">${e} 次</b></div>`).join("");t.querySelector("#minedBento").innerHTML=`
      <div class="card"><h4 class="card-h">进站落定得失</h4>${xa}</div>
      <div class="card"><h4 class="card-h">轮胎段寿命</h4>${ya}</div>
      <div class="card"><h4 class="card-h">事故与碰撞榜</h4>${ba}</div>
      <div class="card"><h4 class="card-h">违规原因构成</h4>${$a}</div>`;const qs=Q.thesis;t.querySelector("#thesisCard").innerHTML=`
      <h3 class="card-h">本场主线三卡判定</h3>
      <div style="display:grid;gap:10px;">
        <div class="sub-card"><b>🎯 比赛性质 · ${ns[qs.regime]||qs.regime}</b><p style="margin:6px 0 0;font-size:13px;color:var(--ink-2);">${n(qs.focus)}</p></div>
        <div class="sub-card"><b>⚖️ 胜负手 · ${A[qs.driver_factor]||qs.driver_factor}</b><p style="margin:6px 0 0;font-size:13px;color:var(--ink-2);">${n(qs.headline)}</p></div>
        <div class="sub-card"><b>🌡️ 环境基准</b><p style="margin:6px 0 0;font-size:13px;color:var(--ink-2);">天气 ${Ds[qs.weather]||qs.weather} · 气温 ${U.air_temp}°C / 地温 ${U.track_temp}°C · 全场中位圈速 ${qs.field_median_pace}s</p></div>
      </div>`;const Sa=Array.from({length:Ws},(s,e)=>`<div class="wx-cell" title="L${e+1}: 晴">${e+1}</div>`).join("");t.querySelector("#weatherCard").innerHTML=`
      <h3 class="card-h">天气与轮胎约束 <span class="pill is-pos">全程晴天 · 零变天</span></h3>
      <div class="grid-2" style="gap:10px;">
        <div class="sub-card"><span class="mut" style="font-size:11.5px;">起步胎种</span><div style="font-size:20px;font-weight:700;margin-top:4px;">${((zt=qs.start_kinds)==null?void 0:zt.dry)||16} 干 / ${((jt=qs.start_kinds)==null?void 0:jt.wet)||0} 雨</div></div>
        <div class="sub-card"><span class="mut" style="font-size:11.5px;">降雨预报峰值</span><div style="font-size:20px;font-weight:700;margin-top:4px;">${qs.forecast_rain_max??0}%</div></div>
      </div>
      <div style="margin-top:14px;font-size:12px;color:var(--ink-3);font-weight:600;">逐圈天空状态色带（L1–L${Ws} · 晴）</div>
      <div class="wx-band">${Sa}</div>`;const wa=(((It=Q.timeline)==null?void 0:It.milestones)||[]).map(s=>`
      <div class="ms-card">
        <div class="ms-head"><span class="ms-lap">${n(s.lap)}</span><span class="pill" style="height:22px;font-size:11px;">${n(s.tag)}</span></div>
        <h4>${n(s.title)}</h4>
        <p>${n(s.detail)}</p>
      </div>`).join("");t.querySelector("#timelineCard").innerHTML=`
      <h3 class="card-h">正赛时间线里程碑（全部 ${(((Dt=Q.timeline)==null?void 0:Dt.milestones)||[]).length} 个关键圈）</h3>
      <div class="grid-3">${wa}</div>`;const Us=Q.conclusions||[];let fs=0;const Xe=()=>window.innerWidth<=720?1:window.innerWidth<=980?2:3,ka=(s,e)=>{const o=(100-(s+1)/e*100).toFixed(1);return`<svg viewBox="0 0 80 80" aria-hidden="true">
        <defs><linearGradient id="cdg${s}" gradientUnits="userSpaceOnUse" x1="12" y1="68" x2="68" y2="12"><stop offset="0%" stop-color="#0EA5E9"/><stop offset="55%" stop-color="#7C5CFF"/><stop offset="100%" stop-color="#EC4899"/></linearGradient></defs>
        <path d="M 18.8 61.2 A 30 30 0 1 1 61.2 61.2" fill="none" stroke="var(--track-off)" stroke-width="6.5" stroke-linecap="round" pathLength="100"/>
        <path d="M 18.8 61.2 A 30 30 0 1 1 61.2 61.2" fill="none" stroke="url(#cdg${s})" stroke-width="6.5" stroke-linecap="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="${o}"/>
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
          ${Us.map((s,e)=>`
            <article class="conc-slide">
              <div class="conc-top">
                <div class="conc-mini-dial">
                  ${ka(e,Us.length)}
                  <span class="conc-mini-num">${String(e+1).padStart(2,"0")}</span>
                </div>
                <div style="min-width:0;">
                  <span class="pill is-tonal" style="height:22px;font-size:10.5px;margin-bottom:6px;">INSIGHT ${String(e+1).padStart(2,"0")} / ${String(Us.length).padStart(2,"0")}</span>
                  <h3 style="margin:0;font-size:15px;font-weight:700;line-height:1.35;">${n(s.headline)}</h3>
                </div>
              </div>
              <p style="margin:0;font-size:13px;color:var(--ink-2);line-height:1.65;flex:1;">${n(s.body)}</p>
              <div style="display:flex;flex-wrap:wrap;gap:6px;">
                ${(s.evidence||[]).map(a=>`<span class="pill" style="height:24px;font-size:11px;">${n(a)}</span>`).join("")}
              </div>
            </article>`).join("")}
        </div>
      </div>`;function be(){const s=Xe(),e=Math.max(0,Us.length-s);fs=Math.max(0,Math.min(e,fs));const a=t.querySelector("#concTrack"),o=a.querySelector(".conc-slide"),l=o?o.getBoundingClientRect().width+16:0;a.style.transform=`translate3d(${(-fs*l).toFixed(1)}px, 0, 0)`,t.querySelector("#concCounter").textContent=`${fs+1}–${Math.min(Us.length,fs+s)} / ${Us.length}`;const r=t.querySelector("#concDots");r.innerHTML=Array.from({length:e+1},(v,c)=>`<button type="button" class="conc-dot ${c===fs?"is-active":""}" data-cpos="${c}" aria-label="跳至第 ${c+1} 组"></button>`).join(""),r.querySelectorAll("[data-cpos]").forEach(v=>{v.onclick=()=>{fs=Number(v.dataset.cpos),be()}})}t.querySelector("#concPrev").onclick=()=>{const s=Math.max(0,Us.length-Xe());fs=fs<=0?s:fs-1,be()},t.querySelector("#concNext").onclick=()=>{const s=Math.max(0,Us.length-Xe());fs=fs>=s?0:fs+1,be()},window.addEventListener("resize",be),be();let ne=0,Ne=!1;t.querySelector("#driverCockpitWrap").innerHTML=`
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:14px;">
        <div class="chip-bar" id="drvPills" style="margin:0;flex:1;">
          ${_.map((s,e)=>`<button type="button" class="chip-btn" data-didx="${e}"><i class="tdot" style="background:${F(s.team)}"></i>P${s.finish} <span class="drv-id">${n(s.name)}</span></button>`).join("")}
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
      <div id="dAllGrid"></div>`;function He(s=!0){const e=_[ne],a=e.narrative||{},o=e.overall??e.race_score??0;t.querySelector("#dDot").style.background=F(e.team),t.querySelector("#dName").textContent=e.name,t.querySelector("#dSub").textContent=`P${e.finish} 完赛 · ${e.team||""}`,t.querySelector("#dTag").textContent=a.label||e.eval_tag||"EVAL",t.querySelector("#dCtx").textContent=`排位 P${e.qual_pos??"—"} → 正赛 P${e.finish}`,t.querySelector("#dDims").innerHTML=B.map(l=>{const r=e[l.key]??0;return`<div class="dim-item">
          <div class="dim-top"><span>${l.label} (${l.w}%)</span><b>${r.toFixed(1)}</b></div>
          <div class="bar-track"><div class="bar-fill" style="width:${Math.min(100,r).toFixed(1)}%;background:${l.color}"></div></div>
        </div>`}).join(""),t.querySelector("#dNarrBox").innerHTML=`
        <h3 style="margin:0 0 12px;font-size:20px;font-weight:700;">${n(a.headline||e.name)}</h3>
        <div class="narr-block"><h4>排位表现</h4><p>${n(a.qual_analysis||"无排位记录")}</p></div>
        <div class="narr-block"><h4>正赛逐段详评（完整保留引擎叙事）</h4><p>${n(a.race_analysis||"")}</p></div>
        <div class="narr-block"><h4>ERS 能量管理</h4><p>${n(a.ers_analysis||"")}</p></div>`,s&&(vs(t.querySelector("#dWho")),vs(t.querySelector("#dNarrBox"))),Fs(t.querySelector("#dGaugeBox"),o/100,t.querySelector("#dVal"),o,l=>l.toFixed(1)),document.querySelectorAll("#drvPills [data-didx]").forEach(l=>l.classList.toggle("is-active",Number(l.dataset.didx)===ne))}t.querySelector("#dPrev").onclick=()=>{ne=(ne-1+_.length)%_.length,He(!0)},t.querySelector("#dNext").onclick=()=>{ne=(ne+1)%_.length,He(!0)},document.querySelectorAll("#drvPills [data-didx]").forEach(s=>{s.onclick=()=>{ne=Number(s.dataset.didx),He(!0)}}),t.querySelector("#toggleAllDrv").onclick=()=>{Ne=!Ne,t.querySelector("#toggleAllDrv").textContent=Ne?"收起 16 人全览":"展开全部 16 人详评",t.querySelector("#dAllGrid").innerHTML=Ne?`
        <div class="grid-2" style="margin-top:18px;gap:12px;">
          ${_.map(s=>{const e=s.narrative||{};return`<div class="sub-card">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                <span><b class="mono">P${s.finish}</b> <span class="drv-id">${n(s.name)}</span> · <span class="mut">${n(s.team||"")}</span></span>
                <span class="pill is-tonal" style="height:24px;">${(s.overall??0).toFixed(1)} 分</span>
              </div>
              <p style="margin:0 0 6px;font-size:12.5px;color:var(--ink-2);line-height:1.55;">${n(e.race_analysis||"")}</p>
              <p style="margin:0;font-size:12px;color:var(--ink-3);">${n(e.ers_analysis||"")}</p>
            </div>`}).join("")}
        </div>`:""},He(!1);let ze=0,je=1;function $t(s,e,a){const o=_[e];return`<div class="g-select" id="${s}">
        <button type="button" class="g-select-btn" aria-haspopup="listbox" aria-expanded="false">
          <i class="tdot" style="background:${a}"></i>
          <span class="drv-id">P${o.finish} ${n(o.name)}</span>
          <span class="mono mut" style="font-size:11.5px;">${(o.overall??0).toFixed(1)}</span>
          <svg class="g-select-chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>
        </button>
        <div class="g-select-menu" role="listbox">
          ${_.map((l,r)=>`
            <button type="button" class="g-select-opt ${r===e?"is-selected":""}" data-val="${r}" role="option">
              <span style="display:inline-flex;align-items:center;gap:7px;"><i class="tdot" style="background:${F(l.team)}"></i><span class="drv-id">P${l.finish} ${n(l.name)}</span></span>
              <span class="mono mut" style="font-size:11.5px;">${(l.overall??0).toFixed(1)}</span>
            </button>`).join("")}
        </div>
      </div>`}function Ie(){var i,I,es,ys,rs;const s=_[ze],e=_[je],a=(((i=Q.combat)==null?void 0:i.rivalry)||[]).slice(0,4).map(C=>`<button type="button" class="chip-btn" data-ra="${n(C.a)}" data-rb="${n(C.b)}"><span class="drv-id">${n(C.a)}</span> vs <span class="drv-id">${n(C.b)}</span> (${C.n})</button>`).join(""),o=160,l=150,r=104,v=(C,u)=>{const x=-Math.PI/2+C/B.length*Math.PI*2,S=Math.max(0,Math.min(100,u))/100*r;return[o+S*Math.cos(x),l+S*Math.sin(x)]};let c="",g="";for(const C of[25,50,75,100]){const u=B.map((x,S)=>v(S,C).map(z=>z.toFixed(1)).join(",")).join(" ");c+=`<polygon points="${u}" fill="none" stroke="var(--track-off)" stroke-width="1"/>`}B.forEach((C,u)=>{const[x,S]=v(u,100),[z,ss]=v(u,118);g+=`<line x1="${o}" y1="${l}" x2="${x.toFixed(1)}" y2="${S.toFixed(1)}" stroke="var(--track-off)" stroke-width="1"/>`,g+=`<text x="${z.toFixed(1)}" y="${ss.toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-size="11.5" font-weight="600" fill="var(--ink-2)">${C.label}</text>`});const h=B.map((C,u)=>v(u,s[C.key]??0).map(x=>x.toFixed(1)).join(",")).join(" "),E=B.map((C,u)=>v(u,e[C.key]??0).map(x=>x.toFixed(1)).join(",")).join(" "),M=[["综合评分",(s.overall??0).toFixed(1),(e.overall??0).toFixed(1)],["正赛完赛",`P${s.finish}`,`P${e.finish}`],["排位名次",`P${s.qual_pos??"—"}`,`P${e.qual_pos??"—"}`],["直道极速",`${((I=s.top_speed)==null?void 0:I.toFixed(1))??"—"} km/h`,`${((es=e.top_speed)==null?void 0:es.toFixed(1))??"—"} km/h`],["有效超车",`${s.ov_made??0} 次`,`${e.ov_made??0} 次`],["正赛均速",Es(s.pace_avg),Es(e.pace_avg)],["ERS 部署",`${((ys=s.ers_total_deploy)==null?void 0:ys.toFixed(1))??"—"} MJ`,`${((rs=e.ers_total_deploy)==null?void 0:rs.toFixed(1))??"—"} MJ`]].map(([C,u,x])=>`
        <div class="sub-card" style="padding:10px 14px;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:12px;">
          <b class="mono" style="color:#3B82F6;">${n(u)}</b>
          <span class="mut" style="font-size:12px;font-weight:600;">${C}</span>
          <b class="mono r" style="color:#EC4899;">${n(x)}</b>
        </div>`).join("");t.querySelector("#compareCard").innerHTML=`
        <div class="h2h-controls">
          ${$t("gSelA",ze,"#3B82F6")}
          <span class="mono mut">VS</span>
          ${$t("gSelB",je,"#EC4899")}
          <span style="flex:1"></span>
          ${a}
        </div>
        <div class="cockpit">
          <div class="gauge-panel">
            <svg viewBox="0 0 320 300" style="width:100%;max-width:320px;">
              ${c}${g}
              <polygon points="${h}" fill="rgba(59,130,246,.22)" stroke="#3B82F6" stroke-width="2.4"/>
              <polygon points="${E}" fill="rgba(236,72,153,.20)" stroke="#EC4899" stroke-width="2.4"/>
            </svg>
            <div style="display:flex;gap:16px;margin-top:8px;font-size:12.5px;font-weight:600;">
              <span style="color:#3B82F6;">● <span class="drv-id" style="color:inherit;">${n(s.name)}</span></span>
              <span style="color:#EC4899;">● <span class="drv-id" style="color:inherit;">${n(e.name)}</span></span>
            </div>
          </div>
          <div style="display:grid;gap:8px;">${M}</div>
        </div>`;const j=(C,u)=>{const x=t.querySelector("#"+C);if(!x)return;const S=x.querySelector(".g-select-btn");S.onclick=z=>{z.stopPropagation(),document.querySelectorAll(".g-select.is-open").forEach(js=>{js!==x&&js.classList.remove("is-open")});const ss=x.classList.toggle("is-open");S.setAttribute("aria-expanded",String(ss))},x.querySelectorAll(".g-select-opt").forEach(z=>{z.onclick=()=>{x.classList.remove("is-open"),u(Number(z.dataset.val))}})};j("gSelA",C=>{ze=C,Ie()}),j("gSelB",C=>{je=C,Ie()}),document.querySelectorAll("#compareCard [data-ra]").forEach(C=>{C.onclick=()=>{const u=_.findIndex(S=>S.name===C.dataset.ra),x=_.findIndex(S=>S.name===C.dataset.rb);u>=0&&x>=0&&(ze=u,je=x,Ie())}})}const st=t.querySelector("#sec-telemetry"),$e=_.filter(s=>s.tyre_corners&&Array.isArray(s.tyre_corners.perLapPct)),et=_.filter(s=>s.fuel&&s.fuel.perLapKg!=null),tt=_.filter(s=>s.speed_profile&&s.speed_profile.median!=null),le=_.filter(s=>s.assists&&(s.assists.tc!=null||s.assists.abs!=null));if(_.filter(s=>s.brake_bias&&s.brake_bias.avg!=null),st&&!$e.length&&!et.length&&!tt.length&&!le.length)st.style.display="none";else if(st){const s=t.querySelector("#tyreWearCard");if(s)if(!$e.length)s.innerHTML='<h3 class="card-h">四轮胎损热力与衰退曲线</h3><p class="mut">本场暂无逐圈胎损数据。</p>';else{let l=0;const r=()=>{const v=$e[l]||$e[0],c=v.tyre_corners,[g,h,E,$]=c.perLapPct||[0,0,0,0],M=Math.max(g,h,E,$,1),j=u=>{const x=u/M;return x>=.85?"#EF4444":x>=.6?"#F59E0B":"#10B981"},i=(u,x)=>`
              <div class="sub-card" style="padding:12px 14px;display:flex;align-items:center;justify-content:space-between;gap:8px;">
                <span class="mono" style="font-size:11px;font-weight:700;color:var(--ink-3);">${u}</span>
                <b class="mono" style="font-size:16px;color:${j(x)};">${x.toFixed(2)}<span style="font-size:10px;font-weight:500;"> %/圈</span></b>
              </div>`,I=c.curve||[];let es="";if(I.length>=2){const ve=Math.max(2,...I.map(G=>G[0])),Ge=Math.max(20,Math.ceil(Math.max(...I.map(G=>G[2]))/10)*10),Ve=G=>36+(G-1)/Math.max(1,ve-1)*470,he=G=>14+(1-G/Ge)*125;let Ls="";for(let G=0;G<=3;G++){const Se=Math.round(G/3*Ge),we=he(Se);Ls+=`<line x1="36" y1="${we.toFixed(1)}" x2="506" y2="${we.toFixed(1)}" stroke="var(--track-off)" stroke-width="1"/>`,Ls+=`<text x="30" y="${we.toFixed(1)}" text-anchor="end" dominant-baseline="central" font-family="var(--mono)" font-size="10" fill="var(--ink-3)">${Se}%</text>`}const ts=I.map(G=>`${Ve(G[0]).toFixed(1)},${he(G[1]).toFixed(1)}`).join(" "),Ys=I.map(G=>`${Ve(G[0]).toFixed(1)},${he(G[2]).toFixed(1)}`).join(" ");es=`
                <div class="chart-box" style="margin-top:12px;">
                  <svg viewBox="0 0 520 165" style="width:100%;height:auto;display:block;">
                    ${Ls}
                    <polyline fill="none" points="${Ys}" stroke="#F43F5E" stroke-width="2" stroke-dasharray="4 3" opacity="0.85"/>
                    <polyline fill="none" points="${ts}" stroke="#2563EB" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
                  </svg>
                  <div style="display:flex;gap:14px;justify-content:flex-end;font-size:11px;color:var(--ink-3);margin-top:4px;">
                    <span><i class="tdot" style="background:#2563EB;margin-right:4px;"></i>四轮均损</span>
                    <span><i class="tdot" style="background:#F43F5E;margin-right:4px;"></i>最重单轮峰值 (${n(c.peakCornerName||"FL")} ${c.peakCorner??"—"}%)</span>
                  </div>
                </div>`}const ys=$e.slice(0,10).map((u,x)=>`
              <button type="button" class="pill ${x===l?"is-tonal":""}" data-widx="${x}" style="cursor:pointer;height:28px;font-size:11.5px;border:0;">
                <i class="tdot" style="background:${F(u.team)}"></i>${n(u.name)}
              </button>`).join(""),rs=c.frontRearBias>.15?`前轮偏重 (+${c.frontRearBias}%)`:c.frontRearBias<-.15?`后轮偏重 (${c.frontRearBias}%)`:"前后均衡",C=c.leftRightBias>.15?`左侧偏重 (+${c.leftRightBias}%)`:c.leftRightBias<-.15?`右侧偏重 (${c.leftRightBias}%)`:"左右均衡";s.innerHTML=`
              <h3 class="card-h">四轮胎损热力与衰退曲线 <span class="pill is-tonal">${n(v.name)} · 峰值 ${c.peakCorner??"—"}%</span></h3>
              <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;">${ys}</div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                ${i("左前 FL",g)}${i("右前 FR",h)}
                ${i("左后 RL",E)}${i("右后 RR",$)}
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;">
                <span class="pill">前后荷载：${rs}</span>
                <span class="pill">左右荷载：${C}</span>
                <span class="pill">完赛均损：${c.finalAvg??"—"}%</span>
              </div>
              ${es}`,s.querySelectorAll("[data-widx]").forEach(u=>{u.onclick=()=>{l=Number(u.dataset.widx),r()}})};r()}const e=t.querySelector("#fuelCard");if(e)if(!et.length)e.innerHTML='<h3 class="card-h">燃油策略与单圈耗油</h3><p class="mut">本场暂无燃油遥测数据。</p>';else{const l=[...et].sort((g,h)=>(g.fuel.perLapKg??99)-(h.fuel.perLapKg??99)),r=((Ot=l[0])==null?void 0:Ot.fuel.perLapKg)??1,v=((Gt=l[l.length-1])==null?void 0:Gt.fuel.perLapKg)??2,c=l.slice(0,10).map(g=>{const h=g.fuel,E=h.endRemLaps!=null?`${h.endRemLaps>=0?"+":""}${h.endRemLaps.toFixed(2)} 圈`:`${h.endKg} kg`,$=h.minRemLaps!=null?`${h.minRemLaps>=0?"+":""}${h.minRemLaps.toFixed(2)}`:"—",M=h.minRemLaps!=null&&h.minRemLaps<-.3;return`<tr>
              <td><i class="tdot" style="background:${F(g.team)};margin-right:6px;"></i><span class="drv-id">${n(g.name)}</span></td>
              <td class="r mono">${h.startKg} kg</td>
              <td class="r mono"><b>${h.perLapKg.toFixed(3)}</b></td>
              <td class="r mono">${E}</td>
              <td class="r mono" style="color:${M?"var(--neg)":"var(--ink-3)"};font-weight:${M?"700":"500"};">${$}</td>
            </tr>`}).join("");e.innerHTML=`
            <h3 class="card-h">燃油策略与单圈耗油 <span class="pill is-tonal">最省油 ${n(((Vt=l[0])==null?void 0:Vt.name)||"—")} · ${r.toFixed(3)} kg/圈</span></h3>
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
              <span class="pill">全场最低单圈耗油 ${r.toFixed(3)} kg</span>
              <span class="pill">最高 ${v.toFixed(3)} kg</span>
            </div>
            <div class="tbl-wrap"><table class="rtbl">
              <thead><tr><th>车手</th><th class="r">起步油量</th><th class="r">kg/圈</th><th class="r">完赛余量</th><th class="r">最低余量</th></tr></thead>
              <tbody>${c}</tbody>
            </table></div>`}const a=t.querySelector("#slipstreamCard");if(a)if(!tt.length)a.innerHTML='<h3 class="card-h">干净空气 vs 尾流/DRS 极速拆解</h3><p class="mut">本场暂无逐圈极速分布数据。</p>';else{const l=[...tt].sort((c,g)=>(g.speed_profile.slipstreamGain??0)-(c.speed_profile.slipstreamGain??0)),r=Math.max(1,((Wt=l[0])==null?void 0:Wt.speed_profile.slipstreamGain)??1),v=l.slice(0,10).map(c=>{const g=c.speed_profile,h=Math.min(100,Math.max(10,g.slipstreamGain/r*100));return`<div style="display:grid;grid-template-columns:minmax(0,118px) 62px minmax(0,1fr) 74px;align-items:center;gap:10px;padding:7px 12px;border-radius:999px;background:var(--surface-2);">
              <span style="display:flex;align-items:center;gap:6px;min-width:0;"><i class="tdot" style="background:${F(c.team)}"></i><span class="drv-id" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${n(c.name)}</span></span>
              <span class="mono mut" style="font-size:11.5px;text-align:right;">${g.median.toFixed(0)} km/h</span>
              <span class="bar-track"><span class="bar-fill" style="width:${h.toFixed(1)}%;background:linear-gradient(90deg,#0EA5E9,#8B5CF6);"></span></span>
              <span class="mono r" style="font-size:12px;font-weight:700;color:var(--accent);">+${g.slipstreamGain.toFixed(1)}</span>
            </div>`}).join("");a.innerHTML=`
            <h3 class="card-h">干净空气 vs 尾流/DRS 极速增益 <span class="pill is-tonal">最大增益 +${r.toFixed(1)} km/h</span></h3>
            <p class="mut" style="font-size:12px;margin:0 0 12px;">左侧为逐圈中位极速（干净空气基准），右侧条形为本场峰值极速相对中位值的尾流/DRS 额外增益。</p>
            <div style="display:grid;gap:7px;">${v}</div>`}const o=t.querySelector("#assistsCard");if(o){const l=le.filter(h=>h.assists.isNoAssist).length,r=le.filter(h=>h.assists.abs).length,v=le.filter(h=>String(h.assists.tc||"").toUpperCase()==="MEDIUM").length,c=le.filter(h=>String(h.assists.tc||"").toUpperCase()==="FULL").length,g=le.map(h=>{const E=h.assists,$=String(E.tc||"OFF").toUpperCase();return`<tr>
            <td><i class="tdot" style="background:${F(h.team)};margin-right:6px;"></i><span class="drv-id">${n(h.name)}</span></td>
            <td><span class="pill ${$==="OFF"?"is-tonal":""}" style="height:22px;font-size:10.5px;">TC ${n($)}</span></td>
            <td><span class="pill ${E.abs?"":"is-tonal"}" style="height:22px;font-size:10.5px;">${E.abs?"ABS ON":"ABS OFF"}</span></td>
            <td class="mono mut" style="font-size:11.5px;">${n((E.mixModes||[E.fuel_mix||"Standard"]).join("/"))}</td>
          </tr>`}).join("");o.innerHTML=`
          <h3 class="card-h">车手辅助配置分布 <span class="pill is-tonal">纯手操 ${l}/${le.length||_.length}</span></h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
            <span class="pill is-tonal">纯手操 ${l} 人</span>
            <span class="pill">TC 中 ${v} · 全 ${c}</span>
            <span class="pill">ABS 开 ${r} 人</span>
          </div>
          <div class="tbl-wrap"><table class="rtbl">
            <thead><tr><th>车手</th><th>牵引力</th><th>防抱死</th><th>燃油模式</th></tr></thead>
            <tbody>${g}</tbody>
          </table></div>`}}let ie=0,De=null;const N=t.querySelector("#replayCard"),Oe=t.querySelector("#sec-replay"),xs=H.event_replay,os=H.event_insights||null;let at=null;const St=s=>{const e=String(s||"").toUpperCase();return e==="S"||e.includes("SOFT")?["S","#E53935","#fff"]:e==="M"||e.includes("MED")?["M","#F5B82E","#1a1200"]:e==="H"||e.includes("HARD")?["H","#CBD5E1","#0B192C"]:e==="I"||e.includes("INTER")?["I","#2E9E5B","#fff"]:e==="W"||e.includes("WET")?["W","#2563EB","#fff"]:["","transparent","inherit"]},zs=s=>{const e=Math.max(0,s),a=Math.floor(e/60),o=Math.floor(e%60),l=Math.floor((e-Math.floor(e))*10);return`${String(a).padStart(2,"0")}:${String(o).padStart(2,"0")}.${l}`},wt=s=>{const e=Math.max(0,Math.round(s)),a=Math.floor(e/60),o=e%60;return`${a}m${String(o).padStart(2,"0")}s`},kt=s=>{if(!s||s<=0)return"—";const e=Math.floor(s/6e4),a=(s%6e4/1e3).toFixed(3).padStart(6,"0");return`${e}:${a}`};if(N&&xs&&Array.isArray(xs.events)&&xs.events.length&&Array.isArray(xs.grid)&&xs.grid.length){N.classList.add("rp-card-root");const s=new Map(_.map(d=>[d.index,d])),e=xs.grid.filter(d=>s.has(d)),a=new Map(e.map((d,m)=>[d,m+1])),o=new Map(e.map(d=>{const m=s.get(d),q=m.stints_visual&&m.stints_visual[0]||m.stints_brief&&m.stints_brief[0]&&m.stints_brief[0].compound||"";return[d,St(q)[0]]})),l=H.curves||{},r=new Map,v=new Map;let c=1/0;for(const d of e){const m=l[String(d)]||[],q=new Map,y=new Map;let L=1/0;for(const P of m)P&&P.lap&&P.ms>0&&(q.set(Number(P.lap),Number(P.ms)),P.ms<L&&(L=P.ms),P.ms<c&&(c=P.ms),y.set(Number(P.lap),L));r.set(d,q),v.set(d,y)}const g=xs.lap_telem||{},h=Number(xs.duration)||Math.max(1,xs.events[xs.events.length-1][0]),E=(xs.finish||[]).filter(d=>s.has(d)),$=[];let M=[...e];const j=new Set,i=new Set,I=new Map(o),es=new Map(e.map(d=>[d,0]));let ys=null,rs=1,C="";const u=(d,m,q,y=null,L=null)=>({t:d,lap:m,order:[...M],retired:new Set(j),pitting:new Set(i),tyres:new Map(I),ovCount:new Map(es),flHolder:ys,scState:C,feedItem:q,flashA:y,flashB:L});$.push(u(0,1,{t:0,lap:1,tag:"START",tone:"tonal",txt:"五灯熄灭，正赛发车！",a:-1,b:-1}));for(const d of xs.events){const[m,q,y,L,P,Ss]=d;rs=Math.max(rs,q||1);const Is=((Ut=s.get(L))==null?void 0:Ut.name)||`#${L}`,_e=((Yt=s.get(P))==null?void 0:Yt.name)||`#${P}`;let f=null,T=null,V=null;if(y==="OV"){if(M.includes(L)&&M.includes(P)&&!j.has(L)&&!j.has(P)){const O=M.indexOf(L),us=M.indexOf(P);O>us&&(M.splice(O,1),M.splice(us,0,L),Ss!=="PIT"&&es.set(L,(es.get(L)||0)+1),T=L,V=P,f={t:m,lap:q,tag:Ss==="PIT"?"PIT OV":"OVERTAKE",tone:Ss==="PIT"?"plain":"pos",txt:`${Is} 超越 ${_e} · ${Ss==="PIT"?"进站让位":Ss||"赛道超车"}`,a:L,b:P})}}else if(y==="PIT")i.add(L),f={t:m,lap:q,tag:"PIT IN",tone:"warn",txt:`${Is} 驶入维修区`,a:L,b:-1};else if(y==="TYR")i.delete(L),Ss&&I.set(L,Ss),f={t:m,lap:q,tag:"TYRE",tone:"tonal",txt:`${Is} 换上 ${Ss} 胎出站`,a:L,b:-1};else if(y==="FL")ys=L,f={t:m,lap:q,tag:"FASTEST",tone:"fl",txt:`${Is} 刷出全场最快圈 ${kt(P)}`,a:L,b:-1};else if(y==="COL")f={t:m,lap:q,tag:"CONTACT",tone:"neg",txt:`${Is} 与 ${_e} 发生碰撞 (${Ss})`,a:L,b:P};else if(y==="DNF"){j.add(L),i.delete(L);const O=M.indexOf(L);O>=0&&(M.splice(O,1),M.push(L)),f={t:m,lap:q,tag:"DNF",tone:"neg",txt:`${Is} 退赛 (${Ss||"Retired"})`,a:L,b:-1}}else if(y==="SC"){const O=String(Ss||"");if(O.includes("DEPLOYED")||O.includes("RETURNING")){C=O;const us=O.startsWith("VSC"),oe=us?O.includes("RETURNING")?"虚拟安全车即将结束":"虚拟安全车 (VSC) 出动":O.includes("RETURNING")?"安全车本圈进站":"安全车 (SC) 出动";f={t:m,lap:q,tag:us?"VSC":"SC",tone:"warn",txt:oe,a:-1,b:-1}}else if(O.includes("RESUME_RACE")||O.includes("RETURNED")){const us=!!C;C="",us&&(f={t:m,lap:q,tag:"GREEN",tone:"pos",txt:"绿旗挥动，比赛恢复！",a:-1,b:-1})}}f&&$.push(u(m,rs,f,T,V))}E.length===M.length&&E.some((d,m)=>M[m]!==d)?(M=[...E],i.clear(),C="",$.push(u(h+.5,rs,{t:h+.5,lap:rs,tag:"FINISH",tone:"tonal",txt:"格子旗挥动 · 计入赛后罚时，官方最终名次落定",a:-1,b:-1}))):(i.clear(),C="",$.push(u(h,rs,{t:h,lap:rs,tag:"FINISH",tone:"tonal",txt:`格子旗挥动 · ${((Kt=s.get(M[0]))==null?void 0:Kt.name)||""} 率先冲线夺冠！`,a:-1,b:-1})));const S=$[$.length-1].t,z=64,ss=new Array(z).fill(0),js=new Array(z).fill(0);for(const d of xs.events){const m=Math.min(z-1,Math.max(0,Math.floor(d[0]/Math.max(1,S)*z)));d[2]==="OV"&&d[5]!=="PIT"?ss[m]++:d[2]==="COL"&&js[m]++}const ve=Math.max(1,...ss.map((d,m)=>d+js[m]*2)),Ge=(os&&os.sc_windows||[]).map(d=>{const m=d.tStart/Math.max(1,S)*640,q=d.tEnd/Math.max(1,S)*640;return`<rect x="${m.toFixed(1)}" y="0" width="${Math.max(4,q-m).toFixed(1)}" height="22" fill="${d.type==="VSC"?"rgba(250,204,21,.34)":"rgba(245,158,11,.36)"}"/>`}).join(""),Ve=ss.map((d,m)=>{const q=js[m],y=m*10+1,L=Math.round(d/ve*18),P=Math.round(q*2/ve*20);return(L>0?`<rect x="${y}" y="${22-L}" width="7" height="${L}" rx="2" fill="var(--accent)" opacity=".55"/>`:"")+(P>0?`<rect x="${y+2}" y="${22-P}" width="3" height="${P}" rx="1.5" fill="var(--neg)"/>`:"")}).join(""),he=(os&&os.highlights||[]).map(d=>`<button type="button" class="rp-hl-chip" data-hlt="${d.t}" title="${n(d.desc||"")}"><span>${d.icon||"⚡"}</span><span>${n(d.label)}</span></button>`).join("");let Ls=!1,ts=null,Ys=44;N.innerHTML=`
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px;">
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
            <span class="pill is-tonal mono" id="rpClockBadge" style="height:30px;font-size:12px;">00:00.0 / ${zs(S)}</span>
            <span class="pill mono" id="rpLapBadge" style="height:30px;font-size:12px;">LAP 01</span>
            <span class="pill" id="rpEvCount" style="height:30px;font-size:11.5px;">0 / ${$.length-1} 事件</span>
            <button type="button" id="rpFocusBtn" class="rp-focus-btn" title="单屏全览全部车手（Esc 退出）">⛶ 专注全屏</button>
          </div>
        </div>
        <div id="rpScBanner" class="rp-sc-banner" role="status" aria-live="polite">
          <span id="rpScText">SAFETY CAR DEPLOYED</span>
          <span id="rpScSub" class="mono">ALL CARS HOLD POSITION</span>
        </div>
        ${he?`<div class="rp-hl-bar" id="rpHlBar">${he}</div>`:""}
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
          <span class="mono mut" style="font-size:11px;">00:00</span>
          <div class="rp-pulse-wrap">
            <svg id="rpPulseSvg" class="rp-pulse-svg" viewBox="0 0 640 22" preserveAspectRatio="none" aria-label="赛事事件密度脉冲图">
              ${Ge}${Ve}
              <line id="rpPulseNeedle" x1="0" y1="0" x2="0" y2="22" stroke="var(--ink)" stroke-width="2"/>
            </svg>
            <input type="range" id="rpSlider" min="0" max="${S.toFixed(1)}" step="0.5" value="0" style="width:100%;margin:0;accent-color:var(--accent);cursor:pointer;" aria-label="比赛实时时间轴"/>
          </div>
          <span class="mono mut" style="font-size:11px;">${zs(S)}</span>
        </div>
        <div id="rpFocusHud" class="rp-focus-hud"></div>
        <div class="rp-layout">
          <div class="rp-tower-wrap">
            <div id="rpStage" style="position:relative;height:${e.length*44+8}px;overflow:hidden;">
              ${e.map(d=>{const m=s.get(d);return`<div class="rp-row rp-row-click" data-ridx="${d}" title="点击追踪 ${n(m.name)}" style="position:absolute;left:0;right:0;top:0;height:38px;display:flex;align-items:center;gap:8px;padding:0 12px 0 8px;border-radius:999px;background:var(--surface-2);transition:transform 0.42s cubic-bezier(0.22,1,0.36,1),background-color 0.22s ease,opacity 0.25s ease;">
                  <span class="rp-pos mono" style="width:30px;height:22px;border-radius:999px;display:grid;place-items:center;font-size:11px;font-weight:800;background:var(--surface);color:var(--ink);flex:none;"></span>
                  <span style="display:flex;align-items:center;gap:6px;width:128px;min-width:0;flex:none;">
                    <i class="tdot" style="background:${F(m.team)};flex:none;"></i>
                    <span class="drv-id" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12.5px;">${n(m.name)}</span>
                  </span>
                  <span class="rp-tyre" style="width:20px;height:20px;border-radius:50%;display:grid;place-items:center;font:800 10px/1 var(--mono);flex:none;"></span>
                  <span class="bar-track" style="flex:1 1 60px;min-width:40px;height:7px;"><span class="rp-bar bar-fill" style="width:100%;transition:width 0.42s cubic-bezier(0.22,1,0.36,1);"></span></span>
                  <span class="rp-row-telem">
                    <span class="rp-laptime" title="上一圈圈速">—</span>
                    <span class="rp-meter rp-meter-wear" title="最高胎耗"><span class="rp-meter-bar"><i class="rp-meter-fill rp-wear-fill" style="width:0%"></i></span><span class="rp-wear-txt">—</span></span>
                    <span class="rp-meter rp-meter-ers" title="ERS 余电"><span class="rp-meter-bar"><i class="rp-meter-fill rp-ers-fill" style="width:0%;background:#0EA5E9;"></i></span><span class="rp-ers-txt">—</span></span>
                  </span>
                  <span class="rp-ov mono" style="width:46px;text-align:right;font-size:10.5px;color:var(--ink-3);white-space:nowrap;flex:none;"></span>
                  <span class="rp-delta mono" style="width:44px;text-align:right;font-size:11px;font-weight:700;white-space:nowrap;flex:none;"></span>
                </div>`}).join("")}
            </div>
          </div>
          <div class="rp-ticker-wrap" style="margin-top:12px;">
            <div id="rpTicker" class="rp-ticker-list" style="display:grid;gap:6px;padding:12px 16px;border-radius:20px;background:var(--surface-2);min-height:64px;"></div>
          </div>
        </div>`;const G=new Map;N.querySelectorAll(".rp-row").forEach(d=>G.set(Number(d.dataset.ridx),d));const Se=N.querySelector("#rpStage"),we=N.querySelector(".rp-tower-wrap"),lt=N.querySelector("#rpSlider"),it=N.querySelector("#rpPulseSvg"),ot=N.querySelector("#rpPulseNeedle"),rt=N.querySelector("#rpPlayBtn"),_a=N.querySelector("#rpResetBtn"),Zt=N.querySelector("#rpFocusBtn"),Ca=N.querySelector("#rpClockBadge"),qa=N.querySelector("#rpLapBadge"),Ma=N.querySelector("#rpEvCount"),Jt=N.querySelector("#rpScBanner"),Fa=N.querySelector("#rpScText"),Ea=N.querySelector("#rpScSub"),We=N.querySelector("#rpFocusHud"),La=N.querySelector("#rpTicker");let bs=0,Qt=-1,Xt=30,me=!1,ct=0;const dt=()=>{const d=e.length||1;if(Ls){const m=Math.max(280,(we.clientHeight||window.innerHeight-210)-6);Ys=Math.max(24,Math.min(44,Math.floor(m/d)));const q=Math.max(20,Ys-4);Se.style.height=`${d*Ys+4}px`,G.forEach(y=>{y.style.height=`${q}px`,y.style.fontSize=Ys<30?"11px":"12.5px"})}else Ys=44,Se.style.height=`${d*44+8}px`,G.forEach(m=>{m.style.height="38px",m.style.fontSize="12.5px"})},Ta=d=>{let m=0,q=$.length-1;for(;m<q;){const y=m+q+1>>1;$[y].t<=d?m=y:q=y-1}return m},$s=(d,m=!1)=>{var Is,_e;if(bs=Math.max(0,Math.min(S,d)),lt.value=bs.toFixed(1),Ca.textContent=`${zs(bs)} / ${zs(S)}`,ot){const f=bs/Math.max(1,S)*640;ot.setAttribute("x1",f.toFixed(1)),ot.setAttribute("x2",f.toFixed(1))}const q=Ta(bs);if(!m&&q===Qt)return;Qt=q;const y=$[q];if(qa.textContent=`LAP ${String(y.lap).padStart(2,"0")}`,Ma.textContent=`${q} / ${$.length-1} 事件`,y.scState){const f=y.scState.startsWith("VSC"),T=y.scState.includes("RETURNING");Jt.className=`rp-sc-banner is-show ${f?"is-vsc":"is-sc"}`,Fa.textContent=f?T?"🟡 VIRTUAL SAFETY CAR ENDING · 虚拟安全车即将结束":"🟡 VIRTUAL SAFETY CAR · 虚拟安全车出动":T?"🟡 SAFETY CAR IN THIS LAP · 本圈安全车进站":"🟡 SAFETY CAR DEPLOYED · 安全车已出动",Ea.textContent=`LAP ${y.lap} · ${zs(bs)}`}else Jt.className="rp-sc-banner";if(ts!==null&&y.order.includes(ts)){const f=y.order.indexOf(ts),T=s.get(ts),V=f>0?(Is=s.get(y.order[f-1]))==null?void 0:Is.name:"领跑全场",O=f<y.order.length-1?(_e=s.get(y.order[f+1]))==null?void 0:_e.name:"队尾",us=(g[String(ts)]||{})[String(y.lap)]||[-1,-1];We.className="rp-focus-hud is-show",We.innerHTML=`<span>🎯 追踪中：<b>${n((T==null?void 0:T.name)||"")}</b> · <b>P${f+1}</b> · 前车 ${n(V)} / 后车 ${n(O)} · 超车 ${y.ovCount.get(ts)||0} 次${us[0]>=0?` · 胎耗 ${us[0]}%`:""}${us[1]>=0?` · ERS ${us[1]}%`:""}</span><button type="button" class="rp-hud-clear" id="rpHudClear">取消追踪</button>`;const oe=We.querySelector("#rpHudClear");oe&&(oe.onclick=()=>{ts=null,$s(bs,!0)})}else We.className="rp-focus-hud";const L=Ls?16:3,P=[];for(let f=q;f>=0&&P.length<L;f--){const T=$[f].feedItem;T&&(ts!==null&&T.a!==ts&&T.b!==ts&&T.tag!=="START"&&T.tag!=="FINISH"&&T.tag!=="SC"&&T.tag!=="VSC"&&T.tag!=="GREEN"||P.push(T))}La.innerHTML=(P.length?P:[$[q].feedItem]).filter(Boolean).map((f,T)=>{const V=f.tone==="pos"?"color-mix(in srgb,var(--pos) 14%,transparent)":f.tone==="neg"?"color-mix(in srgb,var(--neg) 14%,transparent)":f.tone==="warn"?"color-mix(in srgb,var(--warn) 18%,transparent)":f.tone==="fl"?"var(--flp-soft)":"var(--tonal)",O=f.tone==="pos"?"var(--pos)":f.tone==="neg"?"var(--neg)":f.tone==="warn"?"var(--warn)":f.tone==="fl"?"var(--flp)":"var(--tonal-ink)";return`<div style="display:flex;align-items:center;gap:8px;font-size:${T===0?"12.5px":"11.5px"};opacity:${T===0?"1":"0.72"};font-weight:${T===0?"600":"400"};">
            <span class="mono mut" style="font-size:10.5px;flex:none;">${zs(f.t)}·L${f.lap}</span>
            <span class="mono" style="padding:2px 7px;border-radius:999px;font-size:10px;font-weight:700;background:${V};color:${O};flex:none;">${n(f.tag)}</span>
            <span style="color:var(--ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${n(f.txt)}</span>
          </div>`}).join("");const Ss=y.order.length;y.order.forEach((f,T)=>{var da,pa,ua;const V=G.get(f);if(!V)return;const O=y.retired.has(f),us=y.pitting.has(f),oe=(y.flashA===f||y.flashB===f)&&q>0,ut=ts===f,ea=ts!==null&&!ut;V.style.transform=`translateY(${T*Ys}px)`,V.classList.toggle("is-focused",ut),V.classList.toggle("is-dimmed",ea&&!O),V.style.opacity=O?"0.38":ea?"0.48":"1",V.style.background=ut||T===0?"var(--tonal)":oe?"color-mix(in srgb, var(--accent) 12%, var(--surface-2))":"var(--surface-2)";const vt=V.querySelector(".rp-pos");vt.textContent=O?"DNF":`P${T+1}`,vt.style.background=T===0?"var(--accent)":"var(--surface)",vt.style.color=T===0?"#fff":"var(--ink)";const[Aa,Pa,Ra]=St(y.tyres.get(f)),ht=V.querySelector(".rp-tyre");ht.textContent=Aa,ht.style.background=Pa,ht.style.color=Ra;const Na=O?6:Math.max(14,100-T*(82/Math.max(1,Ss-1))),ta=V.querySelector(".rp-bar");ta.style.width=`${Na.toFixed(1)}%`,ta.style.background=T===0?"linear-gradient(90deg,#0EA5E9,#3B82F6,#8B5CF6,#EC4899)":F((da=s.get(f))==null?void 0:da.team);const Ue=y.lap>1?y.lap-1:bs>=S-1?y.lap:0,ge=Ue>0&&((pa=r.get(f))==null?void 0:pa.get(Ue))||0,aa=V.querySelector(".rp-laptime");aa.textContent=ge>0?kt(ge):"—";const Ha=ge>0&&ge<=c+2,za=Ue>0&&((ua=v.get(f))==null?void 0:ua.get(Ue))||1/0;aa.className=`rp-laptime${Ha?" is-fl":ge>0&&ge<=za?" is-pb":""}`;const na=(g[String(f)]||{})[String(y.lap)]||(g[String(f)]||{})[String(Math.max(1,y.lap-1))]||[-1,-1],Ce=na[0],mt=na[1],gt=V.querySelector(".rp-wear-fill"),la=V.querySelector(".rp-wear-txt");Ce>=0?(gt.style.width=`${Math.min(100,Ce)}%`,gt.style.background=Ce>=65?"#EF4444":Ce>=40?"#F59E0B":"#22C55E",la.textContent=`${Ce}%`):(gt.style.width="0%",la.textContent="—");const ia=V.querySelector(".rp-ers-fill"),oa=V.querySelector(".rp-ers-txt");mt>=0?(ia.style.width=`${Math.min(100,mt)}%`,oa.textContent=`${mt}%`):(ia.style.width="0%",oa.textContent="—");const ra=V.querySelector(".rp-ov"),ca=y.ovCount.get(f)||0;y.flHolder===f?ra.innerHTML='<span class="fl-purple" style="font-size:10px;padding:2px 6px;">FL</span>':ra.textContent=ca>0?`超${ca}`:"";const Ts=V.querySelector(".rp-delta");if(us)Ts.textContent="PIT",Ts.style.color="var(--warn)";else if(O)Ts.textContent="OUT",Ts.style.color="var(--neg)";else{const Ye=(a.get(f)||T+1)-(T+1);Ye>0?(Ts.textContent=`▲+${Ye}`,Ts.style.color="var(--pos)"):Ye<0?(Ts.textContent=`▼${Ye}`,Ts.style.color="var(--neg)"):(Ts.textContent="—",Ts.style.color="var(--ink-3)")}})},ke=()=>{me=!1,ie&&(cancelAnimationFrame(ie),ie=0),rt.textContent="▶ 实时播放"},sa=d=>{if(!me)return;const m=Math.min(.1,(d-ct)/1e3);ct=d;const q=bs+m*Xt;if(q>=S){$s(S,!0),ke();return}$s(q),ie=requestAnimationFrame(sa)},pt=()=>{bs>=S-.1&&$s(0,!0),me=!0,rt.textContent="⏸ 暂停",ct=performance.now(),ie=requestAnimationFrame(sa)},Ba=d=>{Ls=d,N.classList.toggle("is-fullscreen",d),document.documentElement.classList.toggle("rp-focus-open",d),document.body.style.overflow=d?"hidden":"",Zt.textContent=d?"✕ 退出专注":"⛶ 专注全屏",requestAnimationFrame(()=>{dt(),$s(bs,!0)})};at=(d,m=!0)=>{Oe&&!Ls&&Oe.scrollIntoView({behavior:"smooth",block:"start"}),$s(Math.max(0,Number(d)||0),!0),m&&!me&&pt()},rt.onclick=()=>{me?ke():pt()},_a.onclick=()=>{ke(),$s(0,!0)},Zt.onclick=()=>Ba(!Ls),lt.oninput=()=>{ke(),$s(Number(lt.value),!0)},it&&(it.onclick=d=>{const m=it.getBoundingClientRect(),q=Math.max(0,Math.min(1,(d.clientX-m.left)/Math.max(1,m.width)));ke(),$s(q*S,!0)}),N.querySelectorAll("#rpSpeedBtns [data-spd]").forEach(d=>{d.onclick=()=>{Xt=Number(d.dataset.spd),N.querySelectorAll("#rpSpeedBtns [data-spd]").forEach(m=>m.classList.toggle("is-tonal",m===d))}}),N.querySelectorAll("#rpHlBar [data-hlt]").forEach(d=>{d.onclick=()=>{$s(Number(d.dataset.hlt),!0),me||pt()}}),G.forEach((d,m)=>{d.onclick=()=>{ts=ts===m?null:m,$s(bs,!0)}}),De=()=>{Ls&&(dt(),$s(bs,!0))},window.addEventListener("resize",De),dt(),$s(0,!0)}else Oe&&(Oe.style.display="none");const nt=t.querySelector("#eventInsightsWrap"),_t=t.querySelector("#legacyCombatGrid"),Ct=t.querySelector("#rhythmCard");if(nt&&os){Ct&&(Ct.style.display="none"),_t&&(_t.style.gridTemplateColumns="1fr");const s=(os.battles||[]).length?(os.battles||[]).map(i=>`
            <div class="ei-row">
              <div class="ei-row-main">
                <div class="ei-row-title">
                  <span>${n(i.aName)} vs ${n(i.bName)}</span>
                  <span class="ei-badge-pos ei-badge-up">${i.exchanges} 次互超</span>
                </div>
                <div class="ei-row-sub">L${i.lapStart}${i.lapEnd>i.lapStart?`–L${i.lapEnd}`:""} · 持续 ${i.dur}s · 胜出 <b>${n(i.winnerName)}</b>${i.zones&&i.zones.length?` · ${n(i.zones.join(" / "))}`:""}</div>
              </div>
              <button type="button" class="ei-jump" data-jump="${Math.max(0,i.tStart-2)}">▶ ${zs(i.tStart)}</button>
            </div>`).join(""):'<p class="mut" style="font-size:12.5px;margin-top:8px;">本场暂无多回合往复缠斗。</p>',e=os.lead_timeline&&os.lead_timeline.leaders||[],a=os.lead_timeline&&os.lead_timeline.changes||[],o=["#0B57D0","#7C5CFF","#EC799B","#0C8A67","#F59E0B","#64748B"],l=e.length?`<div class="ei-lead-bar">${e.map((i,I)=>`<span style="width:${Math.max(3,i.pct)}%;background:${o[I%o.length]};" title="${n(i.name)} · ${wt(i.sec)} (${i.pct}%)"></span>`).join("")}</div>`:"",r=e.slice(0,5).map((i,I)=>`
        <div class="ei-row">
          <div class="ei-row-main">
            <div class="ei-row-title"><i class="tdot" style="background:${o[I%o.length]};"></i><span>${n(i.name)}</span></div>
            <div class="ei-row-sub">领跑 ${i.stints} 段 · 全场占比 ${i.pct}%</div>
          </div>
          <span class="mono" style="font-weight:800;font-size:13px;color:var(--ink);">${wt(i.sec)}</span>
        </div>`).join(""),v=a.length?`<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;">${a.slice(0,4).map(i=>`<button type="button" class="ei-jump" data-jump="${Math.max(0,i.t-2)}" title="${n(i.fromName)} → ${n(i.toName)}">▶ L${i.lap} ${n(i.toName)} 登顶</button>`).join("")}</div>`:"",c=os.start_15s||[],g=c.filter(i=>i.gain15s>0).slice(0,4),h=[...c].sort((i,I)=>i.gain15s-I.gain15s).filter(i=>i.gain15s<0).slice(0,3),E=[...g,...h].map(i=>{const I=i.gain15s>0,es=i.gainL1-i.gain15s;return`<div class="ei-row">
          <div class="ei-row-main">
            <div class="ei-row-title">
              <span>${n(i.name)}</span>
              <span class="ei-badge-pos ${I?"ei-badge-up":"ei-badge-dn"}">15s ${I?`+${i.gain15s}`:i.gain15s}</span>
            </div>
            <div class="ei-row-sub">P${i.grid} → 15s P${i.pos15s} → 首圈末 P${i.posL1}（首圈后段 ${es>=0?`+${es}`:es}）</div>
          </div>
          <button type="button" class="ei-jump" data-jump="0">▶ 看发车</button>
        </div>`}).join(""),$=[...os.pit_cycles||[]].sort((i,I)=>I.netGain-i.netGain).slice(0,3),M=(os.incidents||[]).slice(0,3),j=[...$.map(i=>`
          <div class="ei-row">
            <div class="ei-row-main">
              <div class="ei-row-title">
                <span>🔧 ${n(i.name)} · L${i.lap} 进站</span>
                <span class="ei-badge-pos ${i.netGain>=0?"ei-badge-up":"ei-badge-dn"}">净 ${i.netGain>=0?`+${i.netGain}`:i.netGain}</span>
                ${i.underSC?`<span class="ei-badge-pos ei-badge-sc">${i.underSC} 窗口</span>`:""}
              </div>
              <div class="ei-row-sub">进站前 P${i.posPre} → 出站 P${i.posExit} → 消化后 P${i.posSettled}${i.compound?` · 换 ${i.compound} 胎`:""}</div>
            </div>
            <button type="button" class="ei-jump" data-jump="${Math.max(0,i.t-3)}">▶ ${zs(i.t)}</button>
          </div>`),...M.map(i=>`
          <div class="ei-row">
            <div class="ei-row-main">
              <div class="ei-row-title">
                <span>💥 ${n(i.aName)} × ${n(i.bName)}</span>
                ${i.forcedPit?'<span class="ei-badge-pos ei-badge-dn">疑似受损进站</span>':""}
              </div>
              <div class="ei-row-sub">L${i.lap} · 20s 内位次损失：${n(i.aName)} -${i.aDrop} / ${n(i.bName)} -${i.bDrop}</div>
            </div>
            <button type="button" class="ei-jump" data-jump="${Math.max(0,i.t-2)}">▶ ${zs(i.t)}</button>
          </div>`)].join("");nt.innerHTML=`
        <div class="ei-grid">
          <div class="card">
            <div class="card-head"><h3>⚔️ 宿敌缠斗榜（事件级往复攻防）</h3><span class="pill is-tonal">${(os.battles||[]).length} 场焦灼对决</span></div>
            <div class="ei-list">${s}</div>
          </div>
          <div class="card">
            <div class="card-head"><h3>👑 精确领跑时长与 P1 易主</h3><span class="pill">${a.length} 次领跑易主</span></div>
            ${l}
            <div class="ei-list">${r}</div>
            ${v}
          </div>
          <div class="card">
            <div class="card-head"><h3>🚀 发车 15 秒火箭榜 vs 首圈末</h3><span class="pill">熄灯 0–15s 实测</span></div>
            <div class="ei-list">${E}</div>
          </div>
          <div class="card">
            <div class="card-head"><h3>🔧 进站净得失与事故连锁</h3><span class="pill">Undercut / 碰撞波及</span></div>
            <div class="ei-list">${j||'<p class="mut" style="font-size:12.5px;">本场无显著进站或碰撞连锁波动。</p>'}</div>
          </div>
        </div>`,nt.querySelectorAll("[data-jump]").forEach(i=>{i.onclick=()=>{at&&at(Number(i.dataset.jump),!0)}})}const qt=()=>t.querySelectorAll(".g-select.is-open").forEach(s=>s.classList.remove("is-open"));document.addEventListener("click",qt);const Mt=s=>{if(s.key==="Escape"&&(t.querySelectorAll(".g-select.is-open").forEach(e=>e.classList.remove("is-open")),N&&N.classList.contains("is-fullscreen"))){N.classList.remove("is-fullscreen"),document.documentElement.classList.remove("rp-focus-open"),document.body.style.overflow="";const e=N.querySelector("#rpFocusBtn");e&&(e.textContent="⛶ 专注全屏")}};return document.addEventListener("keydown",Mt),Ie(),()=>{ie&&cancelAnimationFrame(ie),De&&window.removeEventListener("resize",De),document.documentElement.classList.remove("rp-focus-open"),document.body.style.overflow="",document.removeEventListener("click",qt),document.removeEventListener("keydown",Mt)}}return ce(X,ks)}const an={key:0,class:"wrap"},nn={class:"wrap sec-nav-wrap"},ln={class:"sec-nav","aria-label":"章节导航"},on=["href","onClick"],rn={class:"sn-fab-shell"},cn={key:0,class:"sn-fab-menu",role:"menu","aria-label":"快速跳转章节"},dn={class:"sn-fab-head"},pn={class:"sn-fab-grid"},un=["onClick"],vn=["aria-expanded"],hn={class:"sn-fab-ico","aria-hidden":"true"},mn={class:"sn-fab-lbl"},gn=ha({__name:"ProtoRaceView",props:{payload:{},leagueLabel:{},embedded:{type:Boolean}},setup(t){const X=t,ks=Me(null),_s=Me("sec-results"),as=Me(!1);let F=null;const n=[{id:"sec-results",label:"成绩积分"},{id:"sec-replay",label:"实时重放"},{id:"sec-speed",label:"极速"},{id:"sec-ers",label:"ERS"},{id:"sec-qual",label:"排位"},{id:"sec-overtakes",label:"超车缠斗"},{id:"sec-charts",label:"节奏图表"},{id:"sec-strategy",label:"策略进站"},{id:"sec-telemetry",label:"深度遥测"},{id:"sec-thesis",label:"主线时间"},{id:"sec-takeaways",label:"结论"},{id:"sec-drivers",label:"车手详评"},{id:"sec-compare",label:"对决雷达"}];function As(){var ns;return((ns=n.find(A=>A.id===_s.value))==null?void 0:ns.label)||"章节导航"}function Z(ns){var B;const A=(B=ks.value)==null?void 0:B.querySelector("#"+ns);A&&(_s.value=ns,as.value=!1,A.scrollIntoView({behavior:"smooth",block:"start"}))}function Ds(){if(!ks.value)return;const ns=window.scrollY+180;let A=n[0].id;for(const B of n){const Cs=ks.value.querySelector("#"+B.id);Cs&&Cs.getBoundingClientRect().top+window.scrollY<=ns&&(A=B.id)}_s.value=A}async function Ks(){var B,Cs,re,w;if(F==null||F(),F=null,await Va(),!ks.value||!((B=X.payload)!=null&&B.analysis))return;const ns=en((Cs=X.payload.record)==null?void 0:Cs.track_id);let A="";if(ns)try{const b=await fetch(ns);b.ok&&(A=await b.text())}catch{}try{F=tn(ks.value,X.payload,A,{leagueLabel:X.leagueLabel||((w=(re=X.payload.record)==null?void 0:re.league)==null?void 0:w.toUpperCase())||"RINACE"})}catch(b){console.error("[ProtoRaceView]",b)}}return ja(()=>X.payload,()=>{Ks()}),Ia(()=>{Ks(),window.addEventListener("scroll",Ds,{passive:!0})}),Da(()=>{F==null||F(),window.removeEventListener("scroll",Ds)}),(ns,A)=>(W(),K("div",{ref_key:"rootEl",ref:ks,class:"proto-race-root"},[t.embedded?ws("",!0):(W(),K("div",an,[...A[3]||(A[3]=[p("section",{id:"hero",class:"hero","aria-label":"赛事概览"},null,-1)])])),p("div",nn,[p("nav",ln,[(W(),K(qe,null,Ke(n,B=>p("a",{key:B.id,href:`#${B.id}`,class:Ze(["sn-pill",{"is-active":_s.value===B.id}]),onClick:Oa(Cs=>Z(B.id),["prevent"])},D(B.label),11,on)),64))])]),as.value?(W(),K("div",{key:1,class:"sn-fab-backdrop",onClick:A[0]||(A[0]=B=>as.value=!1)})):ws("",!0),p("div",rn,[as.value?(W(),K("div",cn,[p("div",dn,[A[4]||(A[4]=p("span",null,"章节导航",-1)),p("button",{type:"button",class:"sn-fab-close","aria-label":"关闭导航",onClick:A[1]||(A[1]=B=>as.value=!1)},"✕")]),p("div",pn,[(W(),K(qe,null,Ke(n,B=>p("button",{key:B.id,type:"button",class:Ze(["sn-fab-item",{"is-active":_s.value===B.id}]),onClick:Cs=>Z(B.id)},D(B.label),11,un)),64))])])):ws("",!0),p("button",{type:"button",class:"sn-fab-btn","aria-expanded":as.value?"true":"false","aria-label":"打开章节导航",onClick:A[2]||(A[2]=B=>as.value=!as.value)},[p("span",hn,D(as.value?"✕":"☰"),1),p("span",mn,D(As()),1)],8,vn)]),A[5]||(A[5]=Ga('<div class="wrap"><section id="sec-results" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Results &amp; Championship</span><h2 class="sec-title">正赛成绩与本场积分变化</h2></div><p class="sec-lead">发车位置到最终名次的完整演变、轮胎策略与本场对赛季积分榜的真实冲击，横向并排呈现。</p></div><div class="grid-results"><div class="card" id="resultsCard"></div><div class="card" id="champCard"></div></div></section><section id="sec-replay" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Event-Driven Live Replay · Lights Out to Chequered Flag</span><h2 class="sec-title">基于事件的实时名次演变动画</h2></div><p class="sec-lead">依据每一条毫秒级超车、进站、换胎、最快圈与退赛事件实时还原从熄灯发车到格子旗冲线的完整位置演变。</p></div><div class="card has-rim" id="replayCard"></div></section><section id="sec-speed" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Speed Trap · Interactive Gauge</span><h2 class="sec-title">车手极速仪表盘</h2></div><p class="sec-lead">支持点击右侧榜单或使用仪表盘左右箭头（← / →）切换车手，直观读取直道尾速与全场极速差。</p></div><div class="card has-rim cockpit" id="speedCockpit"></div></section><section id="sec-ers" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Energy Management · ERS Gauge</span><h2 class="sec-title">能量管理（ERS）仪表盘</h2></div><p class="sec-lead">在部署量相当的前提下，回收越多说明能量管理越高效；支持左右切换车手检视单圈峰值与最低余电。</p></div><div class="card cockpit" id="ersCockpit"></div></section><section id="sec-qual" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Qualifying · Sector Gauge</span><h2 class="sec-title">排位赛与分段紫标仪表</h2></div><p class="sec-lead">紫色标注全场最快排位圈与 S1 / S2 / S3 最快计时段，左右切换车手对照与杆位差距。</p></div><div class="card cockpit" id="qualCockpit"></div></section><section id="sec-overtakes" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Overtakes · Rhythm · Combat</span><h2 class="sec-title">超车战、逐圈节奏与缠斗热点</h2></div><p class="sec-lead">有效赛道超车与进站让位严格拆离，左侧仪表可切换检视每位车手的超车 / 被超 / 全场占比。</p></div><div class="card cockpit" id="overtakeCockpit"></div><div id="eventInsightsWrap" style="margin-top:18px;"></div><div class="grid-2" id="legacyCombatGrid" style="margin-top:18px;"><div class="card" id="rhythmCard"></div><div class="card" id="combatCard"></div></div></section><section id="sec-charts" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Charts · Pace · Sectors</span><h2 class="sec-title">比赛进程图表与分段时间节奏</h2></div><p class="sec-lead">位置走势与逐圈圈速共用同一组关注车手开关；下方可按 S1 / S2 / S3 / 均速 / 末段漂移切换仪表。</p></div><div class="card"><div id="chartDriverChips" class="chip-bar"></div><div class="grid-2"><div class="sub-card" id="posChartCard"></div><div class="sub-card" id="paceChartCard"></div></div></div><div class="card cockpit" style="margin-top:18px;" id="paceCockpit"></div></section><section id="sec-strategy" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Strategy · Stint Map · Pit &amp; Penalties</span><h2 class="sec-title">策略分档、轮胎时间轴与进站/车损/判罚</h2></div><p class="sec-lead">保留 png-race-report 完整两层策略口径，配逐圈胎段图与四维拆解。</p></div><div class="card" id="stintMapCard"></div><div class="card" style="margin-top:18px;" id="strategyCard"></div><div class="grid-4" style="margin-top:18px;" id="minedBento"></div></section><section id="sec-telemetry" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Deep Telemetry · Wear · Fuel · Slipstream · Assists</span><h2 class="sec-title">深度遥测：四轮胎损、燃油策略、尾流增益与辅助分布</h2></div><p class="sec-lead">直接从 PnG 逐圈遥测帧挖掘的高阶维度：跨胎段四轮胎损率、逐圈耗油余量、干净空气 vs 尾流极速与辅助配置。</p></div><div class="grid-2"><div class="card" id="tyreWearCard"></div><div class="card" id="fuelCard"></div></div><div class="grid-2" style="margin-top:18px;"><div class="card" id="slipstreamCard"></div><div class="card" id="assistsCard"></div></div></section><section id="sec-thesis" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Thesis · Weather · Race Flow</span><h2 class="sec-title">本场主线、天气约束与正赛时间线</h2></div><p class="sec-lead">三张主线判定卡 + 起步胎/配方分布与逐圈天空色带 + 关键圈里程碑。</p></div><div class="grid-2"><div class="card" id="thesisCard"></div><div class="card" id="weatherCard"></div></div><div class="card" style="margin-top:18px;" id="timelineCard"></div></section><section id="sec-takeaways" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Takeaways · Gauge Carousel</span><h2 class="sec-title">本场核心结论</h2></div><p class="sec-lead">完整保留 png-race-report 引擎输出的全部带证据结论，桌面 3 联 / 移动单卡平滑左右切换。</p></div><div id="takeawaysWrap"></div></section><section id="sec-drivers" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Driver Evaluations · 8-Dim Gauge</span><h2 class="sec-title">车手详评仪表盘（全量车手）</h2></div><p class="sec-lead">左右切换车手查看 8 维综合评分环与完整排位 / 正赛 / ERS 逐段详评，也可一键展开全览。</p></div><div class="card has-rim" id="driverCockpitWrap"></div></section><section id="sec-compare" class="sec"><div class="sec-head"><div><span class="sec-eyebrow">Head to Head · 8-Dim Radar</span><h2 class="sec-title">车手对决雷达与七项硬指标</h2></div><p class="sec-lead">任选两位车手或点选本场真实缠斗对决，八维雷达叠加与七项数据并排对比。</p></div><div class="card" id="compareCard"></div></section></div>',1))],512))}}),fn={key:0,class:"wrap"},xn={key:2,class:"wrap r-err"},yn={key:3,class:"wrap ro-shell"},bn={key:0,class:"hero ro-hero"},$n={class:"hero-left"},Sn={class:"eyebrow-row"},wn={key:0,class:"pill mono"},kn={class:"pill mono"},_n={class:"title-row"},Cn={class:"hero-en"},qn={class:"title-side"},Mn={class:"title-zh"},Fn={class:"hero-lead"},En={class:"hero-right"},Ln={class:"stat-pod"},Tn={class:"stat-orb orb-blue"},Bn={class:"stat-pod"},An={class:"stat-orb orb-purple is-wide"},Pn={class:"sec"},Rn={class:"card"},Nn={class:"tbl-wrap"},Hn={class:"rtbl"},zn={key:0},jn={key:1,class:"r"},In={class:"mono"},Dn={key:0,class:"mut"},On={key:1,class:"r mono"},Gn={class:"pill ro-st"},Vn={class:"r mono"},Wn={key:0,class:"card"},Un={class:"card-head"},Yn={class:"pill is-tonal"},Kn={key:0,class:"ro-sum"},Zn={class:"tbl-wrap"},Jn={class:"rtbl"},Qn={class:"mono"},Xn={class:"r mono"},sl={class:"r mono"},el=ha({__name:"RacePage",props:{seasonKey:{},slug:{},initialPayload:{},embedded:{type:Boolean}},setup(t){const X=t,ks=Wa(),_s=Bs(()=>ks.value.seasons.find(w=>w.key===X.seasonKey)),as=Bs(()=>ks.value.races.find(w=>w.slug===X.slug)),F=Me(null),n=Bs(()=>X.initialPayload??F.value),As=Me("");Ua(async()=>{if(!X.initialPayload){F.value=null,As.value="";try{F.value=await Ya(X.slug)}catch(w){As.value=w instanceof Error?w.message:String(w)}}});const Z=Bs(()=>{var w;return((w=n.value)==null?void 0:w.record)??null}),Ds=Bs(()=>{var w;return((w=n.value)==null?void 0:w.analysis)??null}),Ks=Bs(()=>{var w;return((w=Ds.value)==null?void 0:w.situation)??null}),ns={FINISHED:"完赛",DNF:"退赛",DSQ:"取消资格",DNS:"未发车",DNF_RETIRED:"退赛"},A=Bs(()=>{var w;return(((w=Z.value)==null?void 0:w.results)??[]).map(b=>({...b,posLabel:b.pos??"—",gridLabel:b.grid!=null?`P${b.grid}`:"—",statusLabel:ns[String(b.status??"")]??b.status??"—",ptsLabel:b.league_points??b.game_points??"—"}))}),B=Bs(()=>{var w;return(((w=Z.value)==null?void 0:w.results)??[]).some(b=>b.team)}),Cs=Bs(()=>{var w;return(((w=Z.value)==null?void 0:w.results)??[]).some(b=>b.grid!=null)}),re=Bs(()=>{var vs,Es;const w=_s.value;if(w)return[{label:w.leagueName,to:`/${w.league}/`},{label:`${w.seasonName} · ${w.divisionName||"正赛"}`,to:w.seasonPath},{label:((vs=as.value)==null?void 0:vs.track)||X.slug}];const b=ks.value.leagues.find(ce=>{var R;return ce.id===((R=as.value)==null?void 0:R.league)});return[...b?[{label:b.name,to:b.path}]:[],{label:((Es=as.value)==null?void 0:Es.track)||X.slug}]});return(w,b)=>{var Fs,vs,Es,ce,R,ls;return W(),K(qe,null,[t.embedded?ws("",!0):(W(),K("div",fn,[va(Xa,{items:re.value},null,8,["items"])])),n.value&&Ds.value&&Ks.value?(W(),Ka(gn,{key:1,payload:n.value,"league-label":_s.value?`${_s.value.leagueName} ${_s.value.seasonName}`:((vs=(Fs=Z.value)==null?void 0:Fs.league)==null?void 0:vs.toUpperCase())||"RINACE",embedded:t.embedded},null,8,["payload","league-label","embedded"])):As.value?(W(),K("p",xn,D(As.value),1)):Z.value&&!Ds.value?(W(),K("div",yn,[t.embedded?ws("",!0):(W(),K("section",bn,[p("div",$n,[p("div",Sn,[b[0]||(b[0]=p("span",{class:"pill is-tonal"},"RACE · 官方赛果版",-1)),Z.value.round!=null?(W(),K("span",wn,"ROUND "+D(Z.value.round),1)):ws("",!0),p("span",kn,D(Z.value.date),1)]),p("div",_n,[p("h1",Cn,D((Z.value.track_en||Z.value.track||"").toUpperCase()),1),p("div",qn,[p("span",Mn,D(Z.value.track),1),b[1]||(b[1]=p("span",{class:"title-sub mono"},"RESULT ONLY · NO TELEMETRY",-1))])]),p("p",Fn," 本站仅有"+D(((Es=Z.value.source)==null?void 0:Es.official)||"官方结算")+"提供的最终成绩，暂无 PnG 遥测归档，因此不展示圈速/轮胎/超车遥测图表。 ",1)]),p("div",En,[p("div",Ln,[p("span",Tn,D(A.value.length),1),b[2]||(b[2]=p("div",{class:"stat-meta"},[p("b",null,"参赛车手"),p("span",null,"官方完赛名单")],-1))]),p("div",Bn,[p("span",An,D(((ce=A.value[0])==null?void 0:ce.name)||"—"),1),b[3]||(b[3]=p("div",{class:"stat-meta"},[p("b",null,"分站冠军"),p("span",null,"P1 WINNER")],-1))])])])),p("section",Pn,[b[9]||(b[9]=p("div",{class:"sec-head"},[p("div",null,[p("span",{class:"sec-eyebrow"},"OFFICIAL RESULT"),p("h2",{class:"sec-title"},"官方正赛成绩")])],-1)),p("div",{class:Ze((R=n.value)!=null&&R.championship?"grid-results":"")},[p("div",Rn,[p("div",Nn,[p("table",Hn,[p("thead",null,[p("tr",null,[b[4]||(b[4]=p("th",null,"名次",-1)),b[5]||(b[5]=p("th",null,"车手",-1)),B.value?(W(),K("th",zn,"车队")):ws("",!0),Cs.value?(W(),K("th",jn,"发车")):ws("",!0),b[6]||(b[6]=p("th",null,"状态",-1)),b[7]||(b[7]=p("th",{class:"r"},"积分",-1))])]),p("tbody",null,[(W(!0),K(qe,null,Ke(A.value,k=>(W(),K("tr",{key:k.name},[p("td",In,[p("b",null,D(k.posLabel),1)]),p("td",null,[va(sn,{name:k.name,color:Za(Qa)(k.team)},null,8,["name","color"])]),B.value?(W(),K("td",Dn,D(k.team||"—"),1)):ws("",!0),Cs.value?(W(),K("td",On,D(k.gridLabel),1)):ws("",!0),p("td",null,[p("span",Gn,D(k.statusLabel),1)]),p("td",Vn,[p("b",null,D(k.ptsLabel),1)])]))),128))])])])]),(ls=n.value)!=null&&ls.championship?(W(),K("div",Wn,[p("div",Un,[p("h3",null,D(n.value.championship.isFinal?"赛季收官积分榜":"本场后积分榜"),1),p("span",Yn,"R"+D(n.value.championship.round),1)]),n.value.championship.summary?(W(),K("p",Kn,D(n.value.championship.summary),1)):ws("",!0),p("div",Zn,[p("table",Jn,[b[8]||(b[8]=p("thead",null,[p("tr",null,[p("th",null,"#"),p("th",null,"车手"),p("th",{class:"r"},"变化"),p("th",{class:"r"},"本场"),p("th",{class:"r"},"总分")])],-1)),p("tbody",null,[(W(!0),K(qe,null,Ke(n.value.championship.top.slice(0,12),k=>(W(),K("tr",{key:k.name},[p("td",Qn,D(k.pos),1),p("td",null,[p("b",null,D(k.name),1)]),p("td",{class:Ze(["r mono",k.delta>0?"pos-up":k.delta<0?"pos-dn":"mut"])},D(k.delta>0?`+${k.delta}`:k.delta<0?String(k.delta):"—"),3),p("td",Xn,"+"+D(k.gain),1),p("td",sl,[p("b",null,D(k.after),1)])]))),128))])])])])):ws("",!0)],2)])])):ws("",!0)],64)}}}),cl=Ja(el,[["__scopeId","data-v-39cefdb8"]]);export{cl as default};
