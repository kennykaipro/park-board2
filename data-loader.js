/* ===== 统一数据加载器 · 仿 hotel-board 模式 =====
 * 从 data/board.json 拉取数据（带时间戳防缓存），失败时回退到页面内嵌的 JS 数据。
 * 提供数据状态栏渲染、手动刷新、定时检查更新。
 */

const DATA_URL = "data/board.json";
let BOARD_META = null;
let lastUpdatedAt = "";
let checkTimer = null;

// 拉取 JSON（no-store 防缓存）
async function fetchBoard(){
  const res = await fetch(DATA_URL+"?t="+Date.now(),{cache:"no-store"});
  if(!res.ok) throw new Error("HTTP "+res.status);
  return await res.json();
}

// 应用数据到全局（兼容现有 app.js / projects.js 的全局变量）
function applyBoard(board){
  BOARD_META = board.meta;
  window.PARK_DATA = board.parks || [];
  window.PROJECT_DATA = board.projects || [];
  window.CONTACT_DATA = board.contacts || {};
  lastUpdatedAt = board.meta && board.meta.updatedAt || "";
}

// 初始化：优先 JSON，失败回退本地内嵌数据
async function initBoardData(onReady){
  try{
    const board = await fetchBoard();
    applyBoard(board);
    renderDataStatus(true);
    if(onReady) onReady(board);
  }catch(e){
    console.warn("JSON 加载失败，使用内嵌数据：",e.message);
    // 内嵌脚本已填充 window.PARK_DATA / PROJECT_DATA / CONTACT_DATA
    BOARD_META = null;
    renderDataStatus(false);
    if(onReady) onReady(null);
  }
  startAutoCheck();
}

// 手动刷新数据（按钮触发）
async function refreshData(){
  const btn = document.getElementById("dsRefreshBtn");
  if(btn){btn.classList.add("spin");btn.disabled=true;}
  try{
    const board = await fetchBoard();
    const changed = board.meta && board.meta.updatedAt !== lastUpdatedAt;
    applyBoard(board);
    renderDataStatus(true, changed?"已更新到最新数据":"数据已是最新");
    if(window.onBoardDataRefreshed) window.onBoardDataRefreshed(board);
  }catch(e){
    renderDataStatus(false,"刷新失败，请稍后重试");
  }finally{
    if(btn){btn.classList.remove("spin");btn.disabled=false;}
  }
}

// 定时检查（每 60 秒），若发现服务端时间戳变化则提示
function startAutoCheck(){
  if(checkTimer) clearInterval(checkTimer);
  checkTimer = setInterval(async()=>{
    try{
      const res = await fetch(DATA_URL+"?t="+Date.now(),{cache:"no-store"});
      if(!res.ok) return;
      const head = await res.json();
      const t = head.meta && head.meta.updatedAt;
      if(t && t !== lastUpdatedAt){
        const bar = document.getElementById("dataStatusBar");
        if(bar){bar.classList.add("has-new");bar.querySelector(".ds-note").innerHTML='<span class="ds-new-dot"></span>发现新数据，点击刷新';}
      }
    }catch(e){/* 静默 */}
  },60000);
}

// 渲染数据状态栏
function renderDataStatus(fromJSON,msg){
  const bar = document.getElementById("dataStatusBar");
  if(!bar) return;
  bar.classList.remove("has-new");
  const dot = bar.querySelector(".ds-dot");
  const textEl = bar.querySelector(".ds-time-text");
  const note = bar.querySelector(".ds-note");
  if(fromJSON){
    dot.className = "ds-dot ok";
    textEl.textContent = BOARD_META.updatedAt ? ("数据更新 " + BOARD_META.updatedAt) : "数据已加载";
    // 统计条数
    const c = BOARD_META.counts || {};
    const countsEl = bar.querySelector(".ds-counts");
    if(countsEl){
      const parts=[];
      if(c.parks) parts.push(c.parks+" 个园区");
      if(c.projects) parts.push(c.projects+" 个项目");
      if(c.contacts) parts.push(c.contacts+" 条对接渠道");
      countsEl.textContent = parts.join(" · ");
    }
  }else{
    dot.className = "ds-dot warn";
    textEl.textContent = "本地数据（未连接在线数据源）";
  }
  if(note){
    if(msg) note.textContent = msg;
    else if(BOARD_META && BOARD_META.checkSummary) note.textContent = BOARD_META.checkSummary;
    else note.textContent = "公开信息源 · 请以官方公告为准";
  }
}
