// 重点项目出资方穿透数据（联网核实，2026-11-30）
// 字段说明：只记录公开工商登记与上市公告可查证的法人股权关系，不记录自然人籍贯/地域出身
window.OWNERSHIP_DATA = [
  {
    id: "PJ-SC03",
    project: "晶合集成四期 12 英寸晶圆代工产线",
    investment: 355,
    industry: "半导体",
    city: "安徽合肥",
    entity: "合肥晶奕集成电路有限公司",
    nature: "国资主导+上市产业资本",
    natureType: "state",
    chain: "合肥市国资委 → 合肥建投 / 晶合集成（A+H 上市） → 晶奕集成（项目公司）",
    shareholders: [
      { name: "晶合集成（688249.SH / 港股）", pct: "63.96%", bg: "A+H 上市，合肥国资为第一大股东（20.96%）" },
      { name: "合肥市建设投资控股集团", pct: "27.03%", bg: "合肥市国资委全资，纯国资" },
      { name: "合肥勤合电子科技", pct: "9.01%", bg: "华勤技术（603296.SH）控股，实控人邱文生" }
    ],
    control: "无单一自然人实控；合肥市国资委通过合肥建投+晶合集成第一大股东身份主导。2026-11 增资 91 亿（晶合 51 亿+合肥建投 30 亿+华勤 10 亿），注册资本增至 111 亿。",
    decision: "项目公司董事会；晶合集成董事会（含华勤、合肥建投席位）；大额投资需股东会审议",
    source: [
      { t: "晶合集成·与关联人共同投资公告（2026-11-05）", u: "https://www.cnfin.com/announ/detail/index.html?dannoun=stibdetail&id=847249968590" },
      { t: "科创板日报·四期增资91亿（腾讯新闻 2026-11-05）", u: "https://news.qq.com/rain/a/20261105A0EM9U00" },
      { t: "企查查股权关系·合肥晶奕集成电路有限公司", u: "https://www.qibook.com/company-wiki-s/hefeijingyijichengdianluyouxiangongsi-5a4e69db.html" }
    ],
    verified: "2026-11-30"
  },
  {
    id: "PJ-SC04",
    project: "长鑫存储后道测试基地二期及技术研发",
    investment: 349,
    industry: "半导体",
    city: "安徽合肥",
    entity: "长鑫科技集团股份有限公司（688825.SH）/ 长鑫存储产品（合肥）",
    nature: "国资主导，无实际控制人",
    natureType: "state",
    chain: "合肥市国资委 / 安徽省国资委 / 国家大基金二期 → 长鑫科技（科创板上市） → 项目公司",
    shareholders: [
      { name: "合肥清辉集电（合伙）", pct: "19.21%", bg: "合肥经开区国资 51.09% + 合肥产投 48.90%" },
      { name: "合肥长鑫集成电路", pct: "10.38%", bg: "合肥产投 100% 持股，实控人合肥市国资委" },
      { name: "国家集成电路产业投资基金二期", pct: "7.74%", bg: "国家级产业资本" },
      { name: "安徽省投资集团控股", pct: "7.01%", bg: "安徽省国资委全资" },
      { name: "浙江阿里巴巴云计算", pct: "3.42%", bg: "产业资本" }
    ],
    control: "公司无控股股东、无实际控制人。合肥国资相关主体合计持股超 35%，为实际主导力量。董事长朱一明（兼兆易创新董事长）间接持股约 2.65%。",
    decision: "股权分散，需关注前五大股东一致行动；上市后重大投资经董事会+股东会",
    source: [
      { t: "中国证券报·长鑫科技 IPO 股东阵容（2026-07）", u: "https://jnz.cs.com.cn/app/html/jnz/715df1a600980044740a973076c50f93.html" },
      { t: "金融时报·A股最大IPO过会（2026-05-28）", u: "https://www.financialnews.com.cn/2026-05/28/content_450000.html" },
      { t: "企查查股权关系·长鑫科技集团", u: "https://www.qibook.com/company-wiki-s/zhangxinkejijituangufenyouxiangongsi-1e811fd4.html" }
    ],
    verified: "2026-11-30"
  },
  {
    id: "PJ-SC02",
    project: "长江存储三期 12 英寸晶圆厂",
    investment: 207.2,
    industry: "半导体",
    city: "湖北武汉",
    entity: "长存三期（武汉）集成电路有限责任公司",
    nature: "湖北国资主导",
    natureType: "state",
    chain: "东湖高新区管委会 / 武汉市国资委 / 湖北省国资委 + 国家大基金 → 长存控股 → 长江存储 → 长存三期",
    shareholders: [
      { name: "长江存储科技有限责任公司", pct: "50.19%", bg: "国有控股，运营主体，出资 104 亿" },
      { name: "湖北长晟三期投资发展", pct: "49.81%", bg: "纯国资：光谷金控 40% + 江城基金 40% + 长江产投 20%，出资 103.2 亿" }
    ],
    control: "母公司长存控股无控股股东：湖北长晟 26.54%（区市省三级国资）、武汉芯飞 25.35%、大基金一二期约 23%。东湖高新区管委会、大基金、武汉市国资委三方均有较大影响力。",
    decision: "长江存储董事会；省市区分层国资协同；重大事项需多方协调",
    source: [
      { t: "科创板日报·千亿方阵崛起（腾讯新闻 2026-05-24）", u: "https://news.qq.com/rain/a/20260524A04MH800" },
      { t: "中国证监会·长存控股 IPO 辅导备案解读（2026-05-19）", u: "https://new.qq.com/rain/a/20260519A08PJ300" },
      { t: "企查查股权关系·长存三期（武汉）", u: "https://www.qibook.com/company-wiki-s/changcunsanqiwuhanjichengdianluyouxianzerengongsi-2781d315.html" }
    ],
    verified: "2026-11-30"
  },
  {
    id: "PJ-SC01",
    project: "华虹 FAB9B 12 英寸特色工艺产线",
    investment: 143,
    industry: "半导体",
    city: "江苏无锡",
    entity: "无锡华虹宏力三期半导体有限公司",
    nature: "上市公司主导+国资+政策性资金",
    natureType: "state",
    chain: "华虹集团（上海国资） → 华虹宏力（688347.SH） → 无锡华虹宏力三期；无锡锡虹国芯（无锡国资）+ 华芯鼎新（大基金系）+ 国开行资金参股",
    shareholders: [
      { name: "上海华虹宏力半导体制造", pct: "26%", bg: "华虹宏力全资子公司，外商独资企业" },
      { name: "华虹宏力半导体有限公司", pct: "25%", bg: "科创板上市 688347，上海国资背景" },
      { name: "无锡锡虹国芯二期投资", pct: "20%", bg: "国有控股，无锡地方国资" },
      { name: "华芯鼎新（北京）股权投资基金", pct: "15%", bg: "国有控股，国家大基金系" },
      { name: "国开新型政策性金融工具", pct: "14%", bg: "国家开发银行全资，纯国资" }
    ],
    control: "华虹宏力及上海华虹宏力合计持股 51% 控股；国资方合计 49%。注册资本 41.7 亿美元，各增资方以 1 美元/注册资本平价增资。",
    decision: "华虹宏力董事会+股东大会（已审议通过）；五方股东协议，出资分两期（2026-10 前 80%，2027-03 前 20%）",
    source: [
      { t: "华虹宏力·对外投资公告（中国证券报 2026-09-02）", u: "https://epaper.cs.com.cn/zgzqb/html/2026-09/02/nw.D110000zgzqb_20260902_3-A07.htm" },
      { t: "上海证券报·大手笔增资华虹宏力加码12英寸", u: "https://www.cnstock.com/commonDetail/784322" },
      { t: "企查查股权关系·无锡华虹宏力三期", u: "https://www.qibook.com/company-wiki-s/wuxihuahonghonglisanqibandaotiyouxiangongsi-a2d08783.html" }
    ],
    verified: "2026-11-30"
  },
  {
    id: "PJ-NE02",
    project: "先进光储产业基地（30GWh）",
    investment: 100,
    industry: "新能源",
    city: "安徽合肥",
    entity: "合肥宏储能芯科技有限公司",
    nature: "合肥国资绝对控股",
    natureType: "state",
    chain: "合肥高新区国资 → 合肥宏储科技（51%）/ 合肥高新创投（29%） → 宏储能芯；欣旺达动力仅持股 20% 负责技术运营",
    shareholders: [
      { name: "合肥宏储科技有限公司", pct: "51%", bg: "合肥国资合计持股超 54%，欣旺达动力 27.27%；背后有阳光电源董事长曹仁贤" },
      { name: "合肥高新创业投资有限公司", pct: "29%", bg: "国有独资，合肥高新区国资" },
      { name: "欣旺达动力科技股份有限公司", pct: "20%", bg: "欣旺达（300207.SZ）子公司，负责技术与运营" }
    ],
    control: "合肥国资通过宏储科技+高新创投合计控制 80%；欣旺达动力仅 20% 直接股权，扮演技术输出与运营角色。厂房及配套由合肥高新城发集团代建，已组建 18 亿元银团。",
    decision: "合肥国资主导投资决策；注意：欣旺达港股 IPO 于 2026-10 终止，订单落地为该基地主要风险点",
    source: [
      { t: "合肥高新区官网·先进光储产业基地正式开工", u: "https://mp.weixin.qq.com/s?__biz=MzkwOTY0MTU5OQ==&mid=2247487188&idx=1" },
      { t: "新浪财经·欣旺达携手国资加码合肥储能（2026-06-13）", u: "https://finance.sina.cn/2026-06-13/detail-inicfrex1689476.d.html" },
      { t: "今日头条·阳光电源6.5亿注资欣旺达动力", u: "https://m.toutiao.com/article/7667128499786531354" }
    ],
    verified: "2026-11-30"
  },
  {
    id: "PJ-IN02",
    project: "紧凑型聚变能实验装置 BEST",
    investment: 145.01,
    industry: "科创",
    city: "安徽合肥",
    entity: "聚变新能（安徽）有限公司",
    nature: "纯国资主导",
    natureType: "state",
    chain: "安徽省国资委牵头 → 皖能集团 + 合肥产投（各 20.5%）+ 中石油昆仑资本（20%）+ 合肥科学岛控股（20%）+ 安徽省科创（14%）+ 蔚聚科技（5%）",
    shareholders: [
      { name: "合肥产投新能科技合伙企业", pct: "20.5%", bg: "合肥产投，纯国资" },
      { name: "安徽皖能丰禾聚变科技合伙企业", pct: "20.5%", bg: "皖能集团牵头，含 4 只省级母基金 + 7 家省属企业" },
      { name: "中国石油集团昆仑资本", pct: "20%", bg: "央企中石油旗下" },
      { name: "合肥科学岛控股", pct: "20%", bg: "纯国资，以知识产权作价出资；中科院合肥物质院成果转化平台" },
      { name: "安徽省科创投资", pct: "14%", bg: "纯国资" },
      { name: "蔚聚科技（安徽）", pct: "5%", bg: "蔚来相关主体，已从重组前 30% 降至 5%" }
    ],
    control: "国有资本绝对主导（合计 95%）。2024 年安徽省国资委牵头股权重组，央企+地方国资+科研院所联合体。董事长严建文（合锻智能董事长）。",
    decision: "安徽省国资委统筹；科研院所+商业公司双轨；BEST 总装由聚变新能主导，核心部件已 100% 国产化交付",
    source: [
      { t: "安徽新闻网·安徽投资聚变能始末（2026-05-25）", u: "https://www.ahnews.com.cn/yxw/202605/t20260525_295511.shtml" },
      { t: "上海证券报·聚变能源转化的探路者", u: "https://www.cnstock.com/topicDetail/598133" },
      { t: "企查查股权关系·聚变新能（安徽）", u: "https://www.qibook.com/company-wiki-s/jubianxinnenganhuiyouxiangongsi-a6b6e482.html" }
    ],
    verified: "2026-11-30"
  },
  {
    id: "PJ-UA04",
    project: "沃飞长空全球总部及生产制造基地",
    investment: 30,
    industry: "无人机",
    city: "四川成都",
    entity: "四川沃飞长空科技股份有限公司",
    nature: "民营（吉利系）",
    natureType: "private",
    chain: "李书福 → 吉利科技集团 → 湖北吉利太力飞车（40.02%） → 沃飞长空；市场化 VC 跟投",
    shareholders: [
      { name: "湖北吉利太力飞车有限公司", pct: "40.02%", bg: "吉利科技集团全资子公司，实控人李书福" },
      { name: "中信建投（领投）等机构", pct: "D轮近10亿", bg: "联新资本、祥峰投资、光合创投、国策投资、中科创星、松禾资本等" }
    ],
    control: "实际控制人李书福（通过吉利科技集团→湖北吉利太力飞车控股 40.02%）。2026-03 完成股改，注册资本增至 3.6 亿，徐志豪（吉利科技 CEO）任董事长，创始人郭亮任董事。",
    decision: "吉利体系决策，董事长徐志豪；已启动科创板 IPO 辅导，冲刺 A 股 eVTOL 第一股",
    source: [
      { t: "21经济网·沃飞长空冲刺A股低空经济第一股（2026-04-14）", u: "https://www.21jingji.com/article/20260414/herald/43173e2ff9e4ef43833455e7258df2e9.html" },
      { t: "中国经营报·吉利系低空棋局加速落子（2026-05-09）", u: "https://news.qq.com/rain/a/20260509A00ZP800" },
      { t: "企查查股权关系·四川沃飞长空科技", u: "https://www.qibook.com/company-wiki-s/sichuanwofeichangkongkejigufenyouxiangongsi-9a258dd1.html" }
    ],
    verified: "2026-11-30"
  },
  {
    id: "PJ-NE15",
    project: "长三角汽车科创基地",
    investment: 53.3,
    industry: "新能源",
    city: "浙江宁波",
    entity: "宁波海创汽车科技有限公司",
    nature: "纯地方国资",
    natureType: "state",
    chain: "宁波前湾新区管委会 → 宁波杭州湾新区开发建设有限公司（100%） → 宁波海创汽车科技（项目公司）",
    shareholders: [
      { name: "宁波杭州湾新区开发建设有限公司", pct: "100%", bg: "国有控股，疑似实控人宁波前湾新区管理委员会" }
    ],
    control: "纯地方国资平台全资持有。注册资本 1500 万元，法定代表人叶亮。项目业主为地方国企平台，非市场化产业资本。",
    decision: "前湾新区管委会体系；一标段已签约施工，二标段进入招标——招标信息是切入点",
    source: [
      { t: "爱企查·宁波海创汽车科技有限公司", u: "https://aiqicha.baidu.com/company_detail_54279521203215" },
      { t: "水滴信用·股东信息（宁波杭州湾新区开发建设100%）", u: "https://m.shuidi.cn/company-ad7cdcaf45b93f9d2f5e67b3eefc2d63.html" },
      { t: "宁波市人民政府·11个重大项目破土动工（2025-02-09）", u: "https://www.ningbo.gov.cn/" }
    ],
    verified: "2026-11-30"
  }
];
