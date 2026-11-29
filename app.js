/* ===== 新兴产业园区情报站 · 交互逻辑 ===== */

// 产业方向配置（颜色、图标、描述）
const INDUSTRY_CONFIG = {
  "半导体": { color:"#6366f1", bg:"#eef2ff", icon:"◈", desc:"集成电路设计、制造、封测与装备材料全链条" },
  "新能源": { color:"#059669", bg:"#ecfdf5", icon:"⚡", desc:"光伏、锂电、储能、氢能、风电与新能源汽车" },
  "无人机": { color:"#0891b2", bg:"#ecfeff", icon:"✈", desc:"无人机整机、eVTOL与低空经济产业生态" },
  "机器人": { color:"#d97706", bg:"#fffbeb", icon:"⚙", desc:"工业机器人、人形机器人与核心零部件" },
  "科创":   { color:"#db2777", bg:"#fdf2f8", icon:"✦", desc:"高新区、科技园与人工智能、数字经济策源地" }
};
const INDUSTRY_ORDER = ["科创","新能源","无人机","机器人","半导体"];

// 全局状态
let currentIndustry = "";
let currentSearch = "";
let currentProvince = "";
let currentSort = "default";

// ===== 初始化（数据加载完成后渲染） =====
let parkEventsBound = false;
function renderAllParks(){
  const data = window.PARK_DATA || [];
  renderHeroStats(data);
  renderIndustryCards(data);
  renderTagFilters();
  initProvinceFilter(data);
  renderCharts(data);
  updateMeta(data);
  if(!parkEventsBound){ bindEvents(); setupScrollSpy(); parkEventsBound = true; }
  renderParks();
}
document.addEventListener("DOMContentLoaded", () => {
  initBoardData(()=>renderAllParks());
});
// 刷新数据后重新渲染
window.onBoardDataRefreshed = ()=>renderAllParks();

// 绑定事件
function bindEvents(){
  const search = document.getElementById("searchInput");
  search.addEventListener("input", (e) => {
    currentSearch = e.target.value.trim();
    document.getElementById("clearSearch").classList.toggle("show", currentSearch.length > 0);
    renderParks();
  });
  document.getElementById("clearSearch").addEventListener("click", () => {
    search.value = "";
    currentSearch = "";
    document.getElementById("clearSearch").classList.remove("show");
    renderParks();
  });
  document.getElementById("provinceFilter").addEventListener("change", (e) => {
    currentProvince = e.target.value;
    renderParks();
  });
  document.getElementById("sortSelect").addEventListener("change", (e) => {
    currentSort = e.target.value;
    renderParks();
  });
  // ESC 关闭抽屉
  document.addEventListener("keydown", (e) => { if(e.key === "Escape") closeDrawer(); });
}

// ===== Hero 统计 =====
function renderHeroStats(data){
  const provinceCount = new Set(data.map(p => p.province)).size;
  const entCount = data.reduce((s,p) => s + (p.enterprises ? p.enterprises.length : 0), 0);
  const stats = [
    { num:data.length, unit:"个", label:"代表性产业园区收录", accent:true },
    { num:5, unit:"大", label:"战略新兴产业方向" },
    { num:provinceCount, unit:"个", label:"覆盖省市自治区" },
    { num:entCount, unit:"家", label:"代表入驻企业样本" }
  ];
  document.getElementById("heroStats").innerHTML = stats.map(s => `
    <div class="stat-card ${s.accent?'accent':''}">
      <div class="stat-num">${s.num}<small>${s.unit}</small></div>
      <div class="stat-label">${s.label}</div>
    </div>`).join("");
}

// ===== 产业卡片 =====
function renderIndustryCards(data){
  const counts = {};
  data.forEach(p => counts[p.industry] = (counts[p.industry]||0)+1);
  document.getElementById("industryGrid").innerHTML = INDUSTRY_ORDER.map(ind => {
    const c = INDUSTRY_CONFIG[ind];
    return `<div class="industry-card ${currentIndustry===ind?'selected':''}" style="--ic:${c.color};--ic-bg:${c.bg}" onclick="selectIndustry('${ind}')">
      <div class="ic-icon">${c.icon}</div>
      <div class="ic-name">${ind}</div>
      <div class="ic-desc">${c.desc}</div>
      <div class="ic-count"><b>${counts[ind]||0}</b> 个园区 →</div>
    </div>`;
  }).join("");
}

function selectIndustry(ind){
  currentIndustry = (currentIndustry === ind) ? "" : ind;
  document.querySelectorAll(".industry-card").forEach((el,idx) => {
    el.classList.toggle("selected", INDUSTRY_ORDER[idx] === currentIndustry);
  });
  document.querySelectorAll(".tag-btn").forEach(el => {
    el.classList.toggle("active", el.dataset.ind === currentIndustry);
  });
  renderParks();
  document.getElementById("directory").scrollIntoView({behavior:"smooth",block:"start"});
}

// ===== 标签过滤 =====
function renderTagFilters(){
  const el = document.getElementById("tagFilters");
  el.innerHTML = ["全部", ...INDUSTRY_ORDER].map(ind => {
    const val = ind === "全部" ? "" : ind;
    return `<button class="tag-btn ${currentIndustry===val?'active':''}" data-ind="${val}" onclick="selectIndustry('${val}')">${ind}</button>`;
  }).join("");
}

// ===== 省市下拉 =====
function initProvinceFilter(data){
  const provinces = [...new Set(data.map(p => p.province))].sort((a,b)=>a.localeCompare(b,"zh"));
  const sel = document.getElementById("provinceFilter");
  sel.innerHTML = '<option value="">全部省市</option>';
  provinces.forEach(p => {
    const opt = document.createElement("option");
    opt.value = p; opt.textContent = p;
    sel.appendChild(opt);
  });
}

// ===== 园区渲染 =====
function getFilteredData(){
  let list = (window.PARK_DATA||[]).filter(p => {
    if(currentIndustry && p.industry !== currentIndustry) return false;
    if(currentProvince && p.province !== currentProvince) return false;
    if(currentSearch){
      const hay = [p.name,p.city,p.province,p.district,p.industry,p.positioning,(p.enterprises||[]).join(" ")].join(" ").toLowerCase();
      if(!hay.includes(currentSearch.toLowerCase())) return false;
    }
    return true;
  });
  if(currentSort === "industry"){
    list.sort((a,b)=> INDUSTRY_ORDER.indexOf(a.industry)-INDUSTRY_ORDER.indexOf(b.industry) || a.name.localeCompare(b.name,"zh"));
  } else if(currentSort === "province"){
    list.sort((a,b)=> a.province.localeCompare(b.province,"zh") || a.name.localeCompare(b.name,"zh"));
  } else if(currentSort === "name"){
    list.sort((a,b)=> a.name.localeCompare(b.name,"zh"));
  }
  return list;
}

function renderParks(){
  const list = getFilteredData();
  document.getElementById("resultCount").textContent = `共 ${list.length} 个园区` + (currentIndustry?` · ${currentIndustry}`:'');
  const grid = document.getElementById("parkGrid");
  const empty = document.getElementById("emptyState");
  if(list.length === 0){ grid.innerHTML=""; empty.style.display="block"; return; }
  empty.style.display="none";
  grid.innerHTML = list.map(p => {
    const c = INDUSTRY_CONFIG[p.industry] || {color:"#475569",bg:"#f1f5f9"};
    const shortScale = p.scale.length>68 ? p.scale.slice(0,66)+"…" : p.scale;
    return `<div class="park-card" onclick="openDrawer('${p.id}')">
      <div class="pc-top">
        <span class="pc-ind" style="color:${c.color};background:${c.bg}">${p.industry}</span>
        <span class="pc-id">${p.id}</span>
      </div>
      <div class="pc-name">${p.name}</div>
      <div class="pc-loc">
        <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 12-9 12S3 17 3 10a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
        ${p.province} · ${p.city} · ${p.district}
      </div>
      <div class="pc-pos">${p.positioning}</div>
      <div class="pc-tags">${(p.enterprises||[]).slice(0,3).map(e=>`<span class="pc-ent">${e}</span>`).join("")}</div>
      <div class="pc-scale"><span class="lbl">发展规模</span>${shortScale}</div>
      <div class="pc-foot"><span>${p.area.length>34?p.area.slice(0,32)+"…":p.area}</span><span class="more">查看详情 →</span></div>
    </div>`;
  }).join("");
}

function resetFilters(){
  currentIndustry=""; currentSearch=""; currentProvince=""; currentSort="default";
  document.getElementById("searchInput").value="";
  document.getElementById("clearSearch").classList.remove("show");
  document.getElementById("provinceFilter").value="";
  document.getElementById("sortSelect").value="default";
  document.querySelectorAll(".industry-card").forEach(el=>el.classList.remove("selected"));
  document.querySelectorAll(".tag-btn").forEach(el=>el.classList.toggle("active",el.dataset.ind===""));
  renderParks();
}

// ===== 详情抽屉 =====
function openDrawer(id){
  const p = (window.PARK_DATA||[]).find(x=>x.id===id);
  if(!p) return;
  const c = INDUSTRY_CONFIG[p.industry] || {color:"#475569",bg:"#f1f5f9"};
  document.getElementById("drawerIndustry").textContent = p.industry;
  document.getElementById("drawerIndustry").style.color = c.color;
  document.getElementById("drawerName").textContent = p.name;
  document.getElementById("drawerLocation").innerHTML = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" style="margin-top:3px;flex-shrink:0"><path d="M21 10c0 7-9 12-9 12S3 17 3 10a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg><span>${p.province} · ${p.city} · ${p.district}</span>`;

  const block = (title,val) => `<div class="detail-block"><h4>${title}</h4><div class="val">${val}</div></div>`;
  let html = "";
  html += block("园区编号", `<span style="font-family:ui-monospace,monospace;color:var(--ink-3)">${p.id}</span>`);
  html += block("具体区位", p.location);
  html += block("产业定位", p.positioning);
  html += block("承载空间 / 规划面积", p.area);
  html += `<div class="detail-block"><h4>代表入驻企业</h4><div class="ent-list">${(p.enterprises||[]).map(e=>`<span class="ent-chip">${e}</span>`).join("")}</div></div>`;
  html += block("政策亮点 / 扶持措施", p.policy);
  html += block("发展规模 / 产值", p.scale);
  html += block("联系方式 / 官网", p.contact);
  html += `<div class="detail-block"><h4>信息来源</h4><ul class="src-list">${(p.sources||[]).map(s=>`<li><a href="${s.u}" target="_blank" rel="noopener">${s.t}</a></li>`).join("")}</ul></div>`;
  html += `<div class="detail-note">说明：以上信息来自公开资料整理，产值数据请注意统计口径与年份差异；标注“待补充”的字段建议通过园区官方渠道进一步核实。</div>`;
  document.getElementById("drawerBody").innerHTML = html;

  document.getElementById("drawerOverlay").classList.add("show");
  document.getElementById("detailDrawer").classList.add("open");
  document.body.style.overflow="hidden";
}
function closeDrawer(){
  document.getElementById("drawerOverlay").classList.remove("show");
  document.getElementById("detailDrawer").classList.remove("open");
  document.body.style.overflow="";
}

// ===== 图表 =====
function renderCharts(data){
  // 产业分布
  const indCount = INDUSTRY_ORDER.map(ind=>({label:ind,val:data.filter(p=>p.industry===ind).length}));
  const indMax = Math.max(...indCount.map(x=>x.val));
  document.getElementById("industryChart").innerHTML = indCount.map(x=>{
    const c = INDUSTRY_CONFIG[x.label];
    return `<div class="bar-row"><span class="bar-label">${x.label}</span><div class="bar-track"><div class="bar-fill" style="width:${x.val/indMax*100}%;background:${c.color}"></div></div><span class="bar-val">${x.val}</span></div>`;
  }).join("");

  // 省市 TOP10
  const provMap = {};
  data.forEach(p=>provMap[p.province]=(provMap[p.province]||0)+1);
  const provArr = Object.entries(provMap).sort((a,b)=>b[1]-a[1]).slice(0,10);
  const provMax = provArr[0]?provArr[0][1]:1;
  document.getElementById("regionChart").innerHTML = provArr.map(([prov,val])=>
    `<div class="bar-row"><span class="bar-label" title="${prov}">${prov}</span><div class="bar-track"><div class="bar-fill" style="width:${val/provMax*100}%"></div></div><span class="bar-val">${val}</span></div>`
  ).join("");
}

function updateMeta(data){
  document.getElementById("metaParks").textContent = data.length;
  document.getElementById("metaProvinces").textContent = new Set(data.map(p=>p.province)).size;
}

// ===== 导出 CSV =====
function exportCSV(){
  const data = window.PARK_DATA||[];
  const headers = ["园区编号","产业方向","园区名称","省份","城市","区县","具体区位","产业定位","规划面积","代表企业","政策亮点","联系方式","发展规模","信息来源"];
  const esc = (v)=> `"${String(v==null?"":v).replace(/"/g,'""')}"`;
  const rows = data.map(p=>[
    p.id,p.industry,p.name,p.province,p.city,p.district,p.location,p.positioning,p.area,
    (p.enterprises||[]).join("、"),p.policy,p.contact,p.scale,
    (p.sources||[]).map(s=>s.t).join("；")
  ].map(esc).join(","));
  const csv = "\uFEFF"+headers.map(esc).join(",")+"\n"+rows.join("\n");
  const blob = new Blob([csv],{type:"text/csv;charset=utf-8;"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href=url; a.download="全国新兴产业园区情报库.csv"; document.body.appendChild(a); a.click();
  document.body.removeChild(a); URL.revokeObjectURL(url);
}

// ===== 滚动高亮导航 =====
function setupScrollSpy(){
  const links = document.querySelectorAll(".topnav a");
  const sections = ["overview","directory","analytics","about"];
  window.addEventListener("scroll",()=>{
    let cur = sections[0];
    sections.forEach(id=>{
      const el = document.getElementById(id);
      if(el && el.getBoundingClientRect().top <= 120) cur = id;
    });
    links.forEach(a=>a.classList.toggle("active", a.getAttribute("href")==="#"+cur));
  },{passive:true});
}
