/* ===== 项目机会看板 · 交互逻辑 ===== */

const INDUSTRY_CONFIG_P = {
  "半导体": { color:"#6366f1", bg:"#eef2ff", icon:"◈" },
  "新能源": { color:"#059669", bg:"#ecfdf5", icon:"⚡" },
  "无人机": { color:"#0891b2", bg:"#ecfeff", icon:"✈" },
  "机器人": { color:"#d97706", bg:"#fffbeb", icon:"⚙" },
  "科创":   { color:"#db2777", bg:"#fdf2f8", icon:"✦" },
  "城市地标": { color:"#7c3aed", bg:"#f5f3ff", icon:"▣" },
  "总部大楼": { color:"#0d9488", bg:"#f0fdfa", icon:"◧" }
};
const IND_ORDER_P = ["科创","新能源","无人机","机器人","半导体","城市地标","总部大楼"];
// 三列看板分组
const COLUMN_GROUPS = [
  { key:"early",   title:"前期策划", statuses:["拟建","签约","规划"], dot:"#3b82f6" },
  { key:"building",title:"在建项目", statuses:["在建"], dot:"#f97316" },
  { key:"ramping", title:"投产爬坡", statuses:["投产爬坡"], dot:"#14b8a6" }
];

let pIndustry="", pSearch="", pProvince="", pAmount="", pView="board", pSort="default", pStar="";

/* ===== 优先级星标系统 ===== */
const STAR_KEY="pj-star-v1";
let manualStars=(()=>{try{return JSON.parse(localStorage.getItem(STAR_KEY)||"{}")}catch(e){return {}}})();
function saveStars(){try{localStorage.setItem(STAR_KEY,JSON.stringify(manualStars))}catch(e){}}

// 自动评分：投资额(0-3) + 机会匹配度(0-3) + 阶段可参与性(0-1) → 1~5星
function autoScore(p){
  let amt=0;
  if(p.invNum!==null){
    if(p.invNum>=100) amt=3;
    else if(p.invNum>=50) amt=2;
    else if(p.invNum>=10) amt=1.5;
    else amt=0.5;
  }
  const oppKeys=["总包","EPC","设备","洁净","机电","采购","供应链","分包","实验室","厂务","招标","配套","产线","系统"];
  const hit=oppKeys.filter(k=>(p.opportunity||"").includes(k)).length;
  const match=Math.min(3,hit*0.6);
  const phase=(p.status==="在建"||p.status==="投产爬坡")?1:0.5;
  const total=amt+match+phase;
  if(total>=6.0)return 5;
  if(total>=5.0)return 4;
  if(total>=3.8)return 3;
  if(total>=2.2)return 2;
  return 1;
}
function getStar(p){
  if(manualStars[p.id]!==undefined) return manualStars[p.id];
  return autoScore(p);
}
function isManual(p){return manualStars[p.id]!==undefined}
function starHTML(p,interactive){
  const n=getStar(p);
  const cls=isManual(p)?" star-manual":"";
  if(!interactive) return `<span class="stars${cls}" title="${isManual(p)?'手动标注':'自动评分'} ${n}星">${"★".repeat(n)}${"☆".repeat(5-n)}</span>`;
  return `<span class="stars interactive${cls}" title="点击标注优先级（当前 ${n} 星${isManual(p)?"，手动":"，自动"}）">${[1,2,3,4,5].map(i=>`<b class="star-i ${i<=n?"on":""}" onclick="event.stopPropagation();setStar('${p.id}',${i})">${i<=n?"★":"☆"}</b>`).join("")}</span>`;
}
function setStar(id,n){
  if(manualStars[id]===n) delete manualStars[id];
  else manualStars[id]=n;
  saveStars();
  renderCurrentView();
}

let projectEventsBound = false;
function renderAllProjects(){
  const data = window.PROJECT_DATA||[];
  renderProjectHeroStats(data);
  renderProjectTags();
  initProjectProvinces(data);
  renderKanban();
  renderInvestCharts(data);
  updateProjectMeta(data);
  if(!projectEventsBound){ bindProjectEvents(); projectEventsBound = true; }
}
document.addEventListener("DOMContentLoaded",()=>{
  initBoardData(()=>renderAllProjects());
});
// 刷新数据后重新渲染
window.onBoardDataRefreshed = ()=>renderAllProjects();

function bindProjectEvents(){
  const s = document.getElementById("projectSearch");
  s.addEventListener("input",e=>{
    pSearch=e.target.value.trim();
    document.getElementById("clearProjectSearch").classList.toggle("show",pSearch.length>0);
    renderCurrentView();
  });
  document.getElementById("clearProjectSearch").addEventListener("click",()=>{
    s.value="";pSearch="";document.getElementById("clearProjectSearch").classList.remove("show");renderCurrentView();
  });
  document.getElementById("provinceFilterP").addEventListener("change",e=>{pProvince=e.target.value;renderCurrentView()});
  document.getElementById("amountFilter").addEventListener("change",e=>{pAmount=e.target.value;renderCurrentView()});
  document.getElementById("listSort").addEventListener("change",e=>{pSort=e.target.value;renderListView()});
  document.getElementById("starFilter").addEventListener("change",e=>{pStar=e.target.value;renderCurrentView()});
  document.addEventListener("keydown",e=>{if(e.key==="Escape")closeProjectDrawer()});
}

// Hero 统计
function renderProjectHeroStats(data){
  const building=data.filter(p=>p.status==="在建").length;
  const early=data.filter(p=>["拟建","签约","规划"].includes(p.status)).length;
  const totalInv=data.filter(p=>p.invNum!==null).reduce((s,p)=>s+p.invNum,0);
  const prov=new Set(data.map(p=>p.province)).size;
  const stats=[
    {num:data.length,unit:"个",label:"重点跟踪项目",accent:true},
    {num:building,unit:"个",label:"在建项目"},
    {num:early,unit:"个",label:"前期策划项目"},
    {num:Math.round(totalInv),unit:"亿",label:"披露投资总规模"}
  ];
  document.getElementById("projectHeroStats").innerHTML=stats.map(x=>`
    <div class="stat-card ${x.accent?'accent':''}">
      <div class="stat-num">${x.num}<small>${x.unit}</small></div>
      <div class="stat-label">${x.label}</div>
    </div>`).join("");
}

// 产业标签
function renderProjectTags(){
  const el=document.getElementById("projectTagFilters");
  el.innerHTML=["全部",...IND_ORDER_P].map(ind=>{
    const val=ind==="全部"?"":ind;
    return `<button class="tag-btn ${pIndustry===val?'active':''}" data-ind="${val}" onclick="selectIndustryP('${val}')">${ind}</button>`;
  }).join("");
}
function selectIndustryP(ind){
  pIndustry=ind;
  document.querySelectorAll("#projectTagFilters .tag-btn").forEach(el=>el.classList.toggle("active",el.dataset.ind===ind));
  renderCurrentView();
}

// 省市下拉
function initProjectProvinces(data){
  const provs=[...new Set(data.map(p=>p.province))].sort((a,b)=>a.localeCompare(b,"zh"));
  const sel=document.getElementById("provinceFilterP");
  sel.innerHTML='<option value="">全部省市</option>';
  provs.forEach(p=>{const o=document.createElement("option");o.value=p;o.textContent=p;sel.appendChild(o)});
}

// 筛选核心
function getFilteredProjects(){
  let list=(window.PROJECT_DATA||[]).filter(p=>{
    if(pIndustry && p.industry!==pIndustry) return false;
    if(pProvince && p.province!==pProvince) return false;
    if(pAmount && p.invNum!==null){
      const v=p.invNum;
      if(pAmount==="0-10" && v>=10) return false;
      if(pAmount==="10-50" && !(v>=10&&v<50)) return false;
      if(pAmount==="50-100" && !(v>=50&&v<100)) return false;
      if(pAmount==="100+" && v<100) return false;
    } else if(pAmount && p.invNum===null) return false;
    if(pStar){
      const star=getStar(p);
      if(pStar==="1"){ if(!isManual(p)||star===0) return false; }
      else if(pStar==="5"){ if(star<5) return false; }
      else if(pStar==="4"){ if(star<4) return false; }
      else if(pStar==="3"){ if(star<3) return false; }
    }
    if(pSearch){
      const c=window.CONTACT_DATA&&window.CONTACT_DATA[p.id];
      const hay=[p.name,p.park,p.province,p.city,p.industry,p.sector,p.owner,p.opportunity,p.content,c?c.agency:"",c?c.phone:"",c?c.tender:""].join(" ").toLowerCase();
      if(!hay.includes(pSearch.toLowerCase())) return false;
    }
    return true;
  });
  return list;
}

function renderCurrentView(){
  const list=getFilteredProjects();
  const empty=document.getElementById("projectEmpty");
  const kanban=document.getElementById("kanbanView");
  const listView=document.getElementById("listView");
  if(list.length===0){
    kanban.style.display="none";listView.style.display="none";empty.style.display="block";return;
  }
  empty.style.display="none";
  if(pView==="board"){kanban.style.display="grid";listView.style.display="none";renderKanban(list)}
  else {kanban.style.display="none";listView.style.display="block";renderListView(list)}
}

function setView(view){
  pView=view;
  document.querySelectorAll(".view-btn").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
  renderCurrentView();
}

// 格式化投资额
function fmtAmount(p){
  if(p.invNum===null) return {num:"待补充",unit:""};
  if(p.invNum>=1) return {num:p.invNum.toLocaleString("zh-CN",{maximumFractionDigits:2}),unit:"亿元"};
  return {num:(p.invNum*10000).toFixed(0),unit:"万元"};
}

// 看板渲染
function renderKanban(data){
  const list=data||getFilteredProjects();
  const html=COLUMN_GROUPS.map(g=>{
    const items=list.filter(p=>g.statuses.includes(p.status));
    const cards=items.map(p=>{
      const c=INDUSTRY_CONFIG_P[p.industry]||{color:"#475569",bg:"#f1f5f9"};
      const amt=fmtAmount(p);
      return `<div class="proj-card" style="--pc:${c.color}" onclick="openProjectDrawer('${p.id}')">
        <div class="pc-head">
          <span class="pc-ind" style="color:${c.color};background:${c.bg}">${p.industry}</span>
          <span class="pc-status st-${p.status}">${p.status}</span>
          ${starHTML(p,true)}
        </div>
        <div class="pc-title">${p.name}</div>
        <div class="pc-meta">◉ ${p.province}·${p.city} ｜ ${p.park}</div>
        <div class="pc-amt">${amt.num}<small>${amt.unit}</small></div>
        <div class="pc-meta" style="margin-bottom:0">⏱ ${p.timeline.split("；")[0]}</div>
        <div class="pc-opp"><b>机会点：</b>${p.opportunity}</div>
      </div>`;
    }).join("");
    return `<div class="kanban-col">
      <div class="col-head"><span class="col-dot" style="background:${g.dot}"></span><span class="col-title">${g.title}</span><span class="col-count">${items.length}</span></div>
      <div class="col-body">${cards||'<div style="padding:24px;text-align:center;color:var(--ink-3);font-size:12px">暂无项目</div>'}</div>
    </div>`;
  }).join("");
  document.getElementById("kanbanView").innerHTML=html;
}

// 列表渲染
function renderListView(data){
  let list=(data||getFilteredProjects()).slice();
  if(pSort==="invest-desc") list.sort((a,b)=>(b.invNum||-1)-(a.invNum||-1));
  else if(pSort==="invest-asc") list.sort((a,b)=>(a.invNum===null?Infinity:a.invNum)-(b.invNum===null?Infinity:b.invNum));
  else if(pSort==="industry") list.sort((a,b)=>IND_ORDER_P.indexOf(a.industry)-IND_ORDER_P.indexOf(b.industry));
  else if(pSort==="province") list.sort((a,b)=>a.province.localeCompare(b.province,"zh"));
  else if(pSort==="star-desc") list.sort((a,b)=>getStar(b)-getStar(a)||(b.invNum||-1)-(a.invNum||-1));
  document.getElementById("listCount").textContent=`共 ${list.length} 个项目`;
  const html=list.map(p=>{
    const c=INDUSTRY_CONFIG_P[p.industry]||{color:"#475569",bg:"#f1f5f9"};
    const amt=fmtAmount(p);
    return `<tr onclick="openProjectDrawer('${p.id}')">
      <td class="pt-name">${p.name}</td>
      <td><span class="pc-ind" style="color:${c.color};background:${c.bg}">${p.industry}</span></td>
      <td class="pt-park">${p.park}</td>
      <td><span class="pc-status st-${p.status}">${p.status}</span></td>
      <td class="pt-amt">${amt.num}${amt.unit}</td>
      <td>${starHTML(p,true)}</td>
      <td>${p.timeline.split("；")[0]}</td>
      <td><span class="pt-link">详情 →</span></td>
    </tr>`;
  }).join("");
  document.getElementById("projectTableBody").innerHTML=html;
}

function resetProjectFilters(){
  pIndustry="";pSearch="";pProvince="";pAmount="";pSort="default";pStar="";
  document.getElementById("projectSearch").value="";
  document.getElementById("clearProjectSearch").classList.remove("show");
  document.getElementById("provinceFilterP").value="";
  document.getElementById("amountFilter").value="";
  document.getElementById("starFilter").value="";
  document.getElementById("listSort").value="default";
  document.querySelectorAll("#projectTagFilters .tag-btn").forEach(el=>el.classList.toggle("active",el.dataset.ind===""));
  renderCurrentView();
}

// 项目详情抽屉
function openProjectDrawer(id){
  const p=(window.PROJECT_DATA||[]).find(x=>x.id===id);
  if(!p)return;
  const c=INDUSTRY_CONFIG_P[p.industry]||{color:"#475569",bg:"#f1f5f9"};
  document.getElementById("pDrawerIndustry").textContent=p.industry;
  document.getElementById("pDrawerIndustry").style.color=c.color;
  document.getElementById("pDrawerName").textContent=p.name;
  document.getElementById("pDrawerLocation").innerHTML=`<span class="status-badge-lg st-${p.status}">${p.status}</span> <span style="margin-left:6px">${p.province} · ${p.city} · ${p.park}</span> <span style="margin-left:8px">${starHTML(p,true)}</span>`;

  const block=(title,val,cls="")=>`<div class="detail-block ${cls}"><h4>${title}</h4><div class="val">${val}</div></div>`;
  const amt=fmtAmount(p);
  let html="";
  html+=`<div class="detail-block priority-block"><h4>项目优先级</h4><div class="val">${starHTML(p,true)} <span class="score-note">${isManual(p)?"已手动标注":"自动评分：投资额 "+fmtAmount(p).num+amt.unit+" + 机会匹配度"}（点击星星可调整）</span></div></div>`;
  html+=block("投资规模",`<strong style="color:var(--brand);font-size:17px">${amt.num}${amt.unit}</strong> <span style="color:var(--ink-3);font-size:12px">（${p.investment}）</span>`);
  html+=block("产业细分",p.sector);
  html+=block("建设内容与规模",p.content);
  html+=block("关键时间节点",p.timeline);
  html+=block("项目主体",p.owner);
  html+=`<div class="detail-block"><h4>可参与机会点</h4><div class="opp-highlight"><div class="val">${p.opportunity}</div></div></div>`;
  html+=block("最新进展",p.progress);
  const ct=window.CONTACT_DATA&&window.CONTACT_DATA[p.id];
  if(ct){
    const link=(txt,url)=>url&&url.startsWith("http")?`<a href="${url}" target="_blank" rel="noopener">${txt}</a>`:txt;
    const multi=(s,split)=>String(s||"").split(split).map(x=>x.trim()).filter(Boolean);
    const phones=multi(ct.phone,"；").map(x=>{
      const num=x.match(/[\d\-]{7,}/);
      return num?`<a href="tel:${num[0].replace(/-/g,"")}" class="contact-link">${x}</a>`:x;
    }).join("<br>");
    const emails=multi(ct.email,"；").map(x=>x.includes("@")&&!x.includes("待补充")?`<a href="mailto:${x}" class="contact-link">${x}</a>`:x).join("；");
    const sites=multi(ct.website,"；").map((x,i)=>/^https?:\/\//.test(x)?link("官网/招商页 "+(i+1)+" ↗",x):x).join("　");
    html+=`<div class="detail-block contact-block"><h4>招商/招标对接渠道</h4>
      <div class="contact-row"><span class="contact-k">对接机构</span><span class="contact-v">${ct.agency}</span></div>
      <div class="contact-row"><span class="contact-k">公开电话</span><span class="contact-v">${phones}</span></div>
      <div class="contact-row"><span class="contact-k">公开邮箱</span><span class="contact-v">${emails}</span></div>
      <div class="contact-row"><span class="contact-k">官网/招商页</span><span class="contact-v">${sites}</span></div>
      <div class="contact-row"><span class="contact-k">招标渠道</span><span class="contact-v">${ct.tender}</span></div>
      <div class="contact-tip"><b>对接建议：</b>${ct.note}</div>
      <div class="contact-src">渠道来源：${ct.source}</div>
    </div>`;
  }
  html+=`<div class="detail-block"><h4>信息来源</h4><ul class="src-list">${(p.sources||[]).map(s=>`<li><a href="${s.u}" target="_blank" rel="noopener">${s.t}</a></li>`).join("")}</ul></div>`;
  html+=`<div class="detail-note">说明：投资额与节点信息来自公开资料，部分项目存在多口径或标注"待补充"。对接渠道均来自政府/园区官网、招标公告、环评公示等公开来源，正式对接前请二次核实有效性。</div>`;
  document.getElementById("pDrawerBody").innerHTML=html;
  document.getElementById("projectDrawerOverlay").classList.add("show");
  document.getElementById("projectDetailDrawer").classList.add("open");
  document.body.style.overflow="hidden";
}
function closeProjectDrawer(){
  document.getElementById("projectDrawerOverlay").classList.remove("show");
  document.getElementById("projectDetailDrawer").classList.remove("open");
  document.body.style.overflow="";
}

// 投资图表
function renderInvestCharts(data){
  const invData=IND_ORDER_P.map(ind=>({
    label:ind,
    val:data.filter(p=>p.industry===ind&&p.invNum!==null).reduce((s,p)=>s+p.invNum,0)
  }));
  const max=Math.max(...invData.map(x=>x.val),1);
  document.getElementById("investByIndustry").innerHTML=invData.map(x=>{
    const c=INDUSTRY_CONFIG_P[x.label];
    return `<div class="bar-row"><span class="bar-label">${x.label}</span><div class="bar-track"><div class="bar-fill" style="width:${x.val/max*100}%;background:${c.color}"></div></div><span class="bar-val">${Math.round(x.val)}</span></div>`;
  }).join("");

  const top=data.filter(p=>p.invNum!==null).sort((a,b)=>b.invNum-a.invNum).slice(0,8);
  const tMax=top[0]?top[0].invNum:1;
  document.getElementById("topProjects").innerHTML=top.map(p=>{
    const short=p.name.length>14?p.name.slice(0,13)+"…":p.name;
    return `<div class="bar-row" style="grid-template-columns:130px 1fr 46px"><span class="bar-label" title="${p.name}">${short}</span><div class="bar-track"><div class="bar-fill" style="width:${p.invNum/tMax*100}%"></div></div><span class="bar-val">${Math.round(p.invNum)}</span></div>`;
  }).join("");
}

function updateProjectMeta(data){
  document.getElementById("metaProjects").textContent=data.length;
  document.getElementById("metaBuilding").textContent=data.filter(p=>p.status==="在建").length;
  document.getElementById("metaEarly").textContent=data.filter(p=>["拟建","签约","规划"].includes(p.status)).length;
  const t=data.filter(p=>p.invNum!==null).reduce((s,p)=>s+p.invNum,0);
  document.getElementById("metaInvest").innerHTML=Math.round(t)+'<small style="font-size:13px">亿</small>';
}

// 导出 CSV
function exportProjectsCSV(){
  const data=window.PROJECT_DATA||[];
  const headers=["项目编号","产业方向","项目名称","所属园区","省份","城市","产业细分","状态","投资规模","建设内容","时间节点","项目主体","可参与机会点","最新进展","优先级","对接机构","公开电话","公开邮箱","招标渠道","对接建议","信息来源"];
  const esc=v=>`"${String(v==null?"":v).replace(/"/g,'""')}"`;
  const rows=data.map(p=>{
    const c=window.CONTACT_DATA&&window.CONTACT_DATA[p.id];
    return [p.id,p.industry,p.name,p.park,p.province,p.city,p.sector,p.status,p.investment,p.content,p.timeline,p.owner,p.opportunity,p.progress,
      getStar(p)+"星"+(isManual(p)?"(手动)":"(自动)"),
      c?c.agency:"",c?c.phone:"",c?c.email:"",c?c.tender:"",c?c.note:"",
      (p.sources||[]).map(s=>s.t).join("；")
    ].map(esc).join(",");
  });
  const csv="\uFEFF"+headers.map(esc).join(",")+"\n"+rows.join("\n");
  const blob=new Blob([csv],{type:"text/csv;charset=utf-8;"});
  const url=URL.createObjectURL(blob);
  const a=document.createElement("a");a.href=url;a.download="全国新兴产业在建拟建项目看板.csv";
  document.body.appendChild(a);a.click();document.body.removeChild(a);URL.revokeObjectURL(url);
}
