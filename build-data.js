/**
 * 数据构建脚本：把分散的 JS 数据文件合并为统一 data/board.json
 * 运行：node build-data.js
 * 产出：data/board.json（前端 fetch 的唯一数据源，带更新时间戳）
 */
const fs = require("fs");
const path = require("path");
const dir = __dirname;

global.window = {};
// 园区数据
["semiconductor","newenergy","drone","robot","innovation"].forEach(n=>require(path.join(dir,`data-${n}.js`)));
// 项目数据
["semiconductor","newenergy","drone","robot","innovation","landmark","hq"].forEach(n=>require(path.join(dir,`projects-data-${n}.js`)));
// 对接渠道
require(path.join(dir,"contacts-data.js"));

const parks = global.window.PARK_DATA || [];
const projects = global.window.PROJECT_DATA || [];
const contacts = global.window.CONTACT_DATA || {};

// 生成带时区的更新时间戳（ISO 格式，前端本地化显示）
const now = new Date();
const pad = n=>String(n).padStart(2,"0");
const updatedAt = `${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;

// 每日复查摘要（由自动同步任务写入 data/sync-log.json，可选）
let syncLog = {};
try{
  const p = path.join(dir,"data","sync-log.json");
  if(fs.existsSync(p)) syncLog = JSON.parse(fs.readFileSync(p,"utf8")) || {};
}catch(e){ console.warn("读取 sync-log.json 失败，忽略：",e.message); }

const board = {
  meta: {
    updatedAt,
    lastCheckedAt: syncLog.lastCheckedAt || updatedAt,
    checkSummary: syncLog.summary || "",
    changes: syncLog.changes || [],
    version: "1.0",
    description: "全国新兴产业园区信息情报站 · 园区/项目/对接渠道统一数据源",
    counts: {
      parks: parks.length,
      projects: projects.length,
      contacts: Object.keys(contacts).length
    }
  },
  parks,
  projects,
  contacts
};

const out = path.join(dir,"data","board.json");
fs.writeFileSync(out, JSON.stringify(board), "utf8");
console.log("已生成:", out);
console.log("更新时间:", updatedAt);
console.log("园区:", parks.length, "| 项目:", projects.length, "| 对接渠道:", Object.keys(contacts).length);
console.log("文件大小:", (fs.statSync(out).size/1024).toFixed(1)+" KB");
