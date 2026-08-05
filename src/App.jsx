import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  CheckCircle,
  Clock,
  Community,
  Download,
  FilterList,
  GraphUp,
  Heart,
  InfoCircle,
  NavArrowDown,
  PageEdit,
  ShieldCheck,
  ShareAndroid,
  WarningTriangle,
} from "iconoir-react";
import {
  Area,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Line,
  Pie,
  PieChart,
  ReferenceArea,
  ReferenceLine,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const baseWorks = [
  { id: 1, title: "😂捂嘴｜听潮阁二创", date: "08.01", direction: "严格负面", likes: 279, comments: 23, favorites: 11, shares: 126, risk: "高敏", url: "https://www.douyin.com/video/7668727749171949561" },
  { id: 2, title: "我会把后缀下掉｜反黑", date: "08.02", direction: "保护性", likes: 1635, comments: 179, favorites: 47, shares: 127, risk: "低", url: "https://www.douyin.com/note/7669427302300829155" },
  { id: 3, title: "神仙歌曲｜听潮阁", date: "07.31", direction: "正向", likes: 23000, comments: 2102, favorites: 622, shares: 24000, risk: "低", url: "https://www.douyin.com/note/7668713564697765105" },
  { id: 4, title: "打到我的车有福了", date: "08.01", direction: "讽刺传播", likes: 218000, comments: 8738, favorites: 5435, shares: 202000, risk: "中高", url: "https://www.douyin.com/video/7669092439327985600" },
  { id: 5, title: "好听｜惊现嘉豪", date: "08.02", direction: "正向", likes: 36000, comments: 2172, favorites: 1492, shares: 119000, risk: "低", url: "https://www.douyin.com/note/7669270827137723621" },
  { id: 6, title: "仅男厅｜声音欣赏", date: "08.01", direction: "正向", likes: 48000, comments: 780, favorites: 923, shares: 22000, risk: "低", url: "https://www.douyin.com/note/7668959584278991281" },
  { id: 7, title: "王炸你懂吗", date: "07.31", direction: "正向", likes: 59000, comments: 3601, favorites: 2148, shares: 97000, risk: "低", url: "https://www.douyin.com/note/7668551463711300534" },
  { id: 8, title: "这个听潮阁到底是什么鬼", date: "07.27", direction: "严格负面", likes: 1837, comments: 414, favorites: 44, shares: 355, risk: "中", url: "https://www.douyin.com/note/7667146053083297137" },
  { id: 9, title: "听潮阁就是声音难听", date: "06.14", direction: "严格负面", likes: 1252, comments: 873, favorites: 47, shares: 573, risk: "中", url: "https://www.douyin.com/note/7651169461454563557" },
  { id: 10, title: "到底在追什么", date: "07.30", direction: "严格负面", likes: 1226, comments: 292, favorites: 28, shares: 248, risk: "中", url: "https://www.douyin.com/video/7668333853047655339" },
  { id: 11, title: "口罩与舞台质疑", date: "06.11", direction: "严格负面", likes: 14000, comments: 3179, favorites: 380, shares: 2651, risk: "中高", url: "https://www.douyin.com/note/7650148038192001600" },
  { id: 12, title: "审美积累中", date: "07.27", direction: "严格负面", likes: 64000, comments: 8658, favorites: 3456, shares: 196000, risk: "高", url: "https://www.douyin.com/video/7667167234439153137" },
  { id: 13, title: "王炸音乐知道吗", date: "07.30", direction: "正向", likes: 274000, comments: 18954, favorites: 11000, shares: 422000, risk: "低", url: "https://www.douyin.com/note/7668224412303332537" },
  { id: 14, title: "阿姨有力气｜外围音乐", date: "07.29", direction: "外围", likes: 171000, comments: 8824, favorites: 5199, shares: 237000, risk: "低", url: "https://www.douyin.com/note/7667866990081872305" },
  { id: 15, title: "微微～不拉｜二创", date: "08.01", direction: "正向", likes: 25000, comments: 1321, favorites: 723, shares: 53000, risk: "低", url: "https://www.douyin.com/note/7669085395011783153" },
  { id: 16, title: "臭程程 20260730", date: "07.30", direction: "混合", likes: 8964, comments: 800, favorites: 159, shares: 5698, risk: "中", url: "https://www.douyin.com/video/7668055319787914873" },
];

const workGuidance = {
  1: {
    heat: 42,
    stage: "起量初期",
    priority: "事实风险最高",
    actionTone: "critical",
    primaryAction: "专项核验",
    actionTags: ["重点处置", "选择性举报"],
    issue: "姜添相关高敏说法与粉群、素材权利、唱功被捆绑，量级不高但最可能上升为机构治理质疑。",
    commentSamples: ["“可惜不是男的”｜跨议题劫持", "“终于找到同道中人”｜负面身份结盟"],
    steps: ["保存视频、热评、作者回复及转载许可快照", "将“睡粉/粉群/素材”拆项交业务与法务核验", "仅对隐私、人身攻击或可证明不实的部分定点举报"],
    boundary: "事实未闭环前不公开复述细节，不组织粉丝围攻。",
    reportRule: "整帖不宜一键举报；仅举报明确侵权、隐私泄露或能够举证的不实表述。",
  },
  2: {
    heat: 24,
    stage: "平稳期",
    priority: "保护性内容",
    actionTone: "maintain",
    primaryAction: "评论维护",
    actionTags: ["评论维护", "正向放大"],
    issue: "作品主张抵制对老师、家属及未成年人的网暴，不属于黑帖。",
    commentSamples: ["“不是不爱了，是不希望家属继续被牵连”｜作品核心主张"],
    steps: ["保留内容，不纳入举报清单", "轻量点赞理性评论", "提醒支持者不要挂人、攻击或集中刷评"],
    boundary: "不把保护性表达包装成饭圈对立。",
    reportRule: "不举报作品；仅处理评论区新增的人肉、家属攻击和隐私内容。",
  },
  3: {
    heat: 55,
    stage: "高位平台",
    priority: "正向资产",
    actionTone: "amplify",
    primaryAction: "正向放大",
    actionTags: ["正向放大"],
    issue: "高分享音乐二创，可承接搜索流量并稀释“整体难听”的单一叙事。",
    commentSamples: ["“神仙歌曲”｜正向音乐评价", "“这首真的好听”｜内容质量承接"],
    steps: ["官号或主播自然互动", "补充同类高质量现场切片", "引导讨论歌曲与演唱，不带黑帖关键词"],
    boundary: "不在标题复述侮辱词进行反击。",
    reportRule: "无需举报；维护明显引战、人身攻击评论即可。",
  },
  4: {
    heat: 92,
    stage: "高位扩散",
    priority: "传播风险最高",
    actionTone: "watch",
    primaryAction: "重点监测",
    actionTags: ["重点处置", "观察", "选择性举报"],
    issue: "网约车场景把声音质疑变成可复刻娱乐模板，点赞与分享双高，是当前主要扩散节点。",
    commentSamples: ["“好想当网约车司机放给乘客听”｜场景化嘲讽", "“打到这辆车有福了”｜梗化复述"],
    steps: ["每2小时记录点赞/评论/分享增量", "监测同款音频和网约车场景复刻", "用优质演唱内容承接，不由官方下场争辩"],
    boundary: "不号召粉丝集中评论，避免把普通玩梗升级为对立事件。",
    reportRule: "作品本身以戏仿为主，不建议整帖举报；定点举报评论区人身攻击、威胁或隐私内容。",
  },
  5: {
    heat: 65,
    stage: "加速期",
    priority: "正向资产",
    actionTone: "amplify",
    primaryAction: "正向放大",
    actionTags: ["正向放大"],
    issue: "正向翻唱分享量高，能证明外部受众并非整体排斥听潮阁内容。",
    commentSamples: ["“好听”｜正向评价", "“惊现嘉豪”｜人物识别"],
    steps: ["继续发布同场景清唱/翻唱", "在评论区补充作品信息", "避免与黑帖直接互链"],
    boundary: "不购买式刷评，不强行引导站队。",
    reportRule: "无需举报；按常规社区规范维护。",
  },
  6: {
    heat: 52,
    stage: "高位平台",
    priority: "正向资产",
    actionTone: "amplify",
    primaryAction: "正向放大",
    actionTags: ["正向放大"],
    issue: "声音欣赏内容冲突低，适合作为品牌内容质量的稳定样本。",
    commentSamples: ["“声音太棒了”｜声音认可", "“仅男厅”｜内容定位讨论"],
    steps: ["保持自然更新频率", "置顶理性作品评价", "沉淀可复用的演唱片段"],
    boundary: "不把性别比较引入评论区。",
    reportRule: "无需举报；只处理明显网暴或隐私攻击。",
  },
  7: {
    heat: 72,
    stage: "高位平台",
    priority: "正向资产",
    actionTone: "amplify",
    primaryAction: "正向放大",
    actionTags: ["正向放大"],
    issue: "音乐二创传播量高，可作为负面搜索结果之外的替代内容。",
    commentSamples: ["“王炸你懂吗”｜正向情绪", "“这版可以循环”｜内容复听"],
    steps: ["跨账号自然分发同类优质素材", "建立歌曲专题合集", "评论区优先回应作品问题"],
    boundary: "不在正向内容下点名黑帖作者。",
    reportRule: "无需举报；常规维护即可。",
  },
  8: {
    heat: 31,
    stage: "回落期",
    priority: "低量负面",
    actionTone: "observe",
    primaryAction: "普通观察",
    actionTags: ["观察"],
    issue: "以“难听、丑、口罩怪”等标签进行审美攻击，传播有限但可被新活动重新引用。",
    commentSamples: ["“这个听潮阁到底是什么鬼”｜泛化质疑", "“口罩怪”｜外貌标签"],
    steps: ["保留截图并日更互动量", "不做官方回应", "新增长停滞后转入长尾监测"],
    boundary: "审美批评与违法侵权分开，不因“不好听”本身举报。",
    reportRule: "仅举报明确外貌羞辱、人身攻击、隐私或威胁评论。",
  },
  9: {
    heat: 38,
    stage: "长尾复燃",
    priority: "群体污名",
    actionTone: "report",
    primaryAction: "选择性举报",
    actionTags: ["观察", "选择性举报"],
    issue: "6月旧帖含对主播、粉丝体型与外貌的群体羞辱，具备被新露脸内容重新带起的可能。",
    commentSamples: ["“听潮阁前身是不是养猪场”｜群体身材羞辱", "“声音难听”｜内容质疑"],
    steps: ["保存具体侮辱评论与点赞量", "按人身攻击/网络暴力逐条举报", "监测旧帖是否被新帖评论区引用"],
    boundary: "不要把体型写成主播自身整改问题。",
    reportRule: "可举报群体外貌羞辱；一般声音评价、审美批评不举报。",
  },
  10: {
    heat: 30,
    stage: "回落期",
    priority: "权益保护",
    actionTone: "maintain",
    primaryAction: "评论维护",
    actionTags: ["评论维护", "选择性举报"],
    issue: "负面身材评价与粉丝反讽对冲并存，继续争辩可能延长评论深度。",
    commentSamples: ["“到底在追什么”｜泛化否定", "“感谢老师宣传”｜粉丝反讽对冲"],
    steps: ["只保留1—2条克制边界说明", "劝阻粉丝集中回复", "对明确身材羞辱逐条取证举报"],
    boundary: "不使用“感谢流量”批量刷屏。",
    reportRule: "可举报明确身材羞辱；作品观点和一般批评不建议举报。",
  },
  11: {
    heat: 62,
    stage: "长尾复燃",
    priority: "旧帖风险节点",
    actionTone: "watch",
    primaryAction: "重点监测",
    actionTags: ["观察", "选择性举报"],
    issue: "旧帖评论量高，群体污名标签完整，容易成为后续争议的“历史证据包”。",
    commentSamples: ["“这听潮阁是锁妖塔吧”｜群体污名", "“梦女前身是德云女孩”｜圈层类比"],
    steps: ["存档高赞热评与回复链", "对群体侮辱逐条举报", "新活动前后监测评论增速和搜索联想"],
    boundary: "不翻旧账式公开对线，避免主动唤醒沉寂流量。",
    reportRule: "可举报群体侮辱、威胁、隐私；不建议举报圈层类比和一般讽刺。",
  },
  12: {
    heat: 100,
    stage: "高位回落",
    priority: "负面主节点",
    actionTone: "critical",
    primaryAction: "重点监测",
    actionTags: ["重点处置", "选择性举报"],
    issue: "分享量19.6万、热评最高约3.3万赞，已将审美质疑固化为高复用梗，是负面传播主节点。",
    commentSamples: ["“好想当网约车司机放给乘客听”｜约3.3万赞", "“不知道在燃什么”｜低门槛否定"],
    steps: ["每小时记录分享和热评增量", "检索同音频、同文案复刻", "用2—3条高质量现场内容替代回应"],
    boundary: "不由官号与热评争辩，不组织集体举报。",
    reportRule: "整帖以表达/戏仿为主，举报成功率有限；仅对人身攻击、隐私、威胁定点举报。",
  },
  13: {
    heat: 88,
    stage: "高位扩散",
    priority: "最大正向节点",
    actionTone: "amplify",
    primaryAction: "正向放大",
    actionTags: ["正向放大"],
    issue: "全样本最大正向传播节点，互动与分享均显著，可直接承接品牌修复。",
    commentSamples: ["“王炸音乐知道吗”｜强正向情绪", "“这首真的王炸”｜内容认可"],
    steps: ["置入品牌内容合集首位", "制作同歌不同场景版本", "自然回应高赞作品评价"],
    boundary: "不将正向节点改造成反黑战场。",
    reportRule: "无需举报；清理明显引战和人身攻击即可。",
  },
  14: {
    heat: 78,
    stage: "高位平台",
    priority: "外围流量",
    actionTone: "observe",
    primaryAction: "普通观察",
    actionTags: ["观察"],
    issue: "标题未直接出现听潮阁，属于外围音乐流量；误判为黑帖会高估负面规模。",
    commentSamples: ["“阿姨有力气”｜外围音乐梗", "未发现稳定指向听潮阁的高赞攻击样本"],
    steps: ["单列外围，不纳入负面处置", "监测评论区是否新增听潮阁关联", "仅在出现明显劫持后升级"],
    boundary: "不主动在评论区建立听潮阁关联。",
    reportRule: "不举报作品；仅按常规社区规则处理新增攻击。",
  },
  15: {
    heat: 60,
    stage: "加速期",
    priority: "正向二创",
    actionTone: "amplify",
    primaryAction: "正向放大",
    actionTags: ["正向放大"],
    issue: "正向/戏仿二创分享量较高，可扩大内容层面的正向讨论。",
    commentSamples: ["“微微～不拉”｜二创记忆点", "“致歉”｜圈层标签语境"],
    steps: ["自然转评，不套用负面关键词", "补充原曲与演唱信息", "观察是否被改造成讽刺模板"],
    boundary: "不把圈层玩梗强行解释成攻击。",
    reportRule: "无需举报；出现明确侵权或人身攻击再定点处理。",
  },
  16: {
    heat: 45,
    stage: "回落初期",
    priority: "方向混合",
    actionTone: "maintain",
    primaryAction: "评论维护",
    actionTags: ["评论维护", "观察"],
    issue: "颜值/模型夸赞与旺仔小乔性别梗并存，既能正向承接，也可能被跨议题劫持。",
    commentSamples: ["“这个建模进听潮阁属于炸鱼了”｜4,943赞", "“可惜不是男的”｜3,594赞"],
    steps: ["置顶或点赞作品向正向评价", "不回应性别梗", "监测跨议题回复是否继续增长"],
    boundary: "不参与性别对立，不将夸赞包装成踩一捧一。",
    reportRule: "不举报一般玩梗；仅处理性别侮辱、隐私或持续骚扰。",
  },
};

const works = baseWorks.map((work) => ({
  ...work,
  ...workGuidance[work.id],
  interactions: work.likes + work.comments + work.favorites + work.shares,
}));

const heatLifecycle = [
  { label: "06.11", actual: 14 },
  { label: "06.14", actual: 18 },
  { label: "07.27", actual: 46 },
  { label: "07.29", actual: 64 },
  { label: "07.30", actual: 83 },
  { label: "07.31", actual: 94 },
  { label: "08.01", actual: 100 },
  { label: "08.02", actual: 91 },
  { label: "08.03", actual: 76 },
  { label: "08.04", actual: 79 },
  { label: "08.05", actual: 77, forecast: 77 },
  { label: "08.06", forecast: 63 },
  { label: "08.10", forecast: 36 },
];

const argumentTrend = [
  { date: "07.30", voice: 68, body: 18, avatar: 44, rights: 10, valorant: 12, governance: 8, safeguarding: 0 },
  { date: "07.31", voice: 74, body: 24, avatar: 55, rights: 18, valorant: 25, governance: 12, safeguarding: 0 },
  { date: "08.01", voice: 81, body: 42, avatar: 60, rights: 22, valorant: 38, governance: 17, safeguarding: 12 },
  { date: "08.02", voice: 78, body: 58, avatar: 57, rights: 46, valorant: 55, governance: 28, safeguarding: 30 },
  { date: "08.03", voice: 72, body: 76, avatar: 63, rights: 65, valorant: 68, governance: 58, safeguarding: 78 },
  { date: "08.04", voice: 64, body: 82, avatar: 70, rights: 72, valorant: 74, governance: 76, safeguarding: 88 },
  { date: "08.05", voice: 62, body: 80, avatar: 68, rights: 74, valorant: 71, governance: 82, safeguarding: 92 },
];

const trendSeries = [
  { key: "voice", label: "唱功 / 审美", color: "#8eb8ff" },
  { key: "body", label: "外貌 / 体型", color: "#ff735b" },
  { key: "avatar", label: "皮套 / 真人", color: "#b38cff" },
  { key: "rights", label: "原创 / 权利质疑", color: "#f5a744" },
  { key: "valorant", label: "无畏契约 / 蹭流质疑", color: "#58c7b5" },
  { key: "governance", label: "厅别 / 组织治理", color: "#d2d8e0" },
  { key: "safeguarding", label: "家属 / 未成年人保护", color: "#ff5ea8" },
];

const argumentStages = [
  {
    date: "07.30",
    stage: "审美否定起量",
    lead: "“难听、到底在追什么”仍是主轴，开始出现“尊重原创”的权利话术。",
    shift: "议题主要针对作品质量，尚未稳定落到具体厅别。",
  },
  {
    date: "07.31",
    stage: "皮套与真人并轨",
    lead: "“虚拟皮套、口罩、真人舞台”被用于证明品牌形象与现实观感存在落差。",
    shift: "从歌曲评价转为对人设与展示方式的质疑。",
  },
  {
    date: "08.01",
    stage: "外貌标签化",
    lead: "“胖、丑、猪”等侮辱性标签快速增多，并与“唱得难听”捆绑。",
    shift: "风险从审美争论升级为对主播群体的人格与身体羞辱。",
  },
  {
    date: "08.02",
    stage: "热梗二创扩散",
    lead: "无畏契约手势舞、迷核等外部热梗成为低门槛复刻模板，厅别内容被重新剪辑。",
    shift: "受众不必理解语音厅背景即可参与，扩散半径扩大。",
  },
  {
    date: "08.03",
    stage: "权利质疑 + 伤害越界",
    lead: "“调色盘/尊重原创”抬头，同时反网暴内容开始集中披露主播家人及小十八被攻击。",
    shift: "争议同时进入职业伦理与未成年人保护框架，事实和伦理风险同步提高。",
  },
  {
    date: "08.04",
    stage: "公司责任归因",
    lead: "群星之约的原创争议与礼厅未成年人网暴并行，出现“贵公司效率低”“策划在干什么”等责任质疑。",
    shift: "当前处于首峰后弱反弹、但危害等级上升的二阶扩散期。",
  },
  {
    date: "08.05",
    stage: "总量微退，高敏议题换挡",
    lead: "补盲未发现08.05当日新增且互动超过既有头部的严格负面原帖，但AI猪头模因、原创调色盘与未成年人保护旧节点仍在累积互动。",
    shift: "总热度较08.04微降，组织治理与未成年人保护代理权重继续上升；指数为午间公开样本代理值。",
  },
];

const recentLedger = [
  {
    id: "R01",
    date: "08.01",
    platform: "抖音",
    author: "@qazwsx",
    metric: "赞162 / 评35 / 藏3 / 转24",
    topic: "唱功 + 外貌体型 + 皮套",
    excerpt: "“唱歌难听……戴个口罩……又胖又锉”",
    evidence: "原帖可复核",
    status: "重点处置",
    link: "https://www.douyin.com/search/%E5%90%AC%E6%BD%AE%E9%98%81?modal_id=7668591739200599142&type=general",
  },
  {
    id: "R02",
    date: "07.30",
    platform: "抖音",
    author: "@Morilik",
    metric: "赞212 / 评84 / 藏17 / 转223",
    topic: "原创质疑 + 唱功",
    excerpt: "“能不能尊重原创，你们唱的真的很难听”",
    evidence: "原帖可复核；指控待核",
    status: "专项核验",
    link: "https://www.douyin.com/search/%E5%90%AC%E6%BD%AE%E9%98%81?modal_id=7667835855151901766&type=general",
  },
  {
    id: "R03",
    date: "07.28",
    platform: "抖音",
    author: "@若以幸福为结局",
    metric: "赞150 / 评63 / 藏6 / 转17",
    topic: "皮套 + 真人露脸",
    excerpt: "“都有虚拟皮套了……还在这里露啥真人”",
    evidence: "搜索页复核",
    status: "观察",
    link: "https://www.douyin.com/search/%E5%90%AC%E6%BD%AE%E9%98%81?type=general",
  },
  {
    id: "R04",
    date: "08.01",
    platform: "抖音",
    author: "@小瑞",
    metric: "页面展示126",
    topic: "体型羞辱",
    excerpt: "“觉得那些胖子可爱的……被下蛊了吧”",
    evidence: "搜索页复核",
    status: "定点举报",
    link: "https://www.douyin.com/search/%E5%90%AC%E6%BD%AE%E9%98%81%E8%83%96%E5%AD%90?type=general",
  },
  {
    id: "R05",
    date: "08.04",
    platform: "抖音",
    author: "@哦（接代打版）",
    metric: "页面展示260",
    topic: "AI皮套 + 线下外貌 + 性别梗",
    excerpt: "“AI生成的皮套……线下我更不行了”",
    evidence: "搜索页复核",
    status: "评论维护",
    link: "https://www.douyin.com/search/%E5%90%AC%E6%BD%AE%E9%98%81?type=general",
  },
  {
    id: "R06",
    date: "07.30",
    platform: "抖音",
    author: "@小优（回归）",
    metric: "页面展示574",
    topic: "体型黑称",
    excerpt: "“持续的哄抬猪价”",
    evidence: "搜索页复核",
    status: "定点举报",
    link: "https://www.douyin.com/search/%E5%90%AC%E6%BD%AE%E7%8C%AA%E7%94%B7?type=general",
  },
  {
    id: "R07",
    date: "08.02",
    platform: "抖音",
    author: "@略 略 略",
    metric: "页面展示264",
    topic: "无畏契约二创 / 语义待核",
    excerpt: "“什么番，燃爆了”",
    evidence: "搜索页复核；讽刺语义待核",
    status: "观察",
    link: "https://www.douyin.com/search/%E5%90%AC%E6%BD%AE%E9%98%81%20%E6%97%A0%E7%95%8F%E5%A5%91%E7%BA%A6?type=general",
  },
  {
    id: "R08",
    date: "07.29",
    platform: "抖音",
    author: "@兔子～",
    metric: "页面展示1,831",
    topic: "群星之约 + 迷核手势舞",
    excerpt: "“所有人，感受”",
    evidence: "搜索页复核",
    status: "监测复刻",
    link: "https://www.douyin.com/search/%E7%BE%A4%E6%98%9F%E4%B9%8B%E7%BA%A6%20%E6%97%A0%E7%95%8F%E5%A5%91%E7%BA%A6?type=general",
  },
  {
    id: "R09",
    date: "08.04",
    platform: "抖音",
    author: "@蛋子排队…",
    metric: "页面展示11",
    topic: "公关 / 组织讽刺",
    excerpt: "“自行避雷……公关……神人”",
    evidence: "搜索页复核",
    status: "观察",
    link: "https://www.douyin.com/search/%E5%90%AC%E6%BD%AE%E9%98%81%20%E5%85%AC%E5%85%B3?type=general",
  },
  {
    id: "R10",
    date: "08.04",
    platform: "抖音",
    author: "@纯🦌",
    metric: "页面展示4",
    topic: "组织污名",
    excerpt: "“听潮阁是个什么……组织？”",
    evidence: "搜索页复核",
    status: "低量观察",
    link: "https://www.douyin.com/search/%E5%90%AC%E6%BD%AE%E9%98%81%20%E6%97%A0%E7%95%8F%E5%A5%91%E7%BA%A6?type=general",
  },
  {
    id: "R11",
    date: "07.10",
    platform: "抖音",
    author: "@听潮阁·群星之约✨",
    metric: "页面展示33.3万",
    topic: "无畏契约 / 迷核手势舞基线",
    excerpt: "“所有人，感受！”",
    evidence: "官方内容基线",
    status: "内容资产",
    link: "https://www.douyin.com/search/%E5%90%AC%E6%BD%AE%E9%98%81%20%E6%97%A0%E7%95%8F%E5%A5%91%E7%BA%A6?type=general",
  },
  {
    id: "R12",
    date: "07.08",
    platform: "抖音",
    author: "@听潮阁·礼",
    metric: "页面展示20.1万",
    topic: "无畏契约 / 迷核手势舞基线",
    excerpt: "“硬控你10秒”",
    evidence: "官方内容基线",
    status: "内容资产",
    link: "https://www.douyin.com/user/MS4wLjABAAAAdP4aMgVZli8keVLDQbkFpCXHMwghwL95og_QT2fWZylsCo-DVzbaICVO4KPiG5to",
  },
  {
    id: "R13",
    date: "背景",
    platform: "抖音",
    author: "无畏契约手势舞外部热梗池",
    metric: "头部样本最高93.4万赞",
    topic: "外部模因池；非听潮阁曝光",
    excerpt: "多条公开二创点赞达7.3万—93.4万",
    evidence: "外部环境基线",
    status: "潜在扩散池",
    link: "https://www.douyin.com/zhuanti/7634725295765112859",
  },
  {
    id: "R14",
    date: "背景",
    platform: "微博",
    author: "听潮阁传媒",
    metric: "官方主页可打开",
    topic: "品牌声量基线",
    excerpt: "本窗口未检出可复核的高互动负面原帖",
    evidence: "公开搜索受限",
    status: "继续观察",
    link: "https://www.weibo.com/u/7825693242",
  },
  {
    id: "R15",
    date: "05.15",
    platform: "微博/新浪",
    author: "历史版权争议报道",
    metric: "非本窗口",
    topic: "原创合规历史参照",
    excerpt: "此前曾出现歌曲前奏相似争议与官方回应",
    evidence: "背景资料；不并入7.30—8.4热度",
    status: "机制复盘",
    link: "https://www.sina.cn/news/detail/5298961036608879.html",
  },
  {
    id: "R16",
    date: "08.04",
    platform: "小红书",
    author: "已登录检索台账",
    metric: "已核验6条外部负面/治理样本",
    topic: "良子/乔碧萝 + 外貌体型 + 消费伦理 + 抄袭指控",
    excerpt: "757赞239评外貌羞辱帖、304赞437评借贷打赏质疑帖等已直达核验",
    evidence: "综合页与关联词结果；具体笔记已进入作品榜",
    status: "持续补采最新页",
    link: "https://www.xiaohongshu.com/search_result?keyword=%E5%90%AC%E6%BD%AE%E9%98%81",
  },
  {
    id: "R17",
    date: "08.01",
    platform: "抖音",
    author: "@吹走葡萄",
    metric: "页面展示8,393",
    topic: "群星之约 + gentleman + 调色盘",
    excerpt: "“语音厅也得做调色盘嘛……能不能不要举报我了”",
    evidence: "对比质疑可复核；是否侵权待专业核验",
    status: "最高优先核验",
    link: "https://www.douyin.com/search/%E7%BE%A4%E6%98%9F%E4%B9%8B%E7%BA%A6%20gentleman%20%E6%8A%84%E8%A2%AD?type=general",
  },
  {
    id: "R18",
    date: "08.02",
    platform: "抖音",
    author: "@猫南北",
    metric: "页面展示14",
    topic: "难听 + 抄袭质疑",
    excerpt: "“这么难听……结果发的视频还是抄袭是吗”",
    evidence: "外部指控；待核",
    status: "合并核验",
    link: "https://www.douyin.com/search/%E7%BE%A4%E6%98%9F%E4%B9%8B%E7%BA%A6%20gentleman%20%E6%8A%84%E8%A2%AD?type=general",
  },
  {
    id: "R19",
    date: "08.02",
    platform: "抖音",
    author: "@云朵偷酒",
    metric: "页面展示0",
    topic: "二创作者身份 / 原创权",
    excerpt: "“在语音厅做二创的粉丝就不算原创作者了？”",
    evidence: "权益主张可复核",
    status: "权利人沟通",
    link: "https://www.douyin.com/search/%E7%BE%A4%E6%98%9F%E4%B9%8B%E7%BA%A6%20gentleman%20%E6%8A%84%E8%A2%AD?type=general",
  },
  {
    id: "R20",
    date: "07.26",
    platform: "抖音",
    author: "@观鱼",
    metric: "页面展示701",
    topic: "难听评价与刷屏网暴边界",
    excerpt: "“难听是一回事，刷屏带节奏骂粉丝是另一回事”",
    evidence: "边界型评论可复核",
    status: "治理参考",
    link: "https://www.douyin.com/search/%E7%BE%A4%E6%98%9F%E4%B9%8B%E7%BA%A6%20gentleman%20%E6%8A%84%E8%A2%AD?type=general",
  },
  {
    id: "R21",
    date: "07.31",
    platform: "抖音",
    author: "@殊遇ℒᐝ",
    metric: "页面展示34",
    topic: "迷核手势舞 + 策划责任",
    excerpt: "“圈外人都刷到了……策划你在干什么”",
    evidence: "搜索页复核",
    status: "内容复盘",
    link: "https://www.douyin.com/search/%E7%BE%A4%E6%98%9F%E4%B9%8B%E7%BA%A6%20gentleman%20%E6%8A%84%E8%A2%AD?type=general",
  },
  {
    id: "R22",
    date: "08.04",
    platform: "抖音",
    author: "@星星ˣᵘ",
    metric: "页面展示469",
    topic: "小十八被网暴",
    excerpt: "“一个小孩子，你们都不放过”",
    evidence: "反网暴内容可复核；原始攻击需继续固证",
    status: "最高保护",
    link: "https://www.douyin.com/search/%E5%90%AC%E6%BD%AE%E9%98%81%20%E5%B0%8F%E5%8D%81%E5%85%AB%20%E7%BD%91%E6%9A%B4?type=general",
  },
  {
    id: "R23",
    date: "08.03",
    platform: "抖音",
    author: "@风薄清荷",
    metric: "页面展示5,634",
    topic: "家人/孩子被攻击 + 反网暴",
    excerpt: "“甚至去攻击老师们的家人和孩子”",
    evidence: "反网暴主张可复核",
    status: "重点响应",
    link: "https://www.douyin.com/search/%E5%90%AC%E6%BD%AE%E9%98%81%20%E5%B0%8F%E5%8D%81%E5%85%AB%20%E7%BD%91%E6%9A%B4?type=general",
  },
  {
    id: "R24",
    date: "08.04",
    platform: "抖音",
    author: "@扶摇…",
    metric: "页面展示428",
    topic: "崔十八/小十八 + 公司效率",
    excerpt: "“贵公司的效率这么低的吗？”",
    evidence: "治理质疑可复核",
    status: "治理响应",
    link: "https://www.douyin.com/search/%E5%90%AC%E6%BD%AE%E9%98%81%20%E5%B0%8F%E5%8D%81%E5%85%AB%20%E7%BD%91%E6%9A%B4?type=general",
  },
  {
    id: "R25",
    date: "08.04",
    platform: "抖音",
    author: "@兔耳失氧期",
    metric: "页面展示131",
    topic: "小心震荡玩梗 → 小孩攻击",
    excerpt: "“玩玩梗就可以了……对小十八开黄腔过分了吧”",
    evidence: "反网暴主张可复核；未成年人高敏",
    status: "最高保护",
    link: "https://www.douyin.com/search/%E5%90%AC%E6%BD%AE%E9%98%81%20%E5%B0%8F%E5%8D%81%E5%85%AB%20%E7%BD%91%E6%9A%B4?type=general",
  },
  {
    id: "R26",
    date: "08.03",
    platform: "抖音",
    author: "@Amor_",
    metric: "页面展示1,559",
    topic: "玩梗越界 + 未成年人保护",
    excerpt: "“玩梗就玩梗……跑到有小宝的作品底下骂”",
    evidence: "反网暴主张可复核",
    status: "最高保护",
    link: "https://www.douyin.com/search/%E5%90%AC%E6%BD%AE%E9%98%81%20%E5%B0%8F%E5%8D%81%E5%85%AB%20%E7%BD%91%E6%9A%B4?type=general",
  },
  {
    id: "R27",
    date: "08.03",
    platform: "抖音",
    author: "@h.",
    metric: "页面展示1.3万",
    topic: "玩梗 → 主播 → 小孩的伤害升级",
    excerpt: "“从一开始玩梗……最后还上升到小孩子了？”",
    evidence: "高互动反网暴样本可复核",
    status: "舆论转折点",
    link: "https://www.douyin.com/search/%E5%90%AC%E6%BD%AE%E9%98%81%20%E5%B0%8F%E5%8D%81%E5%85%AB%20%E7%BD%91%E6%9A%B4?type=general",
  },
  {
    id: "R28",
    date: "07.31",
    platform: "抖音",
    author: "@七七奇",
    metric: "页面展示1,435",
    topic: "体型攻击 / 胖子",
    excerpt: "“到底在追什么，追200斤的胖子？”",
    evidence: "外貌体型攻击可复核",
    status: "定点举报",
    link: "https://www.douyin.com/search/%E5%90%AC%E6%BD%AE%E7%8C%AA%E7%94%B7%20%E8%82%A5%E8%83%96%20%E4%B8%91?type=general",
  },
  {
    id: "R29",
    date: "07.31",
    platform: "抖音",
    author: "@镇江大刀",
    metric: "页面展示772",
    topic: "爆猪黑话扩散",
    excerpt: "“为什么全是说爆猪的”",
    evidence: "黑话扩散观察可复核",
    status: "关键词监测",
    link: "https://www.douyin.com/search/%E5%90%AC%E6%BD%AE%E7%8C%AA%E7%94%B7%20%E8%82%A5%E8%83%96%20%E4%B8%91?type=general",
  },
];

const directNegativeWorkIds = [4, 12, 11, 9, 8, 10, 1];

const directEvidenceLedger = [
  ...works
    .filter((work) => directNegativeWorkIds.includes(work.id))
    .map((work) => ({
      id: `W${String(work.id).padStart(2, "0")}`,
      date: work.date,
      platform: "抖音",
      author: "原作品账号",
      title: work.title,
      direction: work.direction,
      interactions: work.interactions,
      likes: work.likes,
      comments: work.comments,
      favorites: work.favorites,
      shares: work.shares,
      topic: work.issue,
      excerpt: work.commentSamples[0],
      evidence: "原作品详情直达",
      status: work.primaryAction,
      linkType: work.url.includes("/note/") ? "图文直达" : "视频直达",
      link: work.url,
    })),
  {
    id: "R02",
    date: "07.30",
    platform: "抖音",
    author: "@Morilik",
    title: "尊重原创 / 唱功质疑",
    direction: "严格负面",
    interactions: 536,
    likes: 212,
    comments: 84,
    favorites: 17,
    shares: 223,
    topic: "原创与权利质疑叠加唱功否定；是否侵权仍需证据核验。",
    excerpt: "“能不能尊重原创，你们唱的真的很难听”",
    evidence: "精确内容弹窗；指控待核",
    status: "专项核验",
    linkType: "视频直达",
    link: "https://www.douyin.com/video/7667835855151901766",
  },
  {
    id: "R01",
    date: "08.01",
    platform: "抖音",
    author: "@qazwsx",
    title: "唱功 + 口罩 + 外貌体型",
    direction: "严格负面",
    interactions: 224,
    likes: 162,
    comments: 35,
    favorites: 3,
    shares: 24,
    topic: "把作品评价、皮套/口罩和身体羞辱压缩在同一条内容中。",
    excerpt: "“唱歌难听……戴个口罩……又胖又锉”",
    evidence: "精确内容弹窗",
    status: "重点处置",
    linkType: "视频直达",
    link: "https://www.douyin.com/video/7668591739200599142",
  },
  {
    id: "R30",
    date: "08.03",
    platform: "抖音",
    author: "@h.",
    title: "玩梗升级至小十八：未成年人伤害转折帖",
    direction: "反网暴 / 高敏负面",
    interactions: 15930,
    likes: 14000,
    comments: 283,
    favorites: 844,
    shares: 803,
    topic: "从玩梗、骂歌手和跨厅喷人，进一步指向小十八；评论区出现父子关系质疑、P图咒骂及公司反馈无实际行动等信息。",
    excerpt: "“最后还上升到小孩子了？”“歌手唱歌都有错了吗”",
    evidence: "具体视频已登录核验；点赞页显1.4万，按14,000计，其余互动为页面精确值",
    status: "最高保护 + 攻击源固证",
    linkType: "视频直达",
    link: "https://www.douyin.com/video/7669626667972195067",
  },
  {
    id: "R31",
    date: "08.03",
    platform: "抖音",
    author: "@爆炸魔仙堡🧡¹⁸",
    title: "礼厅被直接指责不作为",
    direction: "利益相关方负面",
    interactions: 1567,
    likes: 1492,
    comments: 46,
    favorites: 20,
    shares: 9,
    topic: "粉丝把黑流处置压力直接归责到礼厅，使用“能干就干、不能干就滚”等激烈措辞，说明矛盾已由外部网暴转向内部治理信任。",
    excerpt: "“礼厅能干就干不能干就滚，别在那站着不动脑子也不动”",
    evidence: "具体视频与赞评藏转已登录核验",
    status: "治理回应 + 粉丝回执",
    linkType: "视频直达",
    link: "https://www.douyin.com/video/7669627552855719238",
  },
  {
    id: "R32",
    date: "08.03",
    platform: "抖音",
    author: "@扶摇٩(◦`꒳´◦)۶🧡¹⁸",
    title: "“贵公司效率低”成为公开追责话术",
    direction: "组织治理负面",
    interactions: 1113,
    likes: 940,
    comments: 44,
    favorites: 60,
    shares: 69,
    topic: "以法律追责网暴为正当性基础，进一步公开追问公司处置效率，已形成可复制的组织失责论点。",
    excerpt: "“网络不是法外之地……贵公司的效率这么低的吗？”",
    evidence: "具体视频与赞评藏转已登录核验",
    status: "公开回执 + 处置时效说明",
    linkType: "视频直达",
    link: "https://www.douyin.com/video/7669793682320598649",
  },
  {
    id: "R33",
    date: "07.29",
    platform: "抖音",
    author: "@Deepsea.深海¹⁸",
    title: "音频失误与公司延迟处理复盘",
    direction: "组织治理负面",
    interactions: 416,
    likes: 377,
    comments: 7,
    favorites: 22,
    shares: 10,
    topic: "将作品消音、线下音频失误、主播被全网黑与公司一周未处理串成完整责任链，是当前“公司不作为”叙事的重要前置证据。",
    excerpt: "“因音频老师的失误导致他被全网黑，公司一周未处理”",
    evidence: "具体视频与赞评藏转已登录核验",
    status: "事实核查 + 复盘回应",
    linkType: "视频直达",
    link: "https://www.douyin.com/video/7667900033110778346",
  },
  {
    id: "R34",
    date: "08.04",
    platform: "抖音",
    author: "@詞憶🧡¹⁸",
    title: "崔十八与小宝“无妄之灾”解释诉求",
    direction: "组织治理负面",
    interactions: 493,
    likes: 411,
    comments: 29,
    favorites: 22,
    shares: 31,
    topic: "最新节点直接@品牌与管理账号要求解释，虽当前互动不高，但具备快速聚拢粉丝追责的行动指向。",
    excerpt: "“崔十八和小宝无妄之灾，请贵公司解释”",
    evidence: "08.05回查具体视频公开分享页；赞评藏转为精确公开值",
    status: "当日响应 + 私域沟通",
    linkType: "视频直达",
    link: "https://www.douyin.com/video/7670014478747395750",
  },
  {
    id: "R35",
    date: "08.02",
    platform: "抖音",
    author: "@Amor_ (*^▽^*)",
    title: "攻击小学年龄小十八的反网暴图文",
    direction: "反网暴 / 高敏负面",
    interactions: 2038,
    likes: 1683,
    comments: 81,
    favorites: 26,
    shares: 248,
    topic: "明确指出攻击已进入含小十八作品评论区，并以小学年龄与道德底线框定事件，未成年人保护成为当前最具社会共识的高危议题。",
    excerpt: "“跑到有小宝的作品底下骂一个刚上小学的孩子”",
    evidence: "具体图文与赞评藏转已登录核验",
    status: "最高保护 + 举报攻击源",
    linkType: "图文直达",
    link: "https://www.douyin.com/note/7669346728605492089",
  },
  {
    id: "R36",
    date: "07.30",
    platform: "抖音",
    author: "@Kefron",
    title: "AI肥胖面具群像被指向听潮阁/语音厅",
    direction: "严格负面 / AI模因",
    interactions: 89680,
    likes: 40024,
    comments: 2976,
    favorites: 442,
    shares: 46238,
    topic: "AI生成的肥胖面具男性群像叠加“听潮阁”“语音厅”评论，形成可无限复制的行业身体污名模板；分享量高于点赞，是本轮最强跨圈扩散节点。",
    excerpt: "画面评论反复出现“听潮阁”“完全听潮阁”",
    evidence: "具体视频公开分享页核验；平台标注AI生成，赞评藏转为精确公开值",
    status: "定点举报 + 模因监测",
    linkType: "视频直达",
    link: "https://www.douyin.com/video/7668162099315512826",
  },
  {
    id: "R37",
    date: "07.31",
    platform: "抖音",
    author: "@前男友跟黑人跑了",
    title: "AI‘养猪流/爆猪’群像直接关联听潮阁",
    direction: "严格负面 / AI模因",
    interactions: 21544,
    likes: 10845,
    comments: 952,
    favorites: 129,
    shares: 9618,
    topic: "以AI肥胖群像和“养猪流、听潮阁爆猪”文字将主播群体动物化，既攻击体型，也把个体差异外推为公会整体标签。",
    excerpt: "画面叠字：“听潮阁”“养猪流”“听潮阁爆猪”",
    evidence: "具体视频公开分享页核验；赞评藏转为精确公开值",
    status: "定点举报 + 高优监测",
    linkType: "视频直达",
    link: "https://www.douyin.com/video/7668617297469360485",
  },
  {
    id: "R38",
    date: "08.04",
    platform: "抖音",
    author: "@alwayshereforyou",
    title: "AI反应梗把‘某语音厅现状’转写为群体笑料",
    direction: "严格负面 / AI模因",
    interactions: 5819,
    likes: 3533,
    comments: 577,
    favorites: 55,
    shares: 1654,
    topic: "AI反应片段配合“完全听潮阁、这不听潮阁、某语音厅现状”等评论，完成从单一主播嘲讽到品牌与行业污名的迁移。",
    excerpt: "“完全听潮阁”“这不听潮阁”“某语音厅现状”",
    evidence: "具体视频公开分享页核验；赞评藏转为精确公开值",
    status: "评论维护 + 定点举报",
    linkType: "视频直达",
    link: "https://www.douyin.com/video/7670115310179679302",
  },
  {
    id: "R39",
    date: "07.30",
    platform: "抖音",
    author: "@镇江大刀",
    title: "‘爆猪’黑话进入公共问答与围观扩散",
    direction: "讽刺传播",
    interactions: 1533,
    likes: 806,
    comments: 518,
    favorites: 46,
    shares: 163,
    topic: "发帖者以询问口吻汇总“爆猪”说法，评论量达到点赞的64%，说明外部受众正通过问瓜、解释和复述共同固化黑话。",
    excerpt: "“听潮阁最近咋了？为啥全是说爆🐷的”",
    evidence: "具体图文公开分享页核验；赞评藏转为精确公开值",
    status: "关键词监测 + 评论维护",
    linkType: "图文直达",
    link: "https://www.douyin.com/note/7668159979102508773",
  },
  {
    id: "R40",
    date: "07.31",
    platform: "抖音",
    author: "@小瑞",
    title: "把喜欢胖主播描述为‘被控制/下蛊’",
    direction: "严格负面",
    interactions: 224,
    likes: 138,
    comments: 62,
    favorites: 0,
    shares: 24,
    topic: "不仅羞辱主播体型，还否定受众审美自主性，将支持者描述成失去判断力的人群，推动污名从主播扩展到粉丝。",
    excerpt: "“觉得那些胖子可爱的……被控制大脑了吧，或者被下蛊了吧”",
    evidence: "具体图文公开分享页核验",
    status: "定点举报 + 评论维护",
    linkType: "图文直达",
    link: "https://www.douyin.com/note/7668558958349426353",
  },
  {
    id: "R41",
    date: "07.30",
    platform: "抖音",
    author: "@炽天使",
    title: "‘语音厅爆猪率85%’与照骗/身高质疑",
    direction: "严格负面",
    interactions: 62,
    likes: 23,
    comments: 21,
    favorites: 1,
    shares: 17,
    topic: "以行业比例、胖子声带、P图、晒手和身高为证据链，把虚拟形象与真人差异叙述成语音厅普遍欺骗。",
    excerpt: "“语音厅爆🐷率85%……给看的都是一整套帅炸天打包图片”",
    evidence: "具体图文公开分享页核验；比例为发帖者主张，不代表事实",
    status: "留档 + 定点举报评估",
    linkType: "图文直达",
    link: "https://www.douyin.com/note/7668113531615468005",
  },
  {
    id: "R42",
    date: "07.30",
    platform: "抖音",
    author: "@🌈Lucyy",
    title: "‘主播人均200斤’疑问式群体标签",
    direction: "严格负面",
    interactions: 455,
    likes: 163,
    comments: 202,
    favorites: 18,
    shares: 72,
    topic: "疑问式标题降低表达责任，却以高评论比吸引围观者补充体型传闻，是“爆猪”叙事的典型入口帖。",
    excerpt: "“听潮阁主播人均体重200是真的吗”",
    evidence: "具体图文公开分享页核验；体重说法未获事实证实",
    status: "评论维护 + 传闻纠偏",
    linkType: "图文直达",
    link: "https://www.douyin.com/note/7668150277539584164",
  },
  {
    id: "R43",
    date: "08.02",
    platform: "抖音",
    author: "@春风几里",
    title: "‘大胖小子/气血足’身体羞辱",
    direction: "严格负面",
    interactions: 26,
    likes: 9,
    comments: 3,
    favorites: 2,
    shares: 12,
    topic: "以健康状况为引子对主播体型进行反讽，量级低但分享高于点赞，具备进入私聊和群聊的毒性传播特征。",
    excerpt: "“不是这么多大胖小子……气血足得要死吧”",
    evidence: "具体图文公开分享页核验",
    status: "定点举报评估",
    linkType: "图文直达",
    link: "https://www.douyin.com/note/7669372983567254952",
  },
  {
    id: "R44",
    date: "08.04",
    platform: "抖音",
    author: "@Abyss",
    title: "‘猪怎么聊天/听潮阁好难听’复合攻击",
    direction: "严格负面",
    interactions: 17,
    likes: 5,
    comments: 12,
    favorites: 0,
    shares: 0,
    topic: "将动物化、语音厅身份和唱功否定压缩在同一短视频，评论数高于点赞，说明小样本仍可能承载强烈争议。",
    excerpt: "“#猪怎么聊天 #听潮阁 #好难听”",
    evidence: "具体视频公开分享页核验",
    status: "定点举报评估",
    linkType: "视频直达",
    link: "https://www.douyin.com/video/7670091801218568697",
  },
  {
    id: "R45",
    date: "08.04",
    platform: "抖音",
    author: "@沫子",
    title: "‘运营拉猪出来遛/公司养猪场’唱衰帖",
    direction: "组织治理负面",
    interactions: 13,
    likes: 7,
    comments: 2,
    favorites: 0,
    shares: 4,
    topic: "把外貌污名与运营决策绑定，进一步唱衰品牌前景，体现“主播形象问题—公司故意招黑—品牌快到头”的责任链。",
    excerpt: "“非要把那几头猪拉出来遛……公司是个养猪场了”",
    evidence: "具体图文公开分享页核验",
    status: "普通观察 + 运营复盘",
    linkType: "图文直达",
    link: "https://www.douyin.com/note/7670106199434383610",
  },
  {
    id: "R46",
    date: "08.04",
    platform: "抖音",
    author: "@猫南北",
    title: "‘不吃压力/黑流当热度/粉丝跑光’治理唱衰",
    direction: "组织治理负面",
    interactions: 19,
    likes: 11,
    comments: 3,
    favorites: 1,
    shares: 4,
    topic: "将直播间黑评、粉丝流失和品牌继续玩梗合并为“不回应压力、消费黑流”的组织失责叙事。",
    excerpt: "“直播间一半都是黑子，粉丝全跑完了……黑红也是红呗？”",
    evidence: "具体图文公开分享页核验；粉丝流失说法为外部主张",
    status: "治理回应 + 数据核验",
    linkType: "图文直达",
    link: "https://www.douyin.com/note/7670120136560780005",
  },
  {
    id: "R47",
    date: "08.04",
    platform: "抖音",
    author: "@林子想偷小十八🧡¹⁸",
    title: "‘辱骂未成年，公司只会让大家冷静’集中问责",
    direction: "利益相关方负面 / 高敏",
    interactions: 1498,
    likes: 1267,
    comments: 32,
    favorites: 43,
    shares: 156,
    topic: "长文把小十八被网暴、关闭评论、缺少公开回应和“享受流量却不保护父子”串成完整失责叙事，是治理风险的重要转折帖。",
    excerpt: "“每次出事就只会让大家冷静……你们真的不配用他们带来的流量”",
    evidence: "具体视频公开分享页核验；未成年人受辱细节需另行固证",
    status: "最高保护 + 公开回执",
    linkType: "视频直达",
    link: "https://www.douyin.com/video/7670159102437475045",
  },
  {
    id: "R48",
    date: "08.04",
    platform: "抖音",
    author: "@晚风.¹⁸",
    title: "以未成年人保护法框定‘网络暴力/不作为’",
    direction: "利益相关方负面 / 高敏",
    interactions: 1739,
    likes: 1506,
    comments: 105,
    favorites: 64,
    shares: 64,
    topic: "直接援引未成年人保护法并使用“不作为”标签，意味着事件已从粉圈冲突进入可被公众快速理解的法律与保护义务框架。",
    excerpt: "“禁止网络欺凌未成年人……#网络暴力 #不作为”",
    evidence: "具体视频公开分享页核验；法律适用由专业人员进一步判断",
    status: "最高保护 + 法务协同",
    linkType: "视频直达",
    link: "https://www.douyin.com/video/7670096068764719754",
  },
  {
    id: "R49",
    date: "08.04",
    platform: "抖音",
    author: "@蒜蒜不吃蒜🧡¹⁸",
    title: "‘礼厅是给父子的礼物’心理契约抗议节点",
    direction: "利益相关方负面 / 高敏",
    interactions: 9779,
    likes: 8486,
    comments: 285,
    favorites: 438,
    shares: 570,
    topic: "粉丝二创以“礼物”叙事连接礼厅、崔十八与小十八，再用“辜负真心”追问保护责任。它把一次内容风波转译为组织是否守住情感承诺的对账，是父子保护议题当前最强聚合节点。",
    excerpt: "“礼厅是送给崔十八、小十八的礼物”｜“辜负真心的人要吞一千根针”",
    evidence: "具体视频与公开互动已核；“礼物”系粉丝二创表达，或源自年总的说法尚缺原始发言切片，暂按转述而非公司承诺处理",
    status: "高层沟通 + 公开回执",
    linkType: "视频直达",
    link: "https://www.douyin.com/video/7670058468368309753",
  },
  {
    id: "R50",
    date: "08.04",
    platform: "抖音",
    author: "@淮北为枳🧡¹⁸",
    title: "‘礼厅，你对得起崔十八吗’直接归责",
    direction: "利益相关方负面",
    interactions: 194,
    likes: 177,
    comments: 9,
    favorites: 3,
    shares: 5,
    topic: "重复质问把责任主体明确锁定为礼厅，文案短、记忆点强，容易成为后续评论区的复制口号。",
    excerpt: "“礼厅，你对得起崔十八吗？”",
    evidence: "具体视频公开分享页核验",
    status: "定向沟通 + 回执",
    linkType: "视频直达",
    link: "https://www.douyin.com/video/7670093443470071990",
  },
  {
    id: "R51",
    date: "08.04",
    platform: "抖音",
    author: "@Qjf-Gjg",
    title: "‘7岁孩子被网暴，公司一点不管’图文问责",
    direction: "利益相关方负面 / 高敏",
    interactions: 47,
    likes: 42,
    comments: 0,
    favorites: 0,
    shares: 5,
    topic: "以年龄、法律和“需要一个解释”构成明确行动诉求；即便互动不高，也因涉及未成年人而不能按普通低量帖处置。",
    excerpt: "“一个7岁的孩子被网暴你一点都不管……我们需要一个解释”",
    evidence: "具体图文公开分享页核验；年龄与网暴证据需单独核查",
    status: "最高保护 + 当日反馈",
    linkType: "图文直达",
    link: "https://www.douyin.com/note/7670129124823909093",
  },
  {
    id: "R52",
    date: "08.04",
    platform: "抖音",
    author: "@十八枝桠🧡",
    title: "‘带来泼天流量，得到了什么’价值交换质疑",
    direction: "利益相关方负面",
    interactions: 451,
    likes: 414,
    comments: 19,
    favorites: 9,
    shares: 9,
    topic: "把崔十八父子对礼厅的流量贡献与当前保护结果进行对账，推动粉丝从情绪不满转向组织价值交换是否公平的判断。",
    excerpt: "“带来无数条爆款视频，泼天的流量，得到了什么呢……”",
    evidence: "具体视频公开分享页核验",
    status: "利益相关方沟通",
    linkType: "视频直达",
    link: "https://www.douyin.com/video/7670042066148481222",
  },
  {
    id: "R53",
    date: "07.30",
    platform: "抖音",
    author: "@无敌小锤锤",
    title: "‘满屏丑脸/一头小猪’男厅外貌攻击",
    direction: "严格负面",
    interactions: 39,
    likes: 26,
    comments: 7,
    favorites: 1,
    shares: 5,
    topic: "直接点名听潮阁男明星与拾伍，将露脸体验描述为生理不适，并以动物化措辞攻击主播。",
    excerpt: "“突然满屏的丑脸真的会让人生理不适……一头小猪就别发”",
    evidence: "具体图文公开分享页核验",
    status: "定点举报",
    linkType: "图文直达",
    link: "https://www.douyin.com/note/7668210522781510991",
  },
  {
    id: "R54",
    date: "08.01",
    platform: "抖音",
    author: "@猫南北",
    title: "‘难听还抄袭’双重否定",
    direction: "严格负面 / 指控待核",
    interactions: 18,
    likes: 14,
    comments: 2,
    favorites: 0,
    shares: 2,
    topic: "以唱功否定强化抄袭指控，但未在文案中给出完整权利链；应把审美批评与事实指控分开处理。",
    excerpt: "“这么难听谁给的勇气发出来的，结果发的视频还是抄袭”",
    evidence: "具体图文公开分享页核验；抄袭指控待事实核查",
    status: "权利核验",
    linkType: "图文直达",
    link: "https://www.douyin.com/note/7669020607552086137",
  },
  {
    id: "R55",
    date: "08.02",
    platform: "抖音",
    author: "@自欺欺人吗",
    title: "私聊截图引发主播/同事沟通合规质疑",
    direction: "组织治理负面",
    interactions: 3158,
    likes: 2216,
    comments: 104,
    favorites: 105,
    shares: 733,
    topic: "以“谨慎发言”提示配合多张私聊截图，把个体沟通风险外推到语音厅职业规范；高分享说明内容已脱离原帖扩散。",
    excerpt: "“建议老师们和某些同事私聊的时候，谨慎发言哦”",
    evidence: "具体图文公开分享页核验；截图语境与真实性待逐项复核",
    status: "证据固化 + 内部核查",
    linkType: "图文直达",
    link: "https://www.douyin.com/note/7669437126942016113",
  },
  {
    id: "R56",
    date: "07.31",
    platform: "抖音",
    author: "@吹走葡萄",
    title: "群星之约‘调色盘/分镜相似’原创争议",
    direction: "权利质疑 / 高互动",
    interactions: 11717,
    likes: 8459,
    comments: 545,
    favorites: 250,
    shares: 2463,
    topic: "用“调色盘”形式比较群星之约与外部素人作品，指向分镜、动作和创意相似；转发超过2,400，是原创争议最强的可见扩散节点。",
    excerpt: "“语音厅也得做调色盘嘛……能不能不要举报我了”",
    evidence: "具体视频公开分享页核验；相似性不等于法律意义抄袭，需核对首发与授权",
    status: "版权专项核验 + 暂停同类发布",
    linkType: "视频直达",
    link: "https://www.douyin.com/video/7668646520221592177",
  },
  {
    id: "R57",
    date: "08.01",
    platform: "抖音",
    author: "@云朵偷酒",
    title: "‘二创粉丝是否算原创作者’权利边界追问",
    direction: "权利质疑",
    interactions: 2,
    likes: 0,
    comments: 2,
    favorites: 0,
    shares: 0,
    topic: "虽量级极低，但直接@品牌管理账号追问二创作者资格，是群星之约争议从作品相似走向权利主体与沟通机制的原始节点。",
    excerpt: "“现在在语音厅做二创的粉丝就不算原创作者了？”",
    evidence: "具体图文公开分享页核验；权利主体待核",
    status: "版权专项核验",
    linkType: "图文直达",
    link: "https://www.douyin.com/note/7669022593982659931",
  },
  {
    id: "R58",
    date: "08.01",
    platform: "抖音",
    author: "@一口甜",
    title: "‘可以尊重原创吗’外部作者声援帖",
    direction: "权利质疑",
    interactions: 4,
    likes: 3,
    comments: 0,
    favorites: 0,
    shares: 1,
    topic: "以外部作者“出圈”为叙事，明确要求尊重原创；热度低但可作为权利主张出现时间与主体线索。",
    excerpt: "“我们姐姐也是出圈了，可以尊重原创吗”",
    evidence: "具体图文公开分享页核验；抄袭指控待核",
    status: "权利链核验",
    linkType: "图文直达",
    link: "https://www.douyin.com/note/7669022191668748411",
  },
  {
    id: "R59",
    date: "08.02",
    platform: "抖音",
    author: "@酱紫不孬",
    title: "13分钟‘语音厅鉴赏’外部评测",
    direction: "批评性评测",
    interactions: 495,
    likes: 295,
    comments: 71,
    favorites: 45,
    shares: 84,
    topic: "以长视频“鉴赏/解析”框架对听潮阁进行集中评测，评论与收藏占比高，说明其可能成为外部受众判断唱功、形象和行业问题的解释型内容。",
    excerpt: "“非常委婉地有啥说啥……纯是自己的看法和分析”",
    evidence: "具体视频公开分享页核验；主观评价与人身攻击需分开",
    status: "重点观察 + 评论复核",
    linkType: "视频直达",
    link: "https://www.douyin.com/video/7669301019511131430",
  },
  {
    id: "R60",
    date: "08.02",
    platform: "抖音",
    author: "@˗ˋLINˊ˗",
    title: "跨男厅/群星之约/哈哈的反讽拼贴",
    direction: "讽刺传播",
    interactions: 971,
    likes: 825,
    comments: 84,
    favorites: 23,
    shares: 39,
    topic: "将喜欢男厅一人、群星之约与哈哈等多厅标签拼接成可复制讽刺，并以“封了继续发”强化对举报和治理的对抗姿态。",
    excerpt: "“我说的大实话你别急……封了我就继续发”",
    evidence: "具体图文公开分享页核验；图片语境仍需逐张复核",
    status: "重点监测",
    linkType: "图文直达",
    link: "https://www.douyin.com/note/7669324974657762491",
  },
  {
    id: "R61",
    date: "08.04",
    platform: "抖音",
    author: "@🍀知柠♪",
    title: "‘某主播抄袭且直播间扬言’指控",
    direction: "权利质疑 / 指控待核",
    interactions: 45,
    likes: 41,
    comments: 3,
    favorites: 1,
    shares: 0,
    topic: "直接点名听潮阁主播并声称掌握全程录屏，具备从舆论争议转为权利纠纷的潜力；事实未闭环前不公开定性。",
    excerpt: "“听潮阁某主播抄袭，竟还在播间里扬言”",
    evidence: "具体视频公开分享页核验；指控、录屏与权利链待核",
    status: "法务核验 + 证据保全",
    linkType: "视频直达",
    link: "https://www.douyin.com/video/7669840139161761777",
  },
  {
    id: "R62",
    date: "07.28",
    platform: "抖音",
    author: "@你的唯弈",
    title: "‘放过我/抖音比隔壁还阴’算法疲劳种子",
    direction: "严格负面 / 历史种子",
    interactions: 1747,
    likes: 1414,
    comments: 198,
    favorites: 66,
    shares: 69,
    topic: "在本轮窗口前已出现对听潮阁高频触达的厌烦表达，说明07.30后的负面二创并非完全从零开始，而是承接了算法疲劳底盘。",
    excerpt: "“我求你们这些人了，放过我吧”",
    evidence: "具体视频公开分享页核验；仅进入全部样本，不计入07.30—08.05窗口",
    status: "历史观察",
    linkType: "视频直达",
    link: "https://www.douyin.com/video/7667423360938849122",
  },
  {
    id: "R63",
    date: "07.26",
    platform: "抖音",
    author: "@观鱼",
    title: "群星之约‘难听被骂不亏’与刷屏边界争论",
    direction: "批评性讨论 / 历史种子",
    interactions: 981,
    likes: 708,
    comments: 102,
    favorites: 23,
    shares: 148,
    topic: "一方面认同歌曲难听可被批评，另一方面反对直播间刷屏和迁怒粉丝，提前显露“审美批评—网暴边界”冲突。",
    excerpt: "“群星之约发的歌难听，那他们被骂不亏……刷屏带节奏是另一回事”",
    evidence: "具体图文公开分享页核验；仅进入全部样本",
    status: "历史观察 + 边界沟通",
    linkType: "图文直达",
    link: "https://www.douyin.com/note/7666853404291485945",
  },
  {
    id: "XHS01",
    date: "07.30",
    platform: "小红书",
    author: "@草莓巧克力",
    title: "良子玩梗转化为听潮阁群体外貌羞辱",
    direction: "严格负面",
    interactions: 1014,
    likes: 757,
    comments: 239,
    favorites: 18,
    shares: 0,
    topic: "良子与乔碧萝成为跨圈层类比入口，评论进一步集中到肥胖、丑、露脸和皮套落差。",
    excerpt: "“乔碧萝进听潮阁算正常身材了都”“爆猪率极高的圈子”",
    evidence: "具体笔记与高赞评论已登录核验",
    status: "定点举报 + 评论维护",
    linkType: "笔记直达",
    link: "https://www.xiaohongshu.com/explore/6a6af0f2000000000f006d5c?xsec_token=ABaCpQUl0phwiu-qJk3-twKKQi92bh70OAjcqTy3RT-1c=&xsec_source=pc_search",
  },
  {
    id: "XHS02",
    date: "08.01",
    platform: "小红书",
    author: "@夹肥猫",
    title: "借钱打赏20万与公会赛价值观质疑",
    direction: "严格负面",
    interactions: 779,
    likes: 304,
    comments: 437,
    favorites: 38,
    shares: 0,
    topic: "外部受众质疑借贷打赏、未进公会赛后的情绪道歉，以及评论区集体心疼的消费文化。",
    excerpt: "“借钱花了20w……底下全部在心疼，这是干嘛，是我太平民了？”",
    evidence: "具体图文笔记已登录核验",
    status: "治理回应",
    linkType: "笔记直达",
    link: "https://www.xiaohongshu.com/explore/6a6d5c55000000002500e757?xsec_token=ABsIdsWxwf-sOk40a7iKpwBSw8BynzPGQofr362jNJuAM=&xsec_source=pc_search",
  },
  {
    id: "XHS06",
    date: "07.31",
    platform: "小红书",
    author: "@请天天开心",
    title: "礼厅老粉质疑扶新忘旧与公司变质",
    direction: "利益相关方负面",
    interactions: 317,
    likes: 188,
    comments: 113,
    favorites: 16,
    shares: 0,
    topic: "核心粉丝回顾礼厅、小十八等破圈贡献，认为老主播被边缘化并质疑公司已非最初模样。",
    excerpt: "“希望公司扶持新人同时，对老人好一点……现在的公司也不是最初认识的样子了”",
    evidence: "具体笔记已登录核验",
    status: "粉丝沟通 + 组织修复",
    linkType: "笔记直达",
    link: "https://www.xiaohongshu.com/explore/6a6b726f0000000028008de7?xsec_token=AB29t24sscMoYE4Vr8-XnYLY1ECyscAlfLXlD71en4XWw=&xsec_source=pc_search",
  },
  {
    id: "XHS03",
    date: "08.01",
    platform: "小红书",
    author: "@momo呀",
    title: "露脸照片触发肥胖、丑与男厅难听复合攻击",
    direction: "严格负面",
    interactions: 100,
    likes: 21,
    comments: 77,
    favorites: 2,
    shares: 0,
    topic: "露脸图、体型和唱功被打包为对男主播群体的三段式否定，评论/点赞比约3.7。",
    excerpt: "“爱上丑的就会话多”“这个体重到底怎么粉下去的”",
    evidence: "具体笔记与核心评论已登录核验",
    status: "定点举报 + 评论维护",
    linkType: "笔记直达",
    link: "https://www.xiaohongshu.com/explore/6a6cf399000000002202cb73?xsec_token=AB229G84e-ROkm8ObZof3dI9pHmVG8PLL6hN5VxdSKiOg=&xsec_source=pc_search",
  },
  {
    id: "XHS04",
    date: "08.02",
    platform: "小红书",
    author: "@小鱼儿",
    title: "群星之约策划、司凤歌与视频创意抄袭指控",
    direction: "严格负面",
    interactions: 8,
    likes: 4,
    comments: 2,
    favorites: 2,
    shares: 0,
    topic: "低量但高毒性的原始节点，把策划能力、唱衰、抄袭指控与关厅诉求集中在同一文本。",
    excerpt: "“总搞司凤歌还抄袭别人视频创意……赶紧关厅好吗？”",
    evidence: "具体笔记已登录核验；指控待事实核查",
    status: "专项核验",
    linkType: "笔记直达",
    link: "https://www.xiaohongshu.com/explore/6a6dded4000000002403d55c?xsec_token=ABsIdsWxwf-sOk40a7iKpwBU2J4J2LwpDB4RJ18FmiSfw=&xsec_source=pc_search",
  },
  {
    id: "XHS05",
    date: "08.01",
    platform: "小红书",
    author: "@黎黎",
    title: "许生皮套抄袭、冷处理与禁言指控",
    direction: "严格负面",
    interactions: 2,
    likes: 1,
    comments: 1,
    favorites: 0,
    shares: 0,
    topic: "反讽体指控皮套混合借鉴《燕云十六声》，并延伸为冷处理、禁言和圈钱叙事。",
    excerpt: "“只要我冷处理……粉丝们会为我的行为买单”",
    evidence: "具体笔记已登录核验；陈述边界待核",
    status: "证据固化 + 核验",
    linkType: "笔记直达",
    link: "https://www.xiaohongshu.com/explore/6a6d94fd000000002701f813?xsec_token=ABsIdsWxwf-sOk40a7iKpwBQhpO2VVgR2nB_tSj46fBag=&xsec_source=pc_search",
  },
  {
    id: "WB01",
    date: "08.03",
    platform: "微博",
    author: "@吃点奶盖_",
    title: "《大战比伯》二创触发唱功否定",
    direction: "严格负面",
    interactions: 89,
    likes: 19,
    comments: 9,
    favorites: 0,
    shares: 61,
    topic: "单条转发占互动约69%，说明‘难听’判断已脱离原视频评论区，进入跨平台搬运和复述阶段。",
    excerpt: "“这个听潮阁是什么东西……居然还这么难听”",
    evidence: "原微博已登录核验",
    status: "重点监测",
    linkType: "微博直达",
    link: "https://weibo.com/7848566693/RbIqig2an",
  },
  {
    id: "WB02",
    date: "08.04",
    platform: "微博",
    author: "@这世界就我最坏",
    title: "算法连续推荐引发‘有毒’反感",
    direction: "严格负面",
    interactions: 21,
    likes: 1,
    comments: 20,
    favorites: 0,
    shares: 0,
    topic: "评论显著高于点赞，风险不在原帖规模，而在用户交流‘为什么总刷到’并形成算法疲劳共识。",
    excerpt: "“有毒吧，我说怎么老是刷到”",
    evidence: "原微博已登录核验",
    status: "评论区复核",
    linkType: "微博直达",
    link: "https://weibo.com/7937908786/RbKur5mdh",
  },
  {
    id: "WB03",
    date: "08.03",
    platform: "微博",
    author: "@猫坤的饼巴",
    title: "‘追晚霞’内容被转写为惊吓式玩梗",
    direction: "讽刺传播",
    interactions: 21,
    likes: 8,
    comments: 12,
    favorites: 0,
    shares: 1,
    topic: "以夸张情绪和攻击设备的表达制造可复制笑点，表明歌曲二创已被外部用户当作负面模板使用。",
    excerpt: "“我被阴哭了……让你们追晚霞”",
    evidence: "原微博已登录核验",
    status: "普通观察",
    linkType: "微博直达",
    link: "https://weibo.com/8305215786/RbJJqoxum",
  },
  {
    id: "WB04",
    date: "07.31",
    platform: "微博",
    author: "@权时绥",
    title: "唱功否定叠加‘弹幕溺爱’质疑",
    direction: "严格负面",
    interactions: 14,
    likes: 6,
    comments: 8,
    favorites: 0,
    shares: 0,
    topic: "从‘难听’进一步质疑直播间评价真实性，把作品质量问题外推为粉丝群体失真与内部审美封闭。",
    excerpt: "“弹幕都是捧……分不清串还是真爱，太难听”",
    evidence: "原微博已登录核验",
    status: "普通观察",
    linkType: "微博直达",
    link: "https://weibo.com/6144292856/RbecY9JLF",
  },
  {
    id: "WB05",
    date: "08.04",
    platform: "微博",
    author: "@如果你欺负一只合鸟子",
    title: "高频推荐疲劳压缩为‘求放过’",
    direction: "严格负面",
    interactions: 11,
    likes: 3,
    comments: 8,
    favorites: 0,
    shares: 0,
    topic: "短句未展开事实，但反映品牌名本身正与内容打扰感绑定，是算法过曝阶段的典型厌烦信号。",
    excerpt: "“听潮阁求你放过我吧”",
    evidence: "原微博已登录核验",
    status: "普通观察",
    linkType: "微博直达",
    link: "https://weibo.com/7734039712/RbPrKoRLg",
  },
  {
    id: "WB06",
    date: "08.02",
    platform: "微博",
    author: "@Fiona1070",
    title: "从‘都在玩梗’转向真实粉丝污名",
    direction: "讽刺传播",
    interactions: 9,
    likes: 2,
    comments: 7,
    favorites: 0,
    shares: 0,
    topic: "把朋友真实收听行为当作反差笑料，说明负面模因开始从内容嘲讽延伸到受众身份羞耻。",
    excerpt: "“你们都在玩梗，只有我朋友真喜欢看”",
    evidence: "原微博已登录核验",
    status: "普通观察",
    linkType: "微博直达",
    link: "https://weibo.com/7455030536/RbzChkVJ3",
  },
  {
    id: "WB07",
    date: "08.03",
    platform: "微博",
    author: "@守护无底线零分梦",
    title: "‘难看 + 难听 + 总刷到’三因素合流",
    direction: "严格负面",
    interactions: 6,
    likes: 1,
    comments: 5,
    favorites: 0,
    shares: 0,
    topic: "外貌、唱功与推荐频次在同一条微博中合流，构成最容易被复述的品牌整体否定结构。",
    excerpt: "“打开抖音全是……好难看好难听”",
    evidence: "原微博已登录核验",
    status: "重点监测",
    linkType: "微博直达",
    link: "https://weibo.com/5041524005/RbGXQCgrG",
  },
  {
    id: "WB08",
    date: "08.03",
    platform: "微博",
    author: "@时昼_",
    title: "‘小心震荡’入侵感与唱功否定",
    direction: "严格负面",
    interactions: 5,
    likes: 2,
    comments: 3,
    favorites: 0,
    shares: 0,
    topic: "用‘入侵’描述连续多日的内容触达，显示单曲二创已从一次审美评价转为对信息流占领的反感。",
    excerpt: "“‘小心震荡’入侵好几天……怎么能唱得这么难听”",
    evidence: "原微博已登录核验",
    status: "重点监测",
    linkType: "微博直达",
    link: "https://weibo.com/7158739260/RbBTWxbNz",
  },
  {
    id: "WB09",
    date: "08.04",
    platform: "微博",
    author: "@纯白间隙",
    title: "邀请翻唱被反向用作‘更难听’测试",
    direction: "讽刺传播",
    interactions: 4,
    likes: 0,
    comments: 4,
    favorites: 0,
    shares: 0,
    topic: "受众主动点名歌曲，目的却是验证或加深‘原本难听、翻唱更难听’的预设，属于负面互动游戏化。",
    excerpt: "“想听听本来就很难听的歌更难听一点”",
    evidence: "原微博已登录核验",
    status: "普通观察",
    linkType: "微博直达",
    link: "https://weibo.com/7812538805/RbJZqARQI",
  },
  {
    id: "WB10",
    date: "07.30",
    platform: "微博",
    author: "@等待变成一棵小树",
    title: "强烈厌烦情绪与暴力化修辞",
    direction: "严格负面",
    interactions: 3,
    likes: 3,
    comments: 0,
    favorites: 0,
    shares: 0,
    topic: "虽互动低，但出现暴力化修辞和对特定声音的动物化描述；应留存而不公开对线。",
    excerpt: "“BGM出来……往下滑”“牦牛音”",
    evidence: "原微博已登录核验",
    status: "定点举报评估",
    linkType: "微博直达",
    link: "https://weibo.com/5615999196/Rb44fm1os",
  },
  {
    id: "WB11",
    date: "08.03",
    platform: "微博",
    author: "@泪吻萌",
    title: "品牌认知入口即‘难听’",
    direction: "严格负面",
    interactions: 3,
    likes: 1,
    comments: 2,
    favorites: 0,
    shares: 0,
    topic: "发帖者先询问品牌是什么，随即以难听完成定义，反映外部新受众的第一印象被负面二创占据。",
    excerpt: "“听潮阁是个啥呀？难听得钥匙”",
    evidence: "原微博已登录核验",
    status: "普通观察",
    linkType: "微博直达",
    link: "https://weibo.com/7892720488/RbJ1KweIm",
  },
  {
    id: "WB12",
    date: "08.04",
    platform: "微博",
    author: "@TF家族-刘00",
    title: "唱功否定升级为年龄、婚育与外貌想象",
    direction: "严格负面",
    interactions: 1,
    likes: 0,
    comments: 1,
    favorites: 0,
    shares: 0,
    topic: "从‘难听’外推到口罩后真人的年龄、婚育状态与形象，构成从作品批评向群体身份羞辱的升级。",
    excerpt: "“屏幕后是一群三四十戴口罩结婚带娃的奶爸”",
    evidence: "原微博已登录核验",
    status: "定点举报评估",
    linkType: "微博直达",
    link: "https://weibo.com/7477614744/RbKg7BP3l",
  },
  {
    id: "WB13",
    date: "08.03",
    platform: "微博",
    author: "@wiinnye_kki",
    title: "唱功批评上升为品牌退出诉求",
    direction: "严格负面",
    interactions: 1,
    likes: 1,
    comments: 0,
    favorites: 0,
    shares: 0,
    topic: "极低互动但措辞完成了从单曲评价到‘品牌不应继续存在’的外推，应作为毒性样本而非热度节点。",
    excerpt: "“咋还没倒闭，唱得一个比一个难听”",
    evidence: "原微博已登录核验",
    status: "留档观察",
    linkType: "微博直达",
    link: "https://weibo.com/5619759388/RbAY9q9j2",
  },
  {
    id: "WB14",
    date: "08.03",
    platform: "微博",
    author: "@我们会在这里长命百岁的",
    title: "《大战比伯》低音与修音讽刺",
    direction: "严格负面",
    interactions: 0,
    likes: 0,
    comments: 0,
    favorites: 0,
    shares: 0,
    topic: "用低音、动物化声线和修音强度证明‘专业能力不足’，与抖音主叙事高度同构。",
    excerpt: "“老牛音……修音师燃成舍利子”",
    evidence: "原微博已登录核验；页面未见互动数值",
    status: "留档观察",
    linkType: "微博直达",
    link: "https://weibo.com/7940909956/RbHvyFnAH",
  },
  {
    id: "WB15",
    date: "08.03",
    platform: "微博",
    author: "@酥酥香蕉派",
    title: "《BVB》翻唱简短唱功否定",
    direction: "严格负面",
    interactions: 0,
    likes: 0,
    comments: 0,
    favorites: 0,
    shares: 0,
    topic: "低互动短句，但进一步证明同一歌曲二创在微博出现多点独立负面复述。",
    excerpt: "“听潮阁唱的BVB难听死了”",
    evidence: "原微博已登录核验；页面未见互动数值",
    status: "留档观察",
    linkType: "微博直达",
    link: "https://weibo.com/7843040110/RbFj7z2Gw",
  },
].sort((a, b) => b.interactions - a.interactions);

const platformPalette = {
  "抖音": "#58d6c4",
  "小红书": "#ff716b",
  "微博": "#f3b85d",
};

const bubbleIssueById = {
  W04: "讽刺模因",
  W12: "外貌体型",
  W11: "外貌体型",
  W09: "外貌体型",
  W08: "唱功审美",
  W10: "外貌体型",
  W01: "组织治理",
  R02: "原创权利",
  R01: "外貌体型",
  R30: "未成年人保护",
  R31: "组织治理",
  R32: "组织治理",
  R33: "组织治理",
  R34: "组织治理",
  R35: "未成年人保护",
  R36: "外貌体型",
  R37: "外貌体型",
  R38: "讽刺模因",
  R39: "讽刺模因",
  R40: "外貌体型",
  R41: "外貌体型",
  R42: "外貌体型",
  R43: "外貌体型",
  R44: "外貌体型",
  R45: "组织治理",
  R46: "组织治理",
  R47: "未成年人保护",
  R48: "未成年人保护",
  R49: "未成年人保护",
  R50: "组织治理",
  R51: "未成年人保护",
  R52: "组织治理",
  R53: "外貌体型",
  R54: "原创权利",
  R55: "组织治理",
  R56: "原创权利",
  R57: "原创权利",
  R58: "原创权利",
  R59: "唱功审美",
  R60: "讽刺模因",
  R61: "原创权利",
  R62: "讽刺模因",
  R63: "唱功审美",
  XHS01: "外貌体型",
  XHS02: "组织治理",
  XHS03: "外貌体型",
  XHS04: "原创权利",
  XHS05: "原创权利",
  XHS06: "组织治理",
  WB01: "唱功审美",
  WB02: "讽刺模因",
  WB03: "讽刺模因",
  WB04: "唱功审美",
  WB05: "讽刺模因",
  WB06: "讽刺模因",
  WB07: "外貌体型",
  WB08: "唱功审美",
  WB09: "唱功审美",
  WB10: "唱功审美",
  WB11: "唱功审美",
  WB12: "外貌体型",
  WB13: "组织治理",
  WB14: "唱功审美",
  WB15: "唱功审美",
};

const currentBubbleTicks = [30, 31, 32, 33, 34, 35, 36].map((dayOffset) => Date.UTC(2026, 6, dayOffset));
const allBubbleTicks = [
  Date.UTC(2026, 5, 11),
  Date.UTC(2026, 6, 27),
  Date.UTC(2026, 7, 1),
  Date.UTC(2026, 7, 5),
];
const maxCommentCount = Math.max(...directEvidenceLedger.map((item) => item.comments), 1);
const bubbleImpactDomain = [0.1, 3000000];

const crossPlatformPosts = directEvidenceLedger.map((item, index) => {
  const [month, day] = item.date.split(".").map(Number);
  const dateValue = Date.UTC(2026, month - 1, day);
  const commentScale = Math.log10(item.comments + 1) / Math.log10(maxCommentCount + 1);
  return {
    ...item,
    rank: index + 1,
    dateValue,
    plotDateValue: dateValue,
    impactValue: Math.max(item.interactions, 1),
    commentRadius: 4.5 + commentScale * 18.5,
    issueGroup: bubbleIssueById[item.id] || "组织治理",
  };
});

function packBubbleNodes(posts, xDomain, chartSize) {
  if (!posts.length) return posts;
  const plotWidth = Math.max(320, chartSize.width - 118);
  const plotHeight = Math.max(250, chartSize.height - 92);
  const [xMin, xMax] = xDomain;
  const logMin = Math.log10(bubbleImpactDomain[0]);
  const logMax = Math.log10(bubbleImpactDomain[1]);
  const anchors = posts.map((item, originalIndex) => ({
    item,
    originalIndex,
    radius: item.commentRadius,
    anchorX: (item.plotDateValue - xMin) / (xMax - xMin) * plotWidth,
    anchorY: plotHeight - (Math.log10(item.impactValue) - logMin) / (logMax - logMin) * plotHeight,
  }));
  const placementOrder = [...anchors].sort((a, b) => b.radius - a.radius || a.originalIndex - b.originalIndex);
  const placed = [];
  const offsets = new Map();
  const angles = [-90, 90, -55, 55, -125, 125, -25, 25, -155, 155, 0, 180];

  placementOrder.forEach((node) => {
    let chosen = null;
    for (let distance = 0; distance <= 176 && !chosen; distance += distance === 0 ? 12 : 8) {
      const candidateAngles = distance === 0 ? [0] : angles;
      for (const angle of candidateAngles) {
        const radians = angle * Math.PI / 180;
        const candidateX = Math.min(plotWidth - node.radius - 3, Math.max(node.radius + 3, node.anchorX + Math.cos(radians) * distance));
        const candidateY = Math.min(plotHeight - node.radius - 3, Math.max(node.radius + 3, node.anchorY + Math.sin(radians) * distance));
        const clear = placed.every((other) => {
          const dx = candidateX - other.x;
          const dy = candidateY - other.y;
          return Math.sqrt(dx * dx + dy * dy) >= node.radius + other.radius + 4;
        });
        if (clear) {
          chosen = { x: candidateX, y: candidateY };
          break;
        }
      }
    }
    if (!chosen) chosen = { x: node.anchorX, y: node.anchorY };
    placed.push({ ...chosen, radius: node.radius });
    offsets.set(node.item.id, { swarmX: chosen.x - node.anchorX, swarmY: chosen.y - node.anchorY });
  });

  return posts.map((item) => ({ ...item, ...(offsets.get(item.id) || { swarmX: 0, swarmY: 0 }) }));
}

const venueMatrix = [
  {
    venue: "群星之约",
    exposure: "高",
    evidence: "官方无畏契约手势舞相关搜索展示约33.3万；gentleman官方作品约2.4万；“调色盘”质疑帖页面展示8,393。",
    risk: "“二创失败/难听”已与“疑似模仿素人作品”合并。若权利证据缺失，争议会从审美问题升级为职业伦理与公司审核问题。",
    now: "立即核对gentleman相关首发、分镜、动作、工程文件和素材来源；在事实闭环前停止争议作品新增投流。",
    prevent: "发布前做创意来源登记、相似度红队、权利人沟通与授权/致谢留痕。",
    tone: "critical",
  },
  {
    venue: "礼厅",
    exposure: "最高保护",
    evidence: "礼厅参与无畏契约/迷核二创后遭外部攻击；随后出现“礼厅能干就干”“贵公司效率低”“礼厅对得起崔十八吗”等投诉。8月4日“礼物/辜负真心”节点获赞8,486、总互动9,779。",
    thesis: "闭环判断：二创失配引来外部攻击 → 攻击外溢至崔十八、小十八 → 团队维护与回执未能及时被粉丝看见 → 核心粉丝以“礼厅是送给父子的礼物”主张保护义务 → 反黑转为对礼厅和公司的公开维权。",
    risk: "这里已不只是未成年人被攻击，而是核心利益相关方的心理契约破裂。粉丝把礼厅理解为崔十八父子的共同体与情感资产，因此内容团队的响应延迟会被体验成“享受父子流量、却未履行保护责任”。",
    now: "对小十八相关攻击最高级取证与定点举报；由单一事件负责人向崔十八团队、家属和粉丝代表提供受理时间、已完成动作与下一更新时间；品牌统一说明保护原则，各主播不单独对线。",
    prevent: "争议二创上线前建立主播/家属影响评估；未成年人内容与争议流量隔离；同时建立粉丝投诉SLA、事件进度回执和厅—公司升级通道，避免粉丝再次替代正式治理。",
    tone: "watch",
  },
  {
    venue: "品牌总盘",
    exposure: "高",
    evidence: "外貌体型、皮套真人、唱功和原创质疑已从单帖并轨到品牌词搜索。",
    risk: "若各厅各自回应，容易产生标准不一致、选择性处置与组织失控的新论点。",
    now: "由品牌统一事实台账与口径；各厅只执行，不自行定性或跨帖对线。",
    prevent: "形成二创权利清单、评论区网暴SOP、露脸/皮套内容边界和厅级审批记录。",
    tone: "amplify",
  },
];

const outsideInLayers = [
  {
    order: "01 · 外部语境",
    title: "玩梗与黑话市场",
    signal: "“小心震荡、爆猪、猪男、养猪场”；“谁都能赚钱”待跨平台复核",
    insight: "外部受众并不需要了解语音厅，只需识别一个可嘲笑的符号就能参与。黑话把复杂争议压缩成可复制、可检索、可跨主播套用的标签。",
    risk: "品牌词被黑话占位后，任何新露脸、手势舞或唱歌片段都可能成为旧标签的再激活素材。",
  },
  {
    order: "02 · 内容产品",
    title: "二创的符号失配",
    signal: "高燃包装 × 唱功/动作完成度 × 模板同质化",
    insight: "无畏契约不是问题本身，而是一次高可见的“二创失配”：作品借用高燃游戏/手势符号，却被部分圈外受众解读为表演完成度不足、唱法不适配。",
    risk: "当多个厅同步复制同一模板，单条作品的失败会被认知成品牌生产能力问题。",
  },
  {
    order: "03 · 关系网络",
    title: "“礼物”叙事与心理契约",
    signal: "礼厅—崔十八—小十八—粉丝共同体",
    insight: "语音厅售卖的不只是歌曲，也包含稳定陪伴、身份认同与共同体归属。“礼厅是送给父子的礼物”这一粉丝侧表达，把厅从业务单元转换成应当保护主播及家人的情感共同体；原始发言归属尚待核，但它已经实际影响粉丝的责任期待。",
    risk: "当外部攻击发生而正式回执迟缓，粉丝会把沉默理解为心理契约违约，并从反黑者转为公开投诉者；保护劳动越被外包，内部信任损耗越快。",
  },
  {
    order: "04 · 组织治理",
    title: "分布式矩阵的责任真空",
    signal: "多厅共创 × 多主播受损 × 公司回应延迟",
    insight: "厅是内容单元，公司才是风险责任单元。若各厅分别回应，外界看到的是标准不一；若公司沉默，粉丝会把伤害归因于“不作为”。",
    risk: "议题一旦触及未成年人或原创权利，舆情会从审美自由切换为企业责任，容错率骤降。",
  },
];

const causalChain = [
  { step: "触发点", title: "多厅二创同构失配", body: "高燃包装与唱法、动作、视觉完成度出现圈外预期落差。" },
  { step: "外部放大", title: "黑话与AI模因复刻", body: "“难听/爆猪/小心震荡”成为无需理解厅内关系的传播单位。" },
  { step: "伤害外溢", title: "从作品到父子", body: "批评继续指向主播外貌、家属与小十八，伦理风险骤升。" },
  { step: "治理断点", title: "处置存在，回执不可见", body: "粉丝无法确认谁在负责、做了什么、何时更新，维护责任被感知为真空。" },
  { step: "内部反噬", title: "“礼物”契约转为维权", body: "核心粉丝以贡献、陪伴和共同体承诺对账，反黑转为对礼厅与公司的公开投诉。" },
  { step: "长期结果", title: "品牌信任与合法性缺口", body: "外界质疑内容能力，内部质疑权利意识、保护效率与价值交换公平。" },
];

const deepInsights = [
  {
    title: "核心矛盾不是“有人不喜欢”",
    body: "审美分歧不可消灭。真正可治理的是：听潮阁将高燃、帅气、专业作为品牌承诺后，内容完成度与权利流程是否足以支撑这个承诺。争议来自“承诺—交付”的落差，而不是单条差评。",
    implication: "修复重点应从反驳审美，转向提高内容兑现度与证据可追溯性。",
  },
  {
    title: "粉丝既是资产，也是治理传感器",
    body: "粉丝最早识别伤害、保存证据并组织反黑，但当正式渠道没有SLA，粉丝会用公开对线争取注意力，反而帮助原帖获得算法信号。",
    implication: "建立可见的反馈入口和回执时钟，把粉丝从“影子公关”转为“风险上报者”。",
  },
  {
    title: "“礼物”不是一句煽情话，而是责任预期",
    body: "粉丝二创把礼厅描述为送给崔十八、小十八的“礼物”；其是否确为年总原话仍待原始切片核验，但这不影响它已经成为粉丝共同理解。它隐含一份心理契约：父子为礼厅带来内容、情感与破圈流量，组织则应在遭受攻击时提供及时、可见、可信的保护。",
    implication: "不要争论礼厅究竟“属于谁”；应回应契约背后的可管理诉求——谁负责、何时受理、做了什么、下一次何时更新。",
  },
  {
    title: "未成年人是舆情的伦理断点",
    body: "小十八被带入后，事件性质从作品争议改变为未成年人保护问题。此时继续用“玩梗”“黑红也是红”理解，会放大企业失责观感。",
    implication: "涉及未成年人应自动进入最高保护级：减少再传播、快速取证举报、家属授权与法务协同。",
  },
  {
    title: "多厅同构内容会产生系统性共振",
    body: "群星之约与礼厅共同参与同一类二创，使受众更容易把单点失败理解为统一策划和组织能力问题；同构内容越多，负面外推越快。",
    implication: "厅级内容应差异化，不再以同一模板、同一话术、同一发布时间密集铺量。",
  },
  {
    title: "高语境社群撞上低语境广场",
    body: "厅内受众理解主播关系、角色设定和共同梗，圈外推荐流只看到动作、唱法、皮套与商业化结果。当解释成本高于嘲讽成本，算法会优先奖励最短、最刺激的黑话。",
    implication: "重要二创上线前增加“圈外盲测”：不提供主播背景，验证陌生受众是否仍能理解并认可作品。",
  },
  {
    title: "颜值羞辱叠加了收益正当性冲突",
    body: "“猪男、肥胖、丑”等是显性攻击；其深层往往把外貌落差与“凭什么能赚到钱”绑定。它表达的是部分圈外受众对虚拟形象、陪伴付费和真实劳动价值的不理解，而不只是审美偏好。",
    implication: "不要用颜值证明反击羞辱；应通过稳定唱功、真实服务过程与职业标准，让收入重新与可见能力绑定。",
  },
  {
    title: "微博不是主策源地，而是情绪压缩器",
    body: "本轮微博可核样本的绝对互动不高，但表达高度趋同：抖音里需要视频语境才能成立的争议，被压缩成“难听、老牛音、总刷到、求放过”等一句话判断。短句复制成本更低，也更容易进入搜索联想和跨圈层搬运。",
    implication: "监测不能只看单帖互动；还要看相同短句的独立发帖数、转发占比和是否开始脱离原作品传播。",
  },
];

const methodStack = [
  {
    name: "议题注意力周期",
    question: "热度在哪一阶段？",
    use: "识别首峰、回落、弱反弹与潜在第二峰，区分总量消退和议题迁移。",
    output: "阶段判断 + 复燃先行指标",
  },
  {
    name: "框架迁移编码",
    question: "公众在讨论什么？",
    use: "将发文与核心评论编码为唱功、体型、皮套、权利、热梗、治理、未成年人七类。",
    output: "6日多论点代理指数",
  },
  {
    name: "Bow-tie 风险工程",
    question: "哪里能切断升级？",
    use: "把触发点、传播器、伤害升级、责任归因与长期后果放进一条因果链。",
    output: "预防控制 + 缓解控制",
  },
  {
    name: "风险社会放大框架",
    question: "谁在放大风险？",
    use: "观察算法推荐、黑话复刻、粉丝对冲、跨厅搬运与家属暴露形成的反馈回路。",
    output: "扩散杠杆 + 应降噪节点",
  },
  {
    name: "因果分层分析",
    question: "表象下面是什么？",
    use: "从单帖事件下钻到内容系统、商业激励、陪伴关系与行业合法性叙事。",
    output: "从删帖到制度修复的路径",
  },
  {
    name: "情景敏感性分析",
    question: "曝光可能有多大？",
    use: "改变互动率、讽刺传播占比与跨平台搬运强度，给出区间而非伪精确播放量。",
    output: "保守 / 中性 / 压力三情景",
  },
];

const repairPath = [
  {
    horizon: "T+0—24h",
    title: "保护与止损",
    owner: "品牌舆情 × 法务 × 礼厅",
    moves: ["小十八及家属相关攻击进入最高级证据保全与定点举报", "建立统一事件ID，避免各厅重复或冲突处置", "对争议作品暂停新增投流，不急于删除或公开定性"],
    success: "未成年人攻击新增速度下降；粉丝收到明确回执。",
  },
  {
    horizon: "T+24—72h",
    title: "事实闭环",
    owner: "群星之约 × 内容中心 × 法务",
    moves: ["调取gentleman相关首发、分镜、工程文件、动作与素材来源", "完成相似点矩阵，区分公共模板、合理借鉴与需授权部分", "输出可公开的事实摘要或纠正动作"],
    success: "权利争议从情绪对抗转为可验证事实。",
  },
  {
    horizon: "T+3—14d",
    title: "内容修复",
    owner: "内容中心 × 各厅主理人",
    moves: ["停止批量复制同构手势舞，改做差异化现场/清唱内容", "用盲听评审校准唱法与曲目适配", "对外只强调作品信息、创意来源与反网暴边界"],
    success: "品牌词搜索中高质量作品占比回升，黑话复刻增速转负。",
  },
  {
    horizon: "T+14—60d",
    title: "制度化修复",
    owner: "公司管理层",
    moves: ["上线二创来源登记、相似度红队和未成年人保护门禁", "建立粉丝投诉SLA与跨厅事件指挥机制", "以月度复盘追踪问题迁移、复燃率和响应时延"],
    success: "相同故障不再跨厅重复；响应时延成为可管理指标。",
  },
];

const decisionTriggers = [
  { level: "L1", name: "普通观察", rule: "24h互动 <500，未跨平台，无未成年人/隐私/权利指控", action: "留档 + 每12h复核，不官方回应" },
  { level: "L2", name: "评论维护", rule: "出现粉丝对冲或事实混淆，但分享增速低", action: "1—2条事实说明 + 劝阻集中刷评" },
  { level: "L3", name: "专项处置", rule: "24h互动 ≥500、跨账号复刻或原创/公司责任框架出现", action: "6h内事实核验 + 停止投流 + 定点举报" },
  { level: "L4", name: "最高保护", rule: "未成年人、隐私、人肉、威胁或可证明不实的严重指控", action: "立即证据保全 + 平台举报 + 法务评估 + 统一回执" },
];

const decisionSummary = [
  { label: "重点处置", count: 3, ids: "01 · 04 · 12", tone: "critical", note: "事实高敏或高分享主节点" },
  { label: "选择性举报", count: 5, ids: "01 · 09 · 10 · 11 · 12", tone: "report", note: "仅报侵权/网暴具体内容" },
  { label: "评论维护", count: 3, ids: "02 · 10 · 16", tone: "maintain", note: "克制回应，防止集中刷评" },
  { label: "观察", count: 5, ids: "04 · 08 · 09 · 11 · 14", tone: "observe", note: "看增速、复刻与旧帖复燃" },
  { label: "正向放大", count: 7, ids: "02 · 03 · 05 · 06 · 07 · 13 · 15", tone: "amplify", note: "用内容承接搜索与推荐" },
];

const scenarios = {
  conservative: {
    label: "保守",
    current: 1210,
    range: "约 1,210 万",
    note: "仅计算严格负面内容",
    data: [
      { label: "当前", value: 1210 },
      { label: "24h", value: 1370 },
      { label: "72h", value: 1610 },
      { label: "7d", value: 2050 },
    ],
  },
  central: {
    label: "中性",
    current: 2140,
    range: "约 2,140 万",
    note: "严格负面 + 讽刺传播 + 明确治理质疑",
    data: [
      { label: "当前", value: 2140 },
      { label: "24h", value: 2420 },
      { label: "72h", value: 2820 },
      { label: "7d", value: 3650 },
    ],
  },
  pressure: {
    label: "压力",
    current: 5700,
    range: "约 5,700 万",
    note: "低互动率、强分享与跨平台搬运情形",
    data: [
      { label: "当前", value: 5700 },
      { label: "24h", value: 6600 },
      { label: "72h", value: 8000 },
      { label: "7d", value: 11000 },
    ],
  },
};

const riskCards = [
  {
    key: "rights",
    title: "原创与权利质疑",
    level: "高",
    icon: WarningTriangle,
    tone: "coral",
    body: "“尊重原创”“疑似模仿素人作品”等话术正在抬头。未核验前必须写作外部质疑，先查首发、分镜、素材与授权链。",
  },
  {
    key: "stigma",
    title: "外貌与体型羞辱",
    level: "高",
    icon: Community,
    tone: "amber",
    body: "“胖子、猪、又胖又锉”等标签从个人评价升级为主播群体污名，已成为8月3—4日最强论调之一。",
  },
  {
    key: "meme",
    title: "外部热梗借势",
    level: "中高",
    icon: ShareAndroid,
    tone: "blue",
    body: "无畏契约手势舞外部头部样本点赞可达数十万；这不是听潮阁曝光，但显著降低了复刻与跨圈扩散门槛。",
  },
  {
    key: "governance",
    title: "厅别治理归因",
    level: "中高",
    icon: ShieldCheck,
    tone: "violet",
    body: "群星之约、礼等厅别被分别带入讨论后，零散吐槽正被归纳成“内容同质、审核失灵、保护迟缓”的组织性叙事；礼厅粉丝又以“礼物”框架放大了失约感。",
  },
];

const commentThemes = [
  {
    id: "scene",
    label: "场景化嘲讽",
    likes: "约 3.3 万赞",
    quote: "好想当网约车司机放给乘客听",
    source: "#12 审美积累中 / #04 网约车场景",
    title: "高传播模板：声音质疑被改造成可复刻场景",
    body: "它不需要受众了解原事件，只要复制“乘客被迫听歌”的情境就能完成传播，因此分享效率高于一般文字吐槽。",
    handling: "不下场争辩；追踪同文案、同音频复刻，出现人身攻击时只举报具体评论。",
  },
  {
    id: "identity",
    label: "圈层类比",
    likes: "约 2.1 万赞",
    quote: "梦女前身是德云女孩",
    source: "#11 6月旧帖高赞评论",
    title: "圈层标签把个体审美争议扩大为群体画像",
    body: "类比降低理解门槛，让听潮阁被直接并入既有饭圈刻板印象，后续露脸内容容易继续套用。",
    handling: "普通类比以观察为主；若升级为群体侮辱、性别羞辱或人肉，再按具体评论举报。",
  },
  {
    id: "appearance",
    label: "群体污名",
    likes: "723 赞样本",
    quote: "听潮阁前身是不是养猪场",
    source: "#09 群体羞辱旧帖",
    title: "外貌攻击已由个人评价升级为群体污名",
    body: "“养猪场”“锁妖塔”等黑称可跨主播复用，风险不在于审美意见，而在于持续性群体羞辱和主播权益损害。",
    handling: "保全评论与点赞量，按网络暴力/侮辱谩骂定点举报；内部表述避免受害者归责。",
  },
  {
    id: "counter",
    label: "粉丝对冲",
    likes: "112 赞样本",
    quote: "感谢老师宣传",
    source: "#10 到底在追什么",
    title: "粉丝反讽能保护情绪，也会延长帖子生命周期",
    body: "集中回复会增加评论深度、停留和二次围观，短期看似对冲，算法层面却可能为原帖补充推荐信号。",
    handling: "只保留1—2条克制边界说明，停止“感谢流量”式集中刷屏，不跨帖@人。",
  },
  {
    id: "spillover",
    label: "跨议题劫持",
    likes: "3,594 赞",
    quote: "可惜不是男的",
    source: "#16 臭程程 / #01 高敏指控帖",
    title: "旺仔小乔性别梗正在劫持听潮阁议题",
    body: "话术把另一热点带入听潮阁，容易进一步联想到“男性主播受到宽容”或“处置标准不一致”。",
    handling: "不参与性别对立；内部核对一致处置标准，评论区只处理侮辱、骚扰和隐私内容。",
  },
  {
    id: "positive",
    label: "正向承接",
    likes: "4,943 赞",
    quote: "这个建模进听潮阁属于炸鱼了",
    source: "#16 臭程程 20260730",
    title: "同一评论区仍存在强正向评价承接",
    body: "颜值/模型夸赞与性别梗并存，说明受众并非单向排斥，内容质量仍能改变讨论方向。",
    handling: "可自然点赞或置顶作品向评价，但不要借夸赞踩其他主播，也不要回应性别梗。",
  },
  {
    id: "originality",
    label: "权利质疑",
    likes: "赞212 / 转223",
    quote: "能不能尊重原创，你们唱的真的很难听",
    source: "R02 @Morilik · 07.30",
    title: "“难听”正在与“原创”合并为更高风险指控",
    body: "前半句属于可核验的权利主张，后半句属于审美评价。处置时必须拆开：审美不回应，原创线索查首发、工程文件、分镜与授权。",
    handling: "先内部核验，必要时暂缓争议作品继续投流；未闭环前不用“纯属造谣”或“抄袭”定性。",
  },
  {
    id: "aiavatar",
    label: "AI皮套 / 线下",
    likes: "页面展示260",
    quote: "AI生成的皮套……线下我更不行了",
    source: "R05 @哦（接代打版） · 08.04",
    title: "皮套讨论已从审美延伸到“虚拟包装与真人落差”",
    body: "该表述把技术工具、口罩、线下外貌与性别梗压缩在一条内容中，具备跨议题劫持能力，但目前量级仍低。",
    handling: "不解释主播长相、不做身材或颜值整改；评论区只处理持续侮辱、骚扰和隐私信息。",
  },
  {
    id: "pigprice",
    label: "体型黑称",
    likes: "页面展示574",
    quote: "这个听潮阁持续的哄抬猪价呀",
    source: "R06 @小优（回归） · 07.30",
    title: "黑称压缩了传播成本，容易跨主播重复使用",
    body: "这种话术不再评价具体作品，而是把体型标签直接绑定品牌。随着露脸、线下和二创内容增加，旧黑称更容易复燃。",
    handling: "保存正文、评论和传播快照；对明确指向个人或群体的持续侮辱定点举报，不组织粉丝反骂。",
  },
  {
    id: "gentleman",
    label: "调色盘质疑",
    likes: "页面展示8,393",
    quote: "语音厅也得做调色盘嘛",
    source: "R17 @吹走葡萄 · 08.01",
    title: "群星之约争议已从完成度滑向原创权利",
    body: "该帖与gentleman作品对比传播，互动量显著高于其他权利质疑。这里的关键不是先判断抄袭，而是验证创意来源、分镜/动作重合与权利沟通是否存在。",
    handling: "建立相似点矩阵和时间证据链；对方若为可识别原创者，优先私下沟通并保留授权/致谢/修改方案。",
  },
  {
    id: "minor",
    label: "未成年人网暴",
    likes: "页面展示1.3万",
    quote: "从一开始玩梗……最后还上升到小孩子了？",
    source: "R27 @h. · 08.03",
    title: "事件的伦理边界已被突破，风险等级必须上调",
    body: "玩梗从作品、主播继续外溢到小十八，说明攻击对象不再受原事件边界约束。对未成年人的保护优先于品牌反击、流量判断和粉丝情绪管理。",
    handling: "最高级证据保全与定点举报；减少二次转述攻击原文；给家属和粉丝明确回执，由品牌统一承接。",
  },
  {
    id: "inaction",
    label: "不作为质疑",
    likes: "页面展示428",
    quote: "贵公司的效率这么低的吗？",
    source: "R24 @扶摇… · 08.04",
    title: "粉丝抗议开始把伤害归因于公司响应时延",
    body: "当粉丝看不到取证、举报或反馈进度，会认为公司将保护责任外包给粉丝。这是从外部网暴转为内部信任损耗的关键拐点。",
    handling: "不必公开全部处置细节，但要提供受理时间、责任人、下一更新时间和已完成动作，形成可见SLA。",
  },
  {
    id: "giftcontract",
    label: "礼物 / 心理契约",
    likes: "赞8,486 / 总互动9,779",
    quote: "礼厅是送给崔十八、小十八的礼物",
    source: "R49 @蒜蒜不吃蒜 · 08.04",
    title: "粉丝维权不是突然倒戈，而是保护期待落空后的内部反噬",
    body: "这类二创先以“礼物”确认礼厅与父子的情感绑定，再以“辜负真心”质疑团队维护。原始发言是否来自年总仍待切片核验，但粉丝已经用它完成责任归因：父子贡献内容与流量，礼厅和公司应提供及时保护。",
    handling: "由品牌/礼厅给出可见处置回执，不围绕“礼物是谁说的”公开争辩；把受理时点、责任人、已完成动作和下一更新时间说清楚。",
  },
  {
    id: "boundary",
    label: "批评/网暴边界",
    likes: "页面展示701",
    quote: "难听是一回事，刷屏带节奏骂粉丝是另一回事",
    source: "R20 @观鱼 · 07.26",
    title: "评论区已有可被多数人接受的边界共识",
    body: "该表述区分了审美批评与持续骚扰，有利于避免把所有负面声音都定义为黑粉，也为平台举报和公开口径提供更可信的原则。",
    handling: "统一使用“尊重作品评价，反对刷屏、人身攻击、家属与未成年人伤害”的边界语言。",
  },
];

const actions = [
  { time: "0—6 小时", title: "证据分层 + 保护回执", body: "保存重点帖、热评、作者回复和转链；把审美、网暴、权利质疑、组织质疑分别编号，并向主播/家属及粉丝投诉方回告责任人和下一更新时间。", status: "关键窗口" },
  { time: "6—24 小时", title: "权利与事实核验", body: "业务、厅管、法务共同核对首发时间、分镜、工程文件、授权/致谢记录及姜添等高敏线索。", status: "控制窗口" },
  { time: "24—72 小时", title: "分层处置", body: "外貌侮辱定点举报；一般吐槽观察；高风险权利争议先暂停扩散；优质现场内容承接搜索。", status: "修复窗口" },
  { time: "7—30 天", title: "机制闭环", body: "建立厅级二创审核、灵感标注、素材授权登记、网暴SOP和跨厅一致处置标准。", status: "长期窗口" },
];

const directionSummary = [
  { name: "正向/保护", value: 49, color: "#2f80ff" },
  { name: "负面/讽刺", value: 35, color: "#ff775d" },
  { name: "外围/混合", value: 16, color: "#7d8a98" },
];

const impactRows = [
  { name: "正向二创", exposure: 2950, interactions: 1219 },
  { name: "负面/讽刺", exposure: 2140, interactions: 911 },
  { name: "外围/混合", exposure: 948, interactions: 449 },
  { name: "保护内容", exposure: 22, interactions: 20 },
];

function formatMetric(value) {
  if (value >= 10000) return `${(value / 10000).toFixed(value >= 100000 ? 1 : 2).replace(/\.0$/, "")}万`;
  return new Intl.NumberFormat("zh-CN").format(value);
}

function FrostTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip">
      <span>{label}</span>
      <strong>{formatMetric(payload[0].value * 10000)}</strong>
    </div>
  );
}

function HeatTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  const item = payload.find((entry) => entry.value != null);
  if (!item) return null;
  return (
    <div className="chart-tooltip">
      <span>{label} · {item.dataKey === "forecast" ? "趋势预测" : "综合代理"}</span>
      <strong>热度指数 {item.value}/100</strong>
    </div>
  );
}

function ArgumentTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip argument-tooltip">
      <span>{label} · 样本论调代理指数</span>
      {payload
        .filter((entry) => entry.value != null)
        .sort((a, b) => b.value - a.value)
        .map((entry) => (
          <div key={entry.dataKey}>
            <i style={{ background: entry.color }} />
            <em>{trendSeries.find((item) => item.key === entry.dataKey)?.label}</em>
            <strong>{entry.value}</strong>
          </div>
        ))}
    </div>
  );
}

function CrossPlatformTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const item = payload[0]?.payload;
  if (!item) return null;
  return (
    <div className="chart-tooltip bubble-tooltip">
      <span><i style={{ background: platformPalette[item.platform] }} />{item.platform} · 2026.{item.date} · #{String(item.rank).padStart(2, "0")}</span>
      <strong>{item.title}</strong>
      <div className="bubble-tooltip-metrics">
        <div><em>公开互动</em><b>{formatMetric(item.interactions)}</b></div>
        <div><em>评论</em><b>{formatMetric(item.comments)}</b></div>
        <div><em>议题</em><b>{item.issueGroup}</b></div>
      </div>
      <small>{item.author} · 已核具体负面原帖 · 点击直达</small>
    </div>
  );
}

function LinkedBubble({ cx, cy, payload }) {
  const radius = payload.commentRadius;
  const color = platformPalette[payload.platform];
  const nodeX = cx + (payload.swarmX || 0);
  const nodeY = cy + (payload.swarmY || 0);
  const displaced = Boolean(payload.swarmX || payload.swarmY);
  const openPost = () => window.open(payload.link, "_blank", "noopener,noreferrer");
  return (
    <g
      className="linked-bubble"
      role="link"
      tabIndex="0"
      aria-label={`${payload.platform} ${payload.title}，总互动${formatMetric(payload.interactions)}，打开原帖`}
      onClick={openPost}
      onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") openPost(); }}
    >
      {displaced && <line className="bubble-connector" x1={cx} y1={cy} x2={nodeX} y2={nodeY} stroke={color} />}
      {displaced && <circle className="bubble-anchor" cx={cx} cy={cy} r={2.2} fill={color} />}
      <circle className="bubble-node" cx={nodeX} cy={nodeY} r={radius} fill={color} fillOpacity={0.72} stroke={color} strokeOpacity={1} strokeWidth={1.2} />
    </g>
  );
}

export function App() {
  const [scenarioKey, setScenarioKey] = useState("central");
  const [themeId, setThemeId] = useState("scene");
  const [workFilter, setWorkFilter] = useState("全部");
  const [selectedWorkId, setSelectedWorkId] = useState(12);
  const [bubblePlatform, setBubblePlatform] = useState("全部");
  const [bubbleWindow, setBubbleWindow] = useState("全部样本");
  const [visibleTrendKeys, setVisibleTrendKeys] = useState(() => trendSeries.map((item) => item.key));
  const [trendSelectionMode, setTrendSelectionMode] = useState("toggle");
  const [methodOpen, setMethodOpen] = useState(false);
  const bubbleChartRef = useRef(null);
  const [bubbleChartSize, setBubbleChartSize] = useState({ width: 1120, height: 520 });
  const scenario = scenarios[scenarioKey];
  const selectedTheme = commentThemes.find((theme) => theme.id === themeId);
  const selectedWork = works.find((work) => work.id === selectedWorkId);

  const visibleWorks = useMemo(() => {
    if (workFilter === "全部") return works;
    return works.filter((work) => work.actionTags.includes(workFilter));
  }, [workFilter]);

  const visibleBubblePosts = useMemo(() => {
    const windowStart = Date.UTC(2026, 6, 30);
    return crossPlatformPosts.filter((item) => {
      const platformMatch = bubblePlatform === "全部" || item.platform === bubblePlatform;
      const windowMatch = bubbleWindow === "全部样本" || item.dateValue >= windowStart;
      return platformMatch && windowMatch;
    });
  }, [bubblePlatform, bubbleWindow]);

  const bubbleDomain = useMemo(() => {
    if (bubbleWindow === "本轮窗口") return [Date.UTC(2026, 6, 29, 6), Date.UTC(2026, 7, 5, 18)];
    if (!visibleBubblePosts.length) return [Date.UTC(2026, 6, 30), Date.UTC(2026, 7, 5)];
    const values = visibleBubblePosts.map((item) => item.plotDateValue);
    const padding = 4 * 24 * 60 * 60 * 1000;
    return [Math.min(...values) - padding, Math.max(...values) + padding];
  }, [bubbleWindow, visibleBubblePosts]);

  useEffect(() => {
    const chart = bubbleChartRef.current;
    if (!chart) return undefined;
    const updateSize = () => {
      const next = { width: chart.clientWidth, height: chart.clientHeight };
      setBubbleChartSize((current) => current.width === next.width && current.height === next.height ? current : next);
    };
    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(chart);
    return () => observer.disconnect();
  }, []);

  const packedBubblePosts = useMemo(
    () => packBubbleNodes(visibleBubblePosts, bubbleDomain, bubbleChartSize),
    [visibleBubblePosts, bubbleDomain, bubbleChartSize],
  );

  const bubbleTotals = useMemo(() => visibleBubblePosts.reduce((totals, item) => ({
    interactions: totals.interactions + item.interactions,
    comments: totals.comments + item.comments,
  }), { interactions: 0, comments: 0 }), [visibleBubblePosts]);

  const activeTrendSeries = trendSeries.filter((item) => visibleTrendKeys.includes(item.key));
  const latestArgumentPoint = argumentTrend[argumentTrend.length - 1];
  const trendSummary = [...activeTrendSeries]
    .sort((a, b) => latestArgumentPoint[b.key] - latestArgumentPoint[a.key])
    .slice(0, 3)
    .map((item) => `${item.label.replace(" / ", "")} ${latestArgumentPoint[item.key]}`)
    .join(" · ");

  const selectTrendSeries = (key) => {
    if (trendSelectionMode === "solo") {
      setVisibleTrendKeys([key]);
      return;
    }
    setVisibleTrendKeys((current) => {
      if (current.includes(key)) return current.length === 1 ? current : current.filter((item) => item !== key);
      return [...current, key];
    });
  };

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="brand-button" onClick={() => scrollTo("overview")}>
          <span className="brand-dot" />
          <span>听潮阁内部沟通团队</span>
          <span className="brand-separator">·</span>
          <span className="muted">舆情简报</span>
        </button>
        <nav className="topnav" aria-label="报告导航">
          <button onClick={() => scrollTo("overview")}>总览</button>
          <button onClick={() => scrollTo("map")}>气泡全景</button>
          <button onClick={() => scrollTo("trend")}>论调迁移</button>
          <button onClick={() => scrollTo("comments")}>评论风向</button>
          <button onClick={() => scrollTo("works")}>作品台账</button>
          <button onClick={() => scrollTo("links")}>链接台账</button>
          <button onClick={() => scrollTo("actions")}>建议与行动</button>
        </nav>
        <div className="topbar-actions">
          <button className="ghost-button" onClick={() => setMethodOpen(true)}><InfoCircle />方法口径</button>
          <button className="primary-button" onClick={() => window.print()}><Download />导出简报</button>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="overview">
          <div className="hero-heading">
            <div className="eyebrow-row">
              <span className="eyebrow">数据截至 2026.08.05 · 公开检索窗口 07.30—08.05</span>
              <span className="live-chip"><span />公开数据快照</span>
            </div>
            <div className="stage-line"><span className="stage-pulse" />当前阶段：总量微退 · 高敏议题换挡 <b>判断置信度：中</b></div>
            <span className="report-title-label">本次分析报告主标题</span>
            <h1>当虚拟滤镜撞上现实交付：听潮阁唱功、线下形象与组织治理的系统性压力测试</h1>
          </div>

          <div className="hero-copy">
            <p className="hero-summary">这轮舆情不只是黑帖扩散，也让长期被虚拟形象遮蔽的客观差异集中显影：主播唱功有强有弱、真人形象与受众想象存在落差。新增直达证据使负面可见互动较原模型基线增加约24%；08.05午间代理热度虽由79微降至77，但AI“猪头”模因、原创权利与礼厅保护争议仍在累积。尤其是“礼物”叙事把外部二创攻击、崔十八父子受损、团队回执迟缓与粉丝维权串成闭环，风险已转为“内容承诺与保护责任能否稳定兑现”的系统性追问。</p>
            <div className="hero-metric-row">
              <div>
                <div className="hero-number">{scenario.range.replace("约 ", "")}</div>
                <div className="hero-label">负面与讽刺性传播</div>
                <div className="hero-note">{scenario.note}</div>
              </div>
              <div className="scenario-switch" aria-label="曝光模型切换">
                {Object.entries(scenarios).map(([key, item]) => (
                  <button key={key} className={scenarioKey === key ? "active" : ""} onClick={() => setScenarioKey(key)}>
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="forecast-panel lifecycle-panel">
            <div className="panel-heading">
              <div>
                <span className="panel-kicker">16 条主样本 + 57 条新增作品 · {directEvidenceLedger.length} 条负面直达证据</span>
                <h2>08.05 午间快照 · 指数 77/100</h2>
              </div>
              <span className="model-chip warm">二阶扩散</span>
            </div>
            <div className="lifecycle-legend" aria-label="曲线图例">
              <span><i className="solid" />历史代理热度</span>
              <span><i className="dash" />无新增刺激预测</span>
              <em>0—100归一化指数</em>
            </div>
            <div className="forecast-chart lifecycle-chart" aria-label="16条作品综合热度生命周期曲线">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={heatLifecycle} margin={{ top: 24, right: 12, left: -12, bottom: 0 }}>
                  <defs>
                    <linearGradient id="forecastFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2f80ff" stopOpacity={0.32} />
                      <stop offset="100%" stopColor="#2f80ff" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid vertical={false} stroke="#27303d" strokeDasharray="3 7" />
                  <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fill: "#778392", fontSize: 11 }} />
                  <YAxis domain={[0, 110]} ticks={[0, 25, 50, 75, 100]} axisLine={false} tickLine={false} tick={{ fill: "#66717e", fontSize: 10 }} width={34} />
                  <ReferenceArea x1="06.11" x2="07.27" fill="#48515d" fillOpacity={0.05} />
                  <ReferenceArea x1="07.27" x2="08.01" fill="#2f80ff" fillOpacity={0.045} />
                  <ReferenceArea x1="08.01" x2="08.05" fill="#ff775d" fillOpacity={0.055} />
                  <ReferenceLine x="08.05" stroke="#d8e5f8" strokeOpacity={0.5} strokeDasharray="4 5" label={{ value: "当前", position: "insideTopRight", fill: "#d8e5f8", fontSize: 11 }} />
                  <Tooltip content={<HeatTooltip />} cursor={{ stroke: "#405067", strokeDasharray: "4 6" }} />
                  <Area type="monotone" dataKey="actual" stroke="#3485ff" strokeWidth={3} fill="url(#forecastFill)" connectNulls={false} activeDot={{ r: 6, fill: "#2f80ff", stroke: "#d7e7ff", strokeWidth: 2 }} />
                  <Line type="monotone" dataKey="forecast" stroke="#f4a84b" strokeWidth={2.5} strokeDasharray="7 6" dot={{ r: 3, fill: "#f4a84b", strokeWidth: 0 }} connectNulls={false} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
            <div className="phase-track">
              <div><span>06.11—07.27</span><strong>长尾种子</strong></div>
              <div><span>07.27—08.01</span><strong>快速上升</strong></div>
              <div className="peak"><span>08.01</span><strong>首轮峰值</strong></div>
              <div className="current"><span>08.03—08.06</span><strong>换挡 / 弱反弹</strong></div>
            </div>
            <div className="lifecycle-callout"><WarningTriangle /><span><b>当前判断：</b>总量尚未形成强第二峰，但权利与厅别议题权重上升；礼厅粉丝已从反黑转入公开追责，若保护回执继续不可见，内部维权与外部搬运可能共同推动曲线进入第二峰。</span></div>
          </div>
        </section>

        <section className="bubble-section section-wrap" id="map">
          <div className="section-title-row bubble-title-row">
            <div>
              <span className="panel-kicker">发布时间 × 互动影响 × 评论密度 · 点击气泡直达原帖</span>
              <h2>三平台负面作品影响气泡图</h2>
            </div>
            <span className="status-badge success"><CheckCircle />{directEvidenceLedger.length}条直达链接 · 搜索页已剔除</span>
          </div>
          <p className="section-lead">横轴为发布时间，纵轴为公开互动影响量级（赞、评、藏、转合计，对数坐标）；颜色区分平台，气泡直径按评论数对数映射。默认绘制全部{directEvidenceLedger.length}条已核具体负面原帖；每条均须在正文、画面、核心评论或明确所指对象中具备可核验的听潮阁品牌 / 旗下厅 / 主播 / 公会关联。关键词搜索页、官方/厅号内容、纯粉丝应援、泛语音厅玩梗、语义不明图片帖与中性内容均已剔除。</p>

          <article className="bubble-dashboard">
            <div className="bubble-toolbar">
              <div className="bubble-filter-group" aria-label="平台筛选">
                {["全部", "抖音", "小红书", "微博"].map((item) => (
                  <button key={item} className={bubblePlatform === item ? "active" : ""} onClick={() => setBubblePlatform(item)}>{item}</button>
                ))}
              </div>
              <div className="bubble-filter-group" aria-label="时间窗口筛选">
                {["本轮窗口", "全部样本"].map((item) => (
                  <button key={item} className={bubbleWindow === item ? "active" : ""} onClick={() => setBubbleWindow(item)}>{item === "本轮窗口" ? "07.30—08.05" : item}</button>
                ))}
              </div>
            </div>

            <div className="bubble-summary-strip">
              <div><span>当前绘制</span><strong>{visibleBubblePosts.length}<small>条负面原帖</small></strong></div>
              <div><span>公开互动合计</span><strong>{formatMetric(bubbleTotals.interactions)}</strong></div>
              <div><span>评论合计</span><strong>{formatMetric(bubbleTotals.comments)}</strong></div>
              <div><span>平台构成</span><strong className="platform-composition"><b><i style={{ background: platformPalette["抖音"] }} />抖音 {visibleBubblePosts.filter((item) => item.platform === "抖音").length}</b><b><i style={{ background: platformPalette["小红书"] }} />小红书 {visibleBubblePosts.filter((item) => item.platform === "小红书").length}</b><b><i style={{ background: platformPalette["微博"] }} />微博 {visibleBubblePosts.filter((item) => item.platform === "微博").length}</b></strong></div>
              <p>仅代表可公开核验的样本下限，不外推为平台全量。</p>
            </div>

            <div className="bubble-chart" aria-label="三平台负面舆情气泡图" ref={bubbleChartRef}>
              {visibleBubblePosts.length ? (
                <ResponsiveContainer width="100%" height="100%">
                  <ScatterChart margin={{ top: 28, right: 34, bottom: 30, left: 8 }}>
                    <CartesianGrid stroke="#27303d" strokeOpacity={0.72} vertical={false} />
                    <XAxis
                      type="number"
                      dataKey="plotDateValue"
                      domain={bubbleDomain}
                      ticks={bubbleWindow === "本轮窗口" ? currentBubbleTicks : allBubbleTicks}
                      scale="time"
                      axisLine={{ stroke: "#313b47" }}
                      tickLine={false}
                      minTickGap={18}
                      interval={0}
                      tick={{ fill: "#778392", fontSize: 11 }}
                      tickFormatter={(value) => `${String(new Date(value).getUTCMonth() + 1).padStart(2, "0")}.${String(new Date(value).getUTCDate()).padStart(2, "0")}`}
                      label={{ value: "发布时间", position: "insideBottom", offset: -22, fill: "#65717f", fontSize: 10 }}
                    />
                    <YAxis
                      type="number"
                      dataKey="impactValue"
                      scale="log"
                      domain={bubbleImpactDomain}
                      ticks={[1, 10, 100, 1000, 10000, 100000, 1000000]}
                      allowDataOverflow
                      width={68}
                      axisLine={{ stroke: "#313b47" }}
                      tickLine={false}
                      tick={{ fill: "#778392", fontSize: 10 }}
                      tickFormatter={(value) => value >= 10000 ? `${value / 10000}万` : value >= 1000 ? `${value / 1000}k` : String(value)}
                      label={{ value: "公开互动量级", angle: -90, position: "insideLeft", fill: "#65717f", fontSize: 10 }}
                    />
                    <Tooltip content={<CrossPlatformTooltip />} cursor={{ stroke: "#445367", strokeWidth: 1 }} />
                    <Scatter data={packedBubblePosts} shape={<LinkedBubble />} />
                  </ScatterChart>
                </ResponsiveContainer>
              ) : (
                <div className="bubble-empty"><strong>当前筛选暂无可核具体发文</strong><span>登录补采完成后会进入该平台分区，不用搜索页占位。</span></div>
              )}
            </div>

            <div className="bubble-legend" aria-label="气泡图图例">
              <div className="platform-legend">
                {Object.entries(platformPalette).map(([label, color]) => <span key={label}><i style={{ background: color }} />{label}</span>)}
              </div>
              <div className="comment-size-legend" aria-label="评论量气泡尺寸">
                <span className="legend-label">气泡直径 = 评论量</span>
                <span><i className="size-dot size-s" />10</span>
                <span><i className="size-dot size-m" />100</span>
                <span><i className="size-dot size-l" />1,000+</span>
              </div>
              <em>纵轴为总互动量级 · 密集点位做像素级避让，细线端点保留真实坐标，悬停显示精确值</em>
            </div>
          </article>
        </section>

        <section className="risk-grid section-wrap" aria-label="核心风险">
          {riskCards.map(({ key, title, level, icon: Icon, tone, body }) => (
            <article className={`risk-card ${tone}`} key={key}>
              <div className="risk-icon"><Icon /></div>
              <div className="risk-card-main">
                <div className="risk-card-title"><h3>{title}</h3><span>{level}</span></div>
                <p>{body}</p>
                <div className="risk-scale"><span /><span /><span /><span /></div>
              </div>
            </article>
          ))}
        </section>

        <section className="trend-section section-wrap" id="trend">
          <div className="section-title-row">
            <div>
              <span className="panel-kicker">07.30—08.05 · 论调重心迁移</span>
              <h2>不是同一批话术持续发酵，而是争议框架逐日升级</h2>
            </div>
            <span className="status-badge"><GraphUp />当前主轴：体型 / 权利 / 蹭流</span>
          </div>
          <p className="section-lead">下图为公开样本的“论调代理指数”：按本轮可见帖子数量、互动层级、热评复述与时间衰减归一化到0—100，用于比较论点相对强弱，不代表平台全量声量或真实播放量。</p>
          <article className="glass-panel trend-chart-panel">
            <div className="trend-chart-copy">
              <span className="panel-kicker">高颗粒度多论点曲线</span>
              <h3>08.05：{trendSummary}</h3>
              <p>唱功审美仍是底层母题，但不再是增长最快的论点。08.05补盲未发现超越既有头部的新严格负面原帖，议题却继续向“公司是否履行保护与治理责任”集中。</p>
            </div>
            <div className="trend-control-row">
              <span>点击议题按钮显隐曲线；切换“单条查看”后，点击任一议题即可独立查看。</span>
              <div className="trend-mode-switch" aria-label="曲线选择模式">
                <button className={trendSelectionMode === "toggle" ? "active" : ""} onClick={() => setTrendSelectionMode("toggle")}>多选显隐</button>
                <button className={trendSelectionMode === "solo" ? "active" : ""} onClick={() => setTrendSelectionMode("solo")}>单条查看</button>
                <button disabled={visibleTrendKeys.length === trendSeries.length} onClick={() => setVisibleTrendKeys(trendSeries.map((item) => item.key))}>全部显示</button>
              </div>
            </div>
            <div className="trend-legend" aria-label="可交互论调曲线图例">
              {trendSeries.map((item) => {
                const isVisible = visibleTrendKeys.includes(item.key);
                return (
                  <button key={item.key} className={isVisible ? "active" : "muted"} aria-pressed={isVisible} onClick={() => selectTrendSeries(item.key)}>
                    <i style={{ background: item.color }} />
                    <span>{item.label}</span>
                    <em>{isVisible ? "显示" : "隐藏"}</em>
                  </button>
                );
              })}
            </div>
            <p className="trend-selection-status" aria-live="polite">当前显示 {activeTrendSeries.length} 条：{activeTrendSeries.map((item) => item.label).join("、")}</p>
            <div className="argument-chart" aria-label="07月30日至08月05日不同舆论论点的代理指数变化">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={argumentTrend} margin={{ top: 18, right: 12, left: -6, bottom: 4 }}>
                  <CartesianGrid vertical={false} stroke="#27303d" strokeDasharray="3 7" />
                  <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: "#778392", fontSize: 11 }} />
                  <YAxis domain={[0, 100]} ticks={[0, 20, 40, 60, 80, 100]} axisLine={false} tickLine={false} tick={{ fill: "#66717e", fontSize: 10 }} width={36} />
                  <ReferenceArea x1="08.02" x2="08.05" fill="#ff735b" fillOpacity={0.045} />
                  <Tooltip content={<ArgumentTooltip />} cursor={{ stroke: "#48566a", strokeDasharray: "4 6" }} />
                  {activeTrendSeries.map((item) => (
                    <Line key={item.key} type="monotone" dataKey={item.key} stroke={item.color} strokeWidth={item.key === "body" || item.key === "rights" ? 3 : 2} dot={{ r: 3, fill: item.color, strokeWidth: 0 }} activeDot={{ r: 5 }} />
                  ))}
                </ComposedChart>
              </ResponsiveContainer>
            </div>
            <div className="trend-callout-grid">
              <div><span>最大增量</span><strong>厅别治理 +74</strong><p>保护回执与组织责任成为新增主轴。</p></div>
              <div><span>伦理断点</span><strong>未成年人 92</strong><p>应自动进入最高保护级。</p></div>
              <div><span>事实风险</span><strong>原创/权利 +64</strong><p>需证据链，不能情绪回应。</p></div>
              <div><span>外貌污名</span><strong>外貌/体型 +62</strong><p>从个体评价变为品牌黑称。</p></div>
              <div><span>扩散杠杆</span><strong>外部热梗 +59</strong><p>低门槛复刻扩大相邻受众。</p></div>
            </div>
          </article>

          <div className="argument-stage-grid" aria-label="逐日舆论重心变化">
            {argumentStages.map((item, index) => (
              <article key={item.date} className={index === argumentStages.length - 1 ? "argument-stage current" : "argument-stage"}>
                <span>{item.date}</span>
                <strong>{item.stage}</strong>
                <p>{item.lead}</p>
                <em>{item.shift}</em>
              </article>
            ))}
          </div>
        </section>

        <section className="system-section section-wrap" aria-label="从外到内的结构性诊断">
          <div className="section-title-row">
            <div>
              <span className="panel-kicker">从外到内 · 语音厅行业结构诊断</span>
              <h2>表面是黑帖，深层是品牌承诺、陪伴关系与治理能力同时受压</h2>
            </div>
            <span className="status-badge"><WarningTriangle />系统性而非单帖故障</span>
          </div>
          <article className="glass-panel method-framework">
            <div className="panel-heading compact">
              <div><span className="panel-kicker">多方法三角验证</span><h2>六种方法互相校验，避免只凭单帖直觉</h2></div>
              <GraphUp className="heading-icon" />
            </div>
            <p className="section-lead">这是一套适用于“公开数据不完整、平台算法不可见、议题快速迁移”场景的风险工程组合：同一结论至少由时间、内容、关系或机制中的两类证据支持。</p>
            <div className="method-framework-grid">
              {methodStack.map((item, index) => (
                <div key={item.name}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{item.name}</strong>
                  <em>{item.question}</em>
                  <p>{item.use}</p>
                  <small>{item.output}</small>
                </div>
              ))}
            </div>
          </article>
          <div className="outside-in-grid">
            {outsideInLayers.map((layer) => (
              <article key={layer.order} className="outside-in-card">
                <span>{layer.order}</span>
                <h3>{layer.title}</h3>
                <strong>{layer.signal}</strong>
                <p>{layer.insight}</p>
                <div><WarningTriangle /><em>{layer.risk}</em></div>
              </article>
            ))}
          </div>

          <article className="glass-panel causal-panel">
            <div className="panel-heading compact">
              <div><span className="panel-kicker">Bow-tie × 议题框架迁移</span><h2>从一条失败二创到品牌合法性缺口</h2></div>
              <GraphUp className="heading-icon" />
            </div>
            <div className="causal-chain">
              {causalChain.map((item, index) => (
                <div className={index === causalChain.length - 1 ? "causal-node terminal" : "causal-node"} key={item.step}>
                  <span>{item.step}</span><strong>{item.title}</strong><p>{item.body}</p>
                  {index < causalChain.length - 1 && <ArrowUpRight />}
                </div>
              ))}
            </div>
          </article>

          <div className="deep-insight-grid">
            {deepInsights.map((item, index) => (
              <article className="deep-insight-card" key={item.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div><h3>{item.title}</h3><p>{item.body}</p><strong>管理含义：{item.implication}</strong></div>
              </article>
            ))}
          </div>
        </section>

        <section className="venue-section section-wrap" aria-label="厅别风险与处置">
          <div className="section-title-row">
            <div><span className="panel-kicker">从点到面 · 厅别与品牌总盘</span><h2>同一母题，在不同厅触发不同的责任风险</h2></div>
            <span className="status-badge success"><ShieldCheck />差异化处置</span>
          </div>
          <div className="venue-matrix">
            {venueMatrix.map((item) => (
              <article className={`venue-card ${item.tone}`} key={item.venue}>
                <div className="venue-card-head"><span>{item.venue}</span><strong>{item.exposure}</strong></div>
                <dl>
                  <div><dt>公开证据</dt><dd>{item.evidence}</dd></div>
                  {item.thesis && <div><dt>闭环判断</dt><dd>{item.thesis}</dd></div>}
                  <div><dt>本质风险</dt><dd>{item.risk}</dd></div>
                  <div><dt>现在怎么做</dt><dd>{item.now}</dd></div>
                  <div><dt>未来怎么防</dt><dd>{item.prevent}</dd></div>
                </dl>
              </article>
            ))}
          </div>
        </section>

        <section className="content-grid section-wrap" id="comments">
          <article className="glass-panel comment-panel">
            <div className="panel-heading compact">
              <div>
                <span className="panel-kicker">高赞与核心评论抽样</span>
                <h2>评论风向</h2>
              </div>
              <ShareAndroid className="heading-icon" />
            </div>
            <div className="theme-grid">
              {commentThemes.map((theme) => (
                <button key={theme.id} className={themeId === theme.id ? "theme-chip active" : "theme-chip"} onClick={() => setThemeId(theme.id)}>
                  <span>{theme.label}</span>
                  <p>“{theme.quote}”</p>
                  <strong>{theme.likes}</strong>
                </button>
              ))}
            </div>
            <div className="theme-detail" aria-live="polite">
              <div className="quote-mark">“</div>
              <div>
                <blockquote>{selectedTheme.quote}</blockquote>
                <div className="quote-meta"><span>{selectedTheme.likes}</span><span>{selectedTheme.source}</span></div>
                <h3>{selectedTheme.title}</h3>
                <p>{selectedTheme.body}</p>
                <div className="comment-handling"><ShieldCheck /><span><b>建议：</b>{selectedTheme.handling}</span></div>
              </div>
            </div>
            <p className="source-note">引号内为本轮抽取的公开高赞/核心评论示意；赞数为页面快照，未显示稳定赞数的样本不做数字补造。</p>
          </article>

          <article className="glass-panel action-panel" id="actions">
            <div className="panel-heading compact">
              <div>
                <span className="panel-kicker">响应节奏</span>
                <h2>处置窗口</h2>
              </div>
              <Clock className="heading-icon" />
            </div>
            <div className="timeline">
              {actions.map((action, index) => (
                <button key={action.time} className={index === 0 ? "timeline-step active" : "timeline-step"} onClick={() => scrollTo(`action-detail-${index}`)}>
                  <span className="timeline-dot" />
                  <span className="timeline-time">{action.time}</span>
                  <strong>{action.status}</strong>
                </button>
              ))}
            </div>
            <div className="action-preview">
              <span>当前优先级</span>
              <h3>先核验，再决定是否回应</h3>
              <p>高敏线索需要事实闭环；低敏嘲讽避免公开对线，防止为原帖补充推荐信号。</p>
            </div>
          </article>
        </section>

        <section className="metrics-band section-wrap" aria-label="公开互动总量">
          <div><span>既有主样本</span><strong>16</strong><small>逐条处置不变</small></div>
          <div><span>负面直达作品</span><strong>{directEvidenceLedger.length}</strong><small>43抖音 · 6小红书 · 15微博</small></div>
          <div><span>评论</span><strong>6.94 万</strong><small>主样本 + 新增作品，含公开回复</small></div>
          <div><span>互动总量</span><strong>259.86 万</strong><small>公开互动合计，非去重人数</small></div>
          <div><span>当前负面毛曝光</span><strong>约 2,140 万</strong><small>更新后中性情景</small></div>
          <div><span>7日压力前瞻</span><strong>约 1.10 亿</strong><small>压力情景，不作既成事实</small></div>
        </section>

        <section className="analysis-section section-wrap">
          <div className="section-title-row">
            <div><span className="panel-kicker">总影响结构</span><h2>负面影响份额升至约 35%，正向传播仍是主盘</h2></div>
            <span className="status-badge"><GraphUp />风险水位：中高</span>
          </div>
          <div className="analysis-grid">
            <article className="glass-panel distribution-card">
              <div className="distribution-copy">
                <h3>传播方向</h3>
                <p>按更新后的中性毛曝光模型拆分。严格负面、讽刺传播及明确治理质疑合并约占 35%。</p>
                <div className="legend-list">
                  {directionSummary.map((item) => <div key={item.name}><span style={{ backgroundColor: item.color }} /><b>{item.name}</b><strong>{item.value}%</strong></div>)}
                </div>
              </div>
              <div className="pie-wrap">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={directionSummary} dataKey="value" nameKey="name" innerRadius="62%" outerRadius="88%" paddingAngle={3} stroke="none">
                      {directionSummary.map((item) => <Cell key={item.name} fill={item.color} />)}
                    </Pie>
                    <Tooltip contentStyle={{ background: "#121821", border: "1px solid #2b3440", borderRadius: 12 }} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="pie-center"><strong>61M</strong><span>全方向毛曝光</span></div>
              </div>
            </article>
            <article className="glass-panel impact-card">
              <div className="panel-heading compact"><div><span className="panel-kicker">曝光与互动并看</span><h3>传播影响对照</h3></div></div>
              <div className="impact-chart">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={impactRows} layout="vertical" margin={{ top: 6, right: 18, bottom: 6, left: 12 }}>
                    <CartesianGrid horizontal={false} stroke="#27303d" strokeDasharray="3 6" />
                    <XAxis type="number" hide />
                    <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} width={78} tick={{ fill: "#aab4c2", fontSize: 12 }} />
                    <Tooltip contentStyle={{ background: "#121821", border: "1px solid #2b3440", borderRadius: 12 }} />
                    <Bar dataKey="exposure" fill="#2f80ff" radius={[0, 8, 8, 0]} barSize={14} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <p className="source-note">单位：万次毛曝光估算。不能替代抖音后台播放量。</p>
            </article>
          </div>
        </section>

        <section className="works-section section-wrap" id="works">
          <div className="section-title-row">
            <div><span className="panel-kicker">处置驾驶舱</span><h2>16 条作品，逐条明确怎么处理</h2></div>
            <div className="filter-group"><FilterList />{["全部", "重点处置", "选择性举报", "评论维护", "观察", "正向放大"].map((item) => <button key={item} className={workFilter === item ? "active" : ""} onClick={() => setWorkFilter(item)}>{item}</button>)}</div>
          </div>
          <p className="section-lead">处置标签允许重叠：例如高传播讽刺帖既需要重点监测，也只适合对其中明确侵权的评论做选择性举报。</p>

          <div className="decision-summary-grid" aria-label="处置类型汇总">
            {decisionSummary.map((item) => (
              <button key={item.label} className={`decision-card ${item.tone} ${workFilter === item.label ? "active" : ""}`} onClick={() => setWorkFilter(item.label)}>
                <span>{item.label}</span><strong>{item.count}<small>条涉及</small></strong>
                <p>{item.note}</p><em>{item.ids}</em>
              </button>
            ))}
          </div>

          <article className={`work-detail-panel ${selectedWork.actionTone}`} aria-live="polite">
            <div className="work-detail-overview">
              <div className="work-detail-index">#{String(selectedWork.id).padStart(2, "0")} · 2026.{selectedWork.date}</div>
              <h3>{selectedWork.title}</h3>
              <div className="work-detail-badges"><span className={`direction-pill ${selectedWork.direction}`}>{selectedWork.direction}</span><span className={`risk-pill ${selectedWork.risk}`}>{selectedWork.risk}</span><b>{selectedWork.priority}</b></div>
              <div className="heat-score-row"><span>综合热度</span><strong>{selectedWork.heat}<small>/100</small></strong><em>{selectedWork.stage}</em></div>
              <div className="heat-score-track"><span style={{ width: `${selectedWork.heat}%` }} /></div>
              <p>{selectedWork.issue}</p>
              <div className="public-metric-row"><span>赞 {formatMetric(selectedWork.likes)}</span><span>评 {formatMetric(selectedWork.comments)}</span><span>分享 {formatMetric(selectedWork.shares)}</span><span>互动 {formatMetric(selectedWork.interactions)}</span></div>
            </div>
            <div className="work-detail-comments">
              <span className="panel-kicker">代表评论 / 内容表述</span>
              {selectedWork.commentSamples.map((sample) => <blockquote key={sample}><span>{sample}</span></blockquote>)}
              <a href={selectedWork.url} target="_blank" rel="noreferrer">打开原作品核对 <ArrowUpRight /></a>
            </div>
            <div className="work-detail-actions">
              <div className="detail-action-title"><span className={`action-badge ${selectedWork.actionTone}`}>{selectedWork.primaryAction}</span><b>立即动作</b></div>
              <ol>{selectedWork.steps.map((step) => <li key={step}>{step}</li>)}</ol>
              <div className="boundary-note"><WarningTriangle /><span><b>操作边界：</b>{selectedWork.boundary}</span></div>
              <div className="report-note"><ShieldCheck /><span><b>举报判断：</b>{selectedWork.reportRule}</span></div>
            </div>
          </article>

          <div className="table-shell">
            <table>
              <thead><tr><th>作品</th><th>阶段/热度</th><th>公开互动</th><th>核心问题</th><th>建议动作</th><th>举报判断</th><th>详情</th></tr></thead>
              <tbody>
                {visibleWorks.map((work) => (
                  <tr key={work.id} className={selectedWorkId === work.id ? "selected" : ""} tabIndex="0" onClick={() => setSelectedWorkId(work.id)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") setSelectedWorkId(work.id); }}>
                    <td><span className="work-index">{String(work.id).padStart(2, "0")}</span><div><strong>{work.title}</strong><small>2026.{work.date}</small></div></td>
                    <td><div className="table-heat"><strong>{work.heat}</strong><span>{work.stage}</span></div></td>
                    <td><div className="table-metrics"><span>赞 {formatMetric(work.likes)}</span><span>评 {formatMetric(work.comments)}</span><span>转 {formatMetric(work.shares)}</span></div></td>
                    <td><p className="table-issue">{work.issue}</p></td>
                    <td><span className={`action-badge ${work.actionTone}`}>{work.primaryAction}</span></td>
                    <td><span className={work.actionTags.includes("选择性举报") ? "reportable yes" : "reportable no"}>{work.actionTags.includes("选择性举报") ? "可定点举报" : "不建议整帖举报"}</span></td>
                    <td><div className="table-actions"><button onClick={(event) => { event.stopPropagation(); setSelectedWorkId(work.id); }}>查看</button><a href={work.url} target="_blank" rel="noreferrer" aria-label={`打开${work.title}`} onClick={(event) => event.stopPropagation()}><ArrowUpRight /></a></div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="ledger-section section-wrap" id="links">
          <div className="section-title-row">
            <div>
              <span className="panel-kicker">具体作品直达 · 公开互动降序</span>
              <h2>高互动负面/讽刺作品清单</h2>
            </div>
            <span className="status-badge success"><CheckCircle />仅收录可直达具体作品</span>
          </div>
          <p className="section-lead">下表按赞、评、藏、转合计互动量从高到低排列，并与上方气泡逐条同源。只有具备可核验听潮阁关联的具体负面作品进入公开台账；关键词搜索页仅用于发现线索，不进入公开报告，避免把动态搜索结果或泛行业玩梗误当成品牌负面作品。</p>
          <div className="coverage-grid" aria-label="平台覆盖状态">
            <article><span>抖音</span><strong>{directEvidenceLedger.filter((item) => item.platform === "抖音").length}条具体作品</strong><p>视频或图文作品详情直达；均已排除关键词搜索页，可从本表直接打开。</p></article>
            <article><span>小红书</span><strong>{directEvidenceLedger.filter((item) => item.platform === "小红书").length}条具体笔记</strong><p>已登录核验具体笔记、正文与核心评论；官方、厅号、主播切片号和粉丝应援已排除。</p></article>
            <article><span>微博</span><strong>{directEvidenceLedger.filter((item) => item.platform === "微博").length}条具体微博</strong><p>已登录核验原微博及公开互动；不把搜索结果数、品牌主页或语义不明图片帖计入负面总量。</p></article>
          </div>
          <div className="direct-ranking-list" aria-label="高互动负面讽刺作品降序清单">
            {directEvidenceLedger.map((item, index) => (
              <article className="direct-ranking-card" key={item.id}>
                <span className="rank-number">{String(index + 1).padStart(2, "0")}</span>
                <div className="direct-work-title"><strong>{item.title}</strong><span>{item.platform} · {item.author}</span><small>2026.{item.date} · {item.direction}</small></div>
                <div className="direct-metric"><strong>{formatMetric(item.interactions)}</strong><span>总互动</span><small>赞 {formatMetric(item.likes)} · 评 {formatMetric(item.comments)} · 藏 {formatMetric(item.favorites)} · 转 {formatMetric(item.shares)}</small></div>
                <div className="direct-topic"><p>{item.topic}</p><blockquote>{item.excerpt}</blockquote></div>
                <div className="direct-disposition"><span className="evidence-badge">{item.evidence}</span><span className="action-badge observe">{item.status}</span></div>
                <a className="direct-link" href={item.link} target="_blank" rel="noreferrer" aria-label={`打开${item.title}`}><span>{item.linkType}</span><ArrowUpRight /></a>
              </article>
            ))}
          </div>

        </section>

        <section className="actions-detail section-wrap">
          <div className="section-title-row"><div><span className="panel-kicker">可执行路径</span><h2>从证据保全到机制修复</h2></div><span className="status-badge success"><ShieldCheck />先事实，后表达</span></div>
          <div className="action-card-grid">
            {actions.map((action, index) => (
              <article id={`action-detail-${index}`} className="action-card" key={action.time}>
                <div className="action-card-icon">{index === 0 ? <PageEdit /> : index === 1 ? <CheckCircle /> : index === 2 ? <Heart /> : <ShieldCheck />}</div>
                <span>{action.time}</span><h3>{action.title}</h3><p>{action.body}</p>
              </article>
            ))}
          </div>
          <div className="repair-path-grid" aria-label="分阶段修复路径">
            {repairPath.map((item) => (
              <article className="repair-card" key={item.horizon}>
                <div className="repair-card-head"><span>{item.horizon}</span><strong>{item.title}</strong></div>
                <small>牵头：{item.owner}</small>
                <ol>{item.moves.map((move) => <li key={move}>{move}</li>)}</ol>
                <div><CheckCircle /><p><b>成功信号：</b>{item.success}</p></div>
              </article>
            ))}
          </div>
          <article className="glass-panel trigger-panel">
            <div className="panel-heading compact"><div><span className="panel-kicker">可量化升级规则</span><h2>什么情况下观察、维护、举报或进入最高保护</h2></div><ShieldCheck className="heading-icon" /></div>
            <div className="trigger-grid">
              {decisionTriggers.map((item) => (
                <div key={item.level}><span>{item.level}</span><strong>{item.name}</strong><p>{item.rule}</p><em>{item.action}</em></div>
              ))}
            </div>
            <p className="source-note">阈值用于内部排队，不替代平台规则或法律判断；涉及未成年人、隐私、威胁时不等待互动量达标。</p>
          </article>
        </section>
      </main>

      <footer className="footer section-wrap">
        <div><span className="brand-dot" />听潮阁关联舆情专项分析</div>
        <p>公开页面快照 · 模型估算 · 仅供内部决策参考</p>
      </footer>

      {methodOpen && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setMethodOpen(false)}>
          <section className="method-modal" role="dialog" aria-modal="true" aria-labelledby="method-title" onMouseDown={(event) => event.stopPropagation()}>
            <div className="panel-heading compact"><div><span className="panel-kicker">模型说明</span><h2 id="method-title">曝光与热度生命周期口径</h2></div><button className="close-button" onClick={() => setMethodOpen(false)}>关闭</button></div>
            <p>抖音公开详情页未提供后台播放量和逐小时历史序列。本报告以公开互动反推毛曝光，并以发帖密度、互动规模、分享权重和时间衰减构造0—100综合热度代理，用于判断所处阶段，不替代平台后台曲线。新增57条独立作品贡献17.70万次可见互动，使负面证据累计互动由原模型基线73.41万增至91.11万，约增加24%；三情景已据此重估。</p>
            <div className="method-list">
              <div><strong>保守模型</strong><span>仅统计严格负面帖，当前毛曝光约1,210万；7日约2,050万。</span></div>
              <div><strong>中性模型</strong><span>合并严格负面、讽刺传播与明确治理质疑，当前约2,140万；7日约3,650万。</span></div>
              <div><strong>压力模型</strong><span>低互动率、强分享与跨平台搬运情形，当前约5,700万、7日约1.10亿，不作为既成事实。</span></div>
              <div><strong>热度指数</strong><span>主样本与直达证据按发帖日期叠加互动、分享、议题迁移和时间衰减；08.05午间代理值77，判断为总量微退、高敏议题换挡。</span></div>
              <div><strong>论调指数</strong><span>比较“唱功、体型、皮套、原创、热梗、治理、未成年人保护”等议题相对强弱，只反映可见样本，不代表平台全量。</span></div>
              <div><strong>外部热梗池</strong><span>无畏契约手势舞外部头部样本只作为潜在扩散环境，不计入听潮阁既成曝光。</span></div>
            </div>
            <div className="modal-note"><InfoCircle />主样本与新增作品合计评论69,363条、公开互动2,598,597次，均非去重人数；曝光是基于互动率区间的毛估算，不能替代平台后台播放或独立触达。</div>
          </section>
        </div>
      )}
    </div>
  );
}
