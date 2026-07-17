"use strict";

const APP_VERSION = "1.1.0";
const SCHEMA_VERSION = "1.1.0";
const ASSESSMENT_ID = "learning-potential-diagnostic-8tasks-2026-07";
const DB_NAME = "feifei-student-assessment";
const DB_VERSION = 1;
const MAX_ATTACHMENT_BYTES = 8 * 1024 * 1024;
const MAX_TOTAL_ATTACHMENT_BYTES = 30 * 1024 * 1024;
const COOLDOWN_MS = 30 * 60 * 1000;

const TASKS = [
  {
    id: "1",
    group: "闭卷 · 第一组",
    title: "六次单位根",
    mode: "closed",
    recommendedMinutes: 30,
    intro: "不要逐项硬算。重点展示你如何在代数、几何和计数之间转换，以及如何证明没有遗漏。",
    promptHtml: `
      <p>令 ζ = cos(π/3) + i sin(π/3)。复数 1, ζ, ζ², …, ζ⁵ 是正六边形的六个顶点。</p>
      <ol>
        <li>不逐项计算，证明六个复数之和为 0。</li>
        <li>从六个顶点中选择三个不同顶点。找出所有满足“三个复数之和为 0”的无序三元组，并证明没有遗漏。</li>
        <li>推广到全部 n 次单位根：在什么条件下，三个不同的单位根之和可能为 0？未证明部分请明确标成猜想。</li>
      </ol>
      <div class="formula">1 + ζ + ζ² + ζ³ + ζ⁴ + ζ⁵ = 0</div>
      <p><strong>输出：</strong>完整推理；至少一张图或一段几何解释；说明最初方法与最终方法是否相同。</p>`,
    sections: [
      { title: "1. 六个顶点之和", fields: [field("sumProof", "证明与解释", "textarea", "写出完整推理，不只写结论。", "long")] },
      { title: "2. 所有三元组", fields: [field("triples", "答案、枚举方法与无遗漏证明", "textarea", "说明为什么没有其他组合。", "long")] },
      { title: "3. 推广到 n 次单位根", fields: [field("generalization", "证明、边界与猜想", "textarea", "把已证明和猜想明确分开。", "long")] },
      { title: "几何表示与方法变化", fields: [
        field("geometryExplanation", "图形或几何解释", "textarea", "可以文字描述；也可在附件中上传手绘图。", "medium"),
        field("methodChange", "最初方法与最终方法", "textarea", "它们是否相同？为什么调整？", "medium")
      ] }
    ]
  },
  {
    id: "2",
    group: "闭卷 · 第一组",
    title: "竖直弹簧的能量模型",
    mode: "closed",
    recommendedMinutes: 25,
    intro: "质量 0.50 kg，劲度系数 80 N/m，g = 9.8 m/s²。向下为正，释放位置 x = 0。先做符号推导，再代入数字。",
    promptHtml: `
      <p>物块连接在竖直轻弹簧下端。开始时弹簧处于自然长度，物块被手托住且静止；随后突然释放。忽略空气阻力。</p>
      <ol>
        <li>求平衡位置和最低点。</li>
        <li>求最大动能、最大速度及其位置。</li>
        <li>描述释放点、平衡点和最低点的能量构成。</li>
        <li>分别选择“物块”与“物块—弹簧—地球”为系统，比较能量方程。</li>
        <li>写出一个看似合理的错误解法并定位错误。</li>
      </ol>
      <p><strong>输出：</strong>定义零势能位置和系统边界。</p>`,
    sections: [
      { title: "符号推导与数值", fields: [
        field("positions", "平衡位置与最低点", "textarea", "先写符号关系，再写数值与单位。", "medium"),
        field("kineticSpeed", "最大动能、最大速度及位置", "textarea", "说明为什么最大速度出现在该处。", "medium")
      ] },
      { title: "模型解释", fields: [
        field("energyComposition", "三个位置的能量构成", "textarea", "可用文字、表格或能量柱状图附件。", "medium"),
        field("systemBoundary", "两种系统边界的比较", "textarea", "说明重力做功与重力势能如何出现。", "medium"),
        field("zeroPotential", "零势能位置与符号约定", "textarea", "把自己的约定写清楚。", "medium")
      ] },
      { title: "错误诊断", fields: [field("plausibleError", "一个看似合理的错误解法", "textarea", "指出错误具体发生在哪一步。", "medium")] }
    ]
  },
  {
    id: "3",
    group: "闭卷 · 第一组",
    title: "只用三种溶液识别三种溶液",
    mode: "closed",
    recommendedMinutes: 25,
    intro: "A、B、C 分别为等浓度 Na₂CO₃、CaCl₂ 和 HCl。只有滴管和透明点滴板，目标是在最坏情况下只做两次两两混合。",
    promptHtml: `
      <ol>
        <li>设计保证识别全部物质的自适应实验流程。</li>
        <li>画出决策树，并说明为什么最坏情况下两次足够。</li>
        <li>证明一次混合不可能保证完成识别。</li>
        <li>写出净离子方程式、预期现象和安全注意事项。</li>
        <li>若没有明显现象，给出至少两个“并非真的没有反应”的原因及降低误判的方法。</li>
      </ol>
      <p><strong>输出：</strong>决策树、方程式、最少次数论证和误差分析。</p>`,
    sections: [
      { title: "实验与信息策略", fields: [
        field("adaptiveFlow", "自适应实验流程", "textarea", "按第一次现象的不同分支继续写。", "long"),
        field("decisionTree", "决策树与两次足够的证明", "textarea", "可文字描述，也可上传手绘图。", "long"),
        field("oneImpossible", "为什么一次混合不可能保证识别", "textarea", "从标签顺序或信息量角度论证。", "medium")
      ] },
      { title: "化学与误差", fields: [
        field("equationsSafety", "净离子方程式、现象与安全", "textarea", "写清物态、现象和安全措施。", "long"),
        field("falseNoReaction", "没有明显现象时的替代解释", "textarea", "至少两个原因及对应改进。", "medium")
      ] }
    ]
  },
  {
    id: "4",
    group: "闭卷 · 第二组",
    title: "WSDC 风格政策命题",
    mode: "closed",
    recommendedMinutes: 45,
    intro: "先用8分钟完成提纲，再写完整稿。可以选择正方或反方，不按立场评分。",
    promptHtml: `
      <p><strong>命题：</strong>本院将要求社交媒体和视频平台，对未满18岁用户默认提供按时间排序、非个性化的信息流；个性化推荐只能由用户主动开启，并且每次开启均有时间限制。</p>
      <ol>
        <li>界定政策机制和关键概念。</li>
        <li>提供两个“机制—行为变化—结果—重要性”的完整因果链。</li>
        <li>呈现对方最强版本的论点并回应。</li>
        <li>进行至少一次比较性权衡。</li>
        <li>指出什么新证据会使你改变立场。</li>
      </ol>
      <p><strong>长度：</strong>700–1,000字中文，或500–700词英文。</p>`,
    sections: [
      { title: "立场与8分钟提纲", fields: [
        field("side", "选择立场", "select", "", "", [{value:"pro", label:"正方"},{value:"con", label:"反方"},{value:"undecided", label:"暂未决定"}]),
        field("outline", "8分钟提纲", "textarea", "保留原始提纲，不要在完成全文后覆盖。", "long")
      ] },
      { title: "完整稿", fields: [field("speech", "政策论证稿", "textarea", "包含机制、两条因果链、最强反方、回应和权衡。", "long")] },
      { title: "修订与可证伪性", fields: [
        field("changedArgument", "删除或调整的一个论点", "textarea", "写出原思路、调整内容和原因。", "medium"),
        field("changeEvidence", "什么新证据会使你改变立场", "textarea", "尽量具体到证据类型或结果。", "medium")
      ] }
    ]
  },
  {
    id: "5",
    group: "闭卷 · 第二组",
    title: "英文论证与口头转述",
    mode: "closed",
    recommendedMinutes: 37,
    intro: "写作建议35分钟，完成后不看原文做90秒英文录音。录音可作为附件上传，另附文字稿。",
    promptHtml: `
      <p><strong>Question:</strong> Should secondary-school students specialize early in one field, or explore broadly before choosing a direction?</p>
      <ul>
        <li>350–450 words;</li>
        <li>a clear but qualified thesis;</li>
        <li>one concrete example from your learning experience;</li>
        <li>a fair counterargument and response;</li>
        <li>three deliberate revisions with reasons;</li>
        <li>a 90-second oral summary without reading the essay.</li>
      </ul>`,
    sections: [
      { title: "英文文章", fields: [field("essay", "Essay", "textarea", "Write 350–450 words.", "long")] },
      { title: "主动修订", fields: [field("revisions", "三处修改及理由", "textarea", "至少包含一处结构或论证层面的修改。", "medium")] },
      { title: "口头转述", fields: [
        field("oralTranscript", "90秒录音文字稿", "textarea", "不看原文完成录音后再整理文字稿。", "medium"),
        field("oralReflection", "书面与口头表达差异", "textarea", "哪些内容最容易或最难提取？", "medium")
      ] }
    ]
  },
  {
    id: "6",
    group: "闭卷 · 第三组",
    title: "世界杯概率是否“预测正确”",
    mode: "closed",
    recommendedMinutes: 30,
    intro: "计算只是第一步；更重要的是解释基线、样本量、校准和结论边界。不得讨论真实下注策略。",
    promptHtml: `
      <table style="width:100%;border-collapse:collapse;text-align:center">
        <thead><tr><th>比赛</th><th>预测概率</th><th>结果</th></tr></thead>
        <tbody>
          <tr><td>1</td><td>0.80</td><td>1</td></tr><tr><td>2</td><td>0.70</td><td>1</td></tr>
          <tr><td>3</td><td>0.65</td><td>0</td></tr><tr><td>4</td><td>0.60</td><td>1</td></tr>
          <tr><td>5</td><td>0.45</td><td>1</td></tr><tr><td>6</td><td>0.40</td><td>0</td></tr>
          <tr><td>7</td><td>0.30</td><td>0</td></tr><tr><td>8</td><td>0.20</td><td>0</td></tr>
        </tbody>
      </table>
      <div class="formula">Brier score = (1/n) Σ(pᵢ − yᵢ)²</div>
      <ol>
        <li>计算模型Brier score。</li>
        <li>与每场预测0.50比较，并说明“更好”的边界。</li>
        <li>按 p ≥ 0.60 与 p &lt; 0.60 分组比较平均概率和实际胜率。</li>
        <li>向不了解概率的人解释为何一次70%事件未发生不代表预测错误。</li>
        <li>设计继续记录20场的数据方案、基线和防止事后改规则的方法。</li>
      </ol>`,
    sections: [
      { title: "计算与比较", fields: [
        field("brier", "Brier score计算", "textarea", "写出逐项或汇总计算过程。", "medium"),
        field("baseline", "与0.50基线比较", "textarea", "哪个更好？只能说明什么，不能说明什么？", "medium"),
        field("calibration", "分组校准分析", "textarea", "写出两组均值、胜率和样本量限制。", "medium")
      ] },
      { title: "解释与下一轮", fields: [
        field("explain70", "给非专业读者的解释", "textarea", "不超过120字。", "medium"),
        field("next20", "继续20场的数据计划", "textarea", "字段、基线、预注册和评价方法。", "long")
      ] }
    ]
  },
  {
    id: "7",
    group: "开放资料作品",
    title: "四选一开放作品",
    mode: "open",
    recommendedMinutes: 150,
    intro: "可以搜索、使用计算工具或AI。必须记录来源与工具作用，最终判断看你能否核查、取舍、修改并对作品负责。",
    promptHtml: `
      <p><strong>7A 数学讲解：</strong>单位根、正多边形与计数；包含视觉解释、完整证明、自创变式题及答案、常见误区。</p>
      <p><strong>7B 科学探究：</strong>围绕竖直弹簧或三种溶液识别，完成问题、假设、模型、方法、数据/预期结果、误差、结论和下一步。</p>
      <p><strong>7C 政策简报：</strong>把任务4改写为两页政策简报；至少三个可靠来源，区分事实、推断和价值判断。</p>
      <p><strong>7D 体育概率审计：</strong>只用公开数据，提交基线、模型规则、至少10条赛前预测、评分方案和预注册说明；不得涉及真实金钱。</p>
      <p><strong>共同输出：</strong>主作品、150–250字摘要、来源与工具日志、一次实质修改，以及再多两小时的改进计划。</p>`,
    sections: [
      { title: "选择与计划", fields: [
        field("option", "选择分支", "select", "", "", [
          {value:"7A", label:"7A · 数学讲解"},{value:"7B", label:"7B · 科学探究"},
          {value:"7C", label:"7C · 政策简报"},{value:"7D", label:"7D · 体育概率审计"}
        ]),
        field("choiceReason", "选择原因", "textarea", "为什么这项最值得投入？", "medium")
      ] },
      { title: "作品", fields: [
        field("mainWork", "主作品", "textarea", "可直接粘贴正文；图表、代码、录音或PDF可放入附件。", "long"),
        field("summary", "150–250字摘要", "textarea", "说明问题、方法、主要结论和限制。", "medium")
      ] },
      { title: "来源、工具与修订", fields: [
        field("sourceToolLog", "来源与工具日志", "textarea", "逐项写：来源/工具、解决的问题、采用内容、如何核查或修改。", "long"),
        field("revision", "修改前后对照", "textarea", "初稿问题、原内容、修改后内容与理由。", "long"),
        field("moreTwoHours", "再多两小时会改进什么", "textarea", "说明优先级，而不是简单增加篇幅。", "medium")
      ] }
    ]
  },
  {
    id: "8",
    group: "反思与选择",
    title: "选择、动机与浏览反思",
    mode: "reflection",
    recommendedMinutes: 20,
    intro: "这里没有正确答案。不要根据自己觉得评阅者想看什么来填写；请把时间分配和过去真实行为联系起来。",
    promptHtml: `
      <ol>
        <li>假设下周有10小时完全由你支配，在六个方向间分配，并为每个获得时间的方向写出可交付成果。</li>
        <li>从任务1–7中选择最想继续的两项、最不想继续的一项，以及表现最好但不想继续的一项。</li>
        <li>反思三次浏览：产生作品、兔子洞、介于两者之间。</li>
        <li>如果没有成绩、比赛、家长或老师评价，你仍愿意连续三个月做什么？</li>
        <li>用不超过150字评价本次回答的代表性。</li>
      </ol>`,
    sections: [
      allocationSection("数学", "math"), allocationSection("物理/化学", "science"),
      allocationSection("辩论/写作", "debate"), allocationSection("英语", "english"),
      allocationSection("体育数据", "sports"), allocationSection("自由探索", "exploration"),
      { title: "任务偏好", fields: [
        field("favoriteTwo", "最想继续的两项", "text", "任务编号与名称"),
        field("leastFavorite", "最不想继续的一项", "text", "任务编号与名称"),
        field("bestButStop", "表现最好但不想继续的一项（如果有）", "text", "没有可以写“无”"),
        field("preferenceReasons", "分别解释原因", "textarea", "区分擅长、喜欢、意义、疲劳和任务形式。", "long")
      ] },
      { title: "三次浏览反思", fields: [
        field("browserProductive", "一次真正产生作品的浏览", "textarea", "触发点、过程、产出、感受和下次改变。", "medium"),
        field("browserRabbitHole", "一次没有明确结果的兔子洞", "textarea", "触发点、过程、最终结果、感受和下次改变。", "medium"),
        field("browserMiddle", "一次介于两者之间的浏览", "textarea", "触发点、过程、产出、感受和下次改变。", "medium")
      ] },
      { title: "无外部评价时的选择", fields: [
        field("withoutEvaluation", "仍愿意连续三个月做什么", "textarea", "给出一个过去真实行为作为证据。", "medium"),
        field("selfReview", "不超过150字的自评", "textarea", "哪项最代表你？哪项最不像平时的你？", "medium")
      ] }
    ]
  }
];

function field(key, label, type, placeholder = "", size = "", options = []) {
  return { key, label, type, placeholder, size, options };
}

function allocationSection(label, key) {
  return {
    title: `10小时分配 · ${label}`,
    className: "inline-grid three",
    fields: [
      field(`alloc_${key}_hours`, `${label}小时`, "number", "0–10"),
      field(`alloc_${key}_output`, `${label}具体产出`, "text", "如果为0小时，可写“不安排”"),
      field(`alloc_${key}_reason`, `${label}为什么值得投入`, "text", "写出选择依据")
    ]
  };
}

const els = {
  welcome: document.querySelector("#welcome"), workspace: document.querySelector("#workspace"),
  startForm: document.querySelector("#start-form"), resumeButton: document.querySelector("#resume-button"),
  startButton: document.querySelector("#start-button"),
  storageMessage: document.querySelector("#storage-message"), studentLabel: document.querySelector("#student-label"),
  taskNav: document.querySelector("#task-nav"), taskContainer: document.querySelector("#task-container"),
  modePill: document.querySelector("#mode-pill"), saveStatus: document.querySelector("#save-status"),
  sessionClock: document.querySelector("#session-clock"), pauseButton: document.querySelector("#pause-button"),
  fullscreenButton: document.querySelector("#fullscreen-button"),
  progressCount: document.querySelector("#progress-count"), progressBar: document.querySelector("#progress-bar"),
  prevTask: document.querySelector("#prev-task"), nextTask: document.querySelector("#next-task"),
  completeTask: document.querySelector("#complete-task"), monitorNote: document.querySelector("#monitor-note"),
  draftExportButton: document.querySelector("#draft-export-button"), finalOpenButton: document.querySelector("#final-open-button"),
  interruptionDialog: document.querySelector("#interruption-dialog"), interruptionForm: document.querySelector("#interruption-form"),
  interruptionCopy: document.querySelector("#interruption-copy"), interruptionReason: document.querySelector("#interruption-reason"),
  interruptionNote: document.querySelector("#interruption-note"), finalDialog: document.querySelector("#final-dialog"),
  finalForm: document.querySelector("#final-form"), finalSummary: document.querySelector("#final-summary"),
  finalCancel: document.querySelector("#final-cancel"), finalNote: document.querySelector("#final-note"),
  toastRegion: document.querySelector("#toast-region")
};

let db;
let state;
let attachments = new Map();
let saveTimer;
let clockTimer;
let lastTick = Date.now();
let lastInputAt = 0;
let pendingInterruption = null;
let blurStartedAt = null;
let enteredFullscreen = false;
let cooldownFinishing = false;

document.addEventListener("DOMContentLoaded", init);

async function init() {
  try {
    db = await openDatabase();
    const existing = await dbGet("state", "draft");
    const storedAttachments = await dbGetAll("attachments");
    storedAttachments.forEach(item => attachments.set(item.id, item));
    if (existing) {
      state = migrateState(existing);
      els.resumeButton.classList.remove("hidden");
      els.resumeButton.textContent = state.isFinal ? "查看已完成记录并再次下载" : "恢复浏览器中的草稿";
      els.startButton.textContent = "开始新的答题（将覆盖现有记录）";
      els.storageMessage.textContent = `发现 ${formatDateTime(state.lastSavedAt)} 保存的${state.isFinal ? "已完成记录" : "草稿"}。`;
    } else {
      els.storageMessage.textContent = "浏览器本地存储已就绪。";
    }
  } catch (error) {
    console.error(error);
    els.storageMessage.textContent = "无法打开浏览器本地存储。请使用最新版 Chrome，并避免无痕窗口。";
    els.startForm.querySelector("button[type=submit]").disabled = true;
  }
  bindGlobalEvents();
}

function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains("state")) database.createObjectStore("state");
      if (!database.objectStoreNames.contains("attachments")) database.createObjectStore("attachments", { keyPath: "id" });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function dbGet(storeName, key) {
  return new Promise((resolve, reject) => {
    const request = db.transaction(storeName, "readonly").objectStore(storeName).get(key);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function dbGetAll(storeName) {
  return new Promise((resolve, reject) => {
    const request = db.transaction(storeName, "readonly").objectStore(storeName).getAll();
    request.onsuccess = () => resolve(request.result || []);
    request.onerror = () => reject(request.error);
  });
}

function dbPut(storeName, value, key) {
  return new Promise((resolve, reject) => {
    const store = db.transaction(storeName, "readwrite").objectStore(storeName);
    const request = key === undefined ? store.put(value) : store.put(value, key);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function dbDelete(storeName, key) {
  return new Promise((resolve, reject) => {
    const request = db.transaction(storeName, "readwrite").objectStore(storeName).delete(key);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

function dbClear(storeName) {
  return new Promise((resolve, reject) => {
    const request = db.transaction(storeName, "readwrite").objectStore(storeName).clear();
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

function createState(formData) {
  const now = new Date().toISOString();
  const initialAnswers = {};
  const taskStats = {};
  for (const task of TASKS) {
    initialAnswers[task.id] = {
      confidenceBefore: 50,
      confidenceAfter: 50,
      willingness: "uncertain",
      initialThought: "",
      failedAttempts: "",
      hardestStep: "",
      moreTime: "",
      toolsUsed: "",
      attachmentIds: []
    };
    taskStats[task.id] = {
      firstOpenedAt: null,
      lastOpenedAt: null,
      activeMs: 0,
      editBursts: 0,
      pasteCount: 0,
      hiddenCount: 0,
      hiddenMs: 0,
      completedAt: null
    };
  }
  return {
    schemaVersion: SCHEMA_VERSION,
    appVersion: APP_VERSION,
    assessmentId: ASSESSMENT_ID,
    sessionId: uuid(),
    student: {
      code: formData.get("studentCode").trim(),
      displayName: formData.get("displayName").trim(),
      energyLevel: Number(formData.get("energyLevel")),
      environment: formData.get("environment")
    },
    acknowledgements: { localOnly: true, sequentialCooldown: true, closedBook: true, processHonesty: true },
    startedAt: now,
    lastSavedAt: now,
    submittedAt: null,
    isFinal: false,
    plannedPause: false,
    finalNote: "",
    finalDeclaration: null,
    currentTaskId: "1",
    completedTasks: [],
    answers: initialAnswers,
    taskStats,
    sessionActiveMs: 0,
    cooldown: null,
    pendingHidden: null,
    activityLog: [{ id: uuid(), type: "session_start", at: now, taskId: "1" }]
  };
}

function migrateState(existing) {
  const next = existing;
  const previousVersion = next.appVersion || "unknown";
  next.schemaVersion = SCHEMA_VERSION;
  next.appVersion = APP_VERSION;
  next.activityLog ||= [];
  next.acknowledgements ||= {};
  next.acknowledgements.sequentialCooldown ??= false;
  next.plannedPause ||= false;
  next.completedTasks ||= [];
  next.sessionActiveMs ||= 0;
  next.cooldown ||= null;
  next.answers ||= {};
  next.taskStats ||= {};
  for (const task of TASKS) {
    next.answers[task.id] ||= {};
    next.answers[task.id].attachmentIds ||= [];
    next.answers[task.id].confidenceBefore ??= 50;
    next.answers[task.id].confidenceAfter ??= 50;
    next.answers[task.id].willingness ||= "uncertain";
    next.taskStats[task.id] ||= { firstOpenedAt:null,lastOpenedAt:null,activeMs:0,editBursts:0,pasteCount:0,hiddenCount:0,hiddenMs:0,completedAt:null };
    next.taskStats[task.id].completedAt ||= null;
  }
  const originalCompleted = [...next.completedTasks];
  const normalizedCompleted = [];
  for (const task of TASKS) {
    if (!originalCompleted.includes(task.id)) break;
    normalizedCompleted.push(task.id);
    next.taskStats[task.id].completedAt ||= next.lastSavedAt || null;
  }
  next.completedTasks = normalizedCompleted;
  if (!next.isFinal && previousVersion !== APP_VERSION) {
    next.cooldown = null;
    next.currentTaskId = TASKS[Math.min(normalizedCompleted.length, TASKS.length - 1)].id;
  } else if (!next.isFinal && !next.cooldown) {
    const currentIndex = TASKS.findIndex(task => task.id === next.currentTaskId);
    const furthestViewableIndex = Math.min(normalizedCompleted.length, TASKS.length - 1);
    if (currentIndex < 0 || currentIndex > furthestViewableIndex) next.currentTaskId = TASKS[furthestViewableIndex].id;
  }
  if (previousVersion !== APP_VERSION) {
    next.activityLog.push({
      id: uuid(), type: "app_migration", at: new Date().toISOString(), taskId: next.currentTaskId,
      fromVersion: previousVersion, toVersion: APP_VERSION,
      completedTasksBefore: originalCompleted, completedTasksAfter: normalizedCompleted
    });
  }
  return next;
}

function bindGlobalEvents() {
  els.startForm.addEventListener("submit", async event => {
    event.preventDefault();
    if (state) {
      const kind = state.isFinal ? "已完成记录" : "未提交草稿";
      const confirmed = window.confirm(`当前浏览器中已有${kind}。开始新的答题会清除现有浏览器记录和附件；请先确认已经下载备份。是否继续？`);
      if (!confirmed) return;
      await dbClear("attachments");
      attachments.clear();
    }
    state = createState(new FormData(els.startForm));
    await saveState(true);
    await enterWorkspace();
  });

  els.resumeButton.addEventListener("click", async () => {
    logEvent("session_resume", { previousLastSavedAt: state.lastSavedAt });
    state.plannedPause = false;
    if (state.pendingHidden) resolveHiddenAfterReload();
    await enterWorkspace();
  });

  els.prevTask.addEventListener("click", () => navigateRelative(-1));
  els.nextTask.addEventListener("click", () => navigateRelative(1));
  els.completeTask.addEventListener("click", toggleCurrentComplete);
  els.draftExportButton.addEventListener("click", () => exportSubmission("draft"));
  els.finalOpenButton.addEventListener("click", openFinalDialog);
  els.finalCancel.addEventListener("click", () => els.finalDialog.close());
  els.finalForm.addEventListener("submit", handleFinalSubmit);
  els.interruptionForm.addEventListener("submit", handleInterruptionReason);
  els.pauseButton.addEventListener("click", pauseSession);
  els.fullscreenButton.addEventListener("click", toggleFullscreen);

  document.addEventListener("visibilitychange", handleVisibilityChange);
  window.addEventListener("blur", () => {
    if (!state || state.isFinal || isCooldownActive() || document.visibilityState !== "visible") return;
    blurStartedAt = Date.now();
  });
  window.addEventListener("focus", () => {
    if (!state || !blurStartedAt) return;
    const durationMs = Date.now() - blurStartedAt;
    if (durationMs > 500) logEvent("window_blur_period", { durationMs });
    blurStartedAt = null;
  });
  document.addEventListener("fullscreenchange", () => {
    if (document.fullscreenElement) {
      enteredFullscreen = true;
      logEvent("fullscreen_enter");
      els.fullscreenButton.textContent = "退出全屏";
    } else {
      els.fullscreenButton.textContent = "专注全屏";
      if (enteredFullscreen && state && !state.isFinal && !isCooldownActive()) {
        logEvent("fullscreen_exit");
        if (currentTask().mode === "closed") showToast("已退出专注全屏，事件已记录。", "warning");
      }
      enteredFullscreen = false;
    }
  });

  document.addEventListener("paste", event => {
    if (!state || state.isFinal || isCooldownActive()) return;
    const task = currentTask();
    if (task.mode !== "closed") return;
    const characterCount = event.clipboardData?.getData("text")?.length || 0;
    state.taskStats[task.id].pasteCount += 1;
    logEvent("paste_in_closed_task", {
      field: event.target?.dataset?.field || null,
      characterCount
    });
    showToast("闭卷任务中的粘贴已记录；如有合理原因，请在工具说明中写明。", "warning");
  });
}

async function enterWorkspace() {
  await finishExpiredCooldown(false);
  els.welcome.classList.add("hidden");
  els.workspace.classList.remove("hidden");
  els.studentLabel.textContent = state.student.displayName || state.student.code;
  els.pauseButton.disabled = state.isFinal;
  lastTick = Date.now();
  startClock();
  renderApp();
}

function renderApp() {
  renderNavigation();
  if (isCooldownActive()) renderCooldown();
  else renderTask();
  updateProgress();
  updateClock();
}

function renderNavigation() {
  let html = "";
  let lastGroup = "";
  const prefixCount = completedPrefixCount();
  const cooling = isCooldownActive();
  for (const [index, task] of TASKS.entries()) {
    if (task.group !== lastGroup) {
      html += `<div class="nav-section">${escapeHtml(task.group)}</div>`;
      lastGroup = task.group;
    }
    const done = state.completedTasks.includes(task.id);
    const unlockedCurrent = !cooling && !state.isFinal && index === prefixCount;
    const canView = state.isFinal || (!cooling && (done || unlockedCurrent));
    const isActive = canView && task.id === state.currentTaskId;
    const status = done ? "✓" : canView ? "→" : "锁";
    html += `<button class="task-link ${isActive ? "active" : ""} ${canView ? "" : "locked"}" data-nav-task="${task.id}" type="button" ${canView ? "" : "disabled"}>
      <span class="task-number">${task.id}</span><span class="task-link-title">${escapeHtml(task.title)}</span><span class="task-check">${status}</span>
    </button>`;
  }
  els.taskNav.innerHTML = html;
  els.taskNav.querySelectorAll("[data-nav-task]").forEach(button => {
    button.addEventListener("click", () => navigateTask(button.dataset.navTask));
  });
}

function renderCooldown() {
  const cooldown = state.cooldown;
  const afterTask = TASKS.find(task => task.id === cooldown.afterTaskId);
  const nextTask = TASKS.find(task => task.id === cooldown.nextTaskId);
  els.modePill.textContent = "强制休息";
  els.modePill.className = "mode-pill rest";
  els.monitorNote.classList.add("hidden");
  els.taskContainer.innerHTML = `
    <section class="cooldown-screen" aria-labelledby="cooldown-title">
      <div class="cooldown-orbit" aria-hidden="true"><span>休</span></div>
      <div class="eyebrow">MANDATORY REST</div>
      <h1 id="cooldown-title">本题已封存，休息一下</h1>
      <p>任务 ${escapeHtml(afterTask.id)}「${escapeHtml(afterTask.title)}」已经提交并转为只读。休息结束前，不能查看或作答任何题目。</p>
      <div id="cooldown-countdown" class="cooldown-countdown">${formatCountdown(cooldownRemainingMs())}</div>
      <div class="cooldown-next"><span>下一题</span><strong>任务 ${escapeHtml(nextTask.id)} · ${escapeHtml(nextTask.title)}</strong></div>
      <p class="cooldown-tip">倒计时按真实时间运行。可以关闭页面或点击“暂停本次”，稍后用同一浏览器和地址恢复。</p>
    </section>`;
  els.prevTask.disabled = true;
  els.nextTask.disabled = true;
  els.completeTask.disabled = true;
  els.completeTask.textContent = "休息结束后解锁下一题";
  els.completeTask.classList.remove("done");
  els.draftExportButton.disabled = false;
  updateFinalButton();
}

function renderTask() {
  const task = currentTask();
  const taskLocked = state.completedTasks.includes(task.id);
  const answers = state.answers[task.id];
  const stats = state.taskStats[task.id];
  const now = new Date().toISOString();
  if (!stats.firstOpenedAt) stats.firstOpenedAt = now;
  stats.lastOpenedAt = now;

  const modeLabel = task.mode === "closed" ? "闭卷任务" : task.mode === "open" ? "开放资料" : "反思任务";
  els.modePill.textContent = modeLabel;
  els.modePill.className = `mode-pill ${task.mode === "closed" ? "closed" : "open"}`;
  els.monitorNote.classList.toggle("hidden", task.mode !== "closed");
  els.monitorNote.textContent = "闭卷提醒：请留在本页面独立完成。页面离开与粘贴只记录客观事件，不会自动判定作弊。";

  let sectionsHtml = "";
  for (const section of task.sections) {
    const fieldsHtml = section.fields.map(item => renderField(task.id, item, answers[item.key])).join("");
    sectionsHtml += `<section class="answer-section"><h2>${escapeHtml(section.title)}</h2><div class="answer-grid ${section.className || ""}">${fieldsHtml}</div></section>`;
  }

  const commonHtml = renderCommonReflection(task, answers);
  const attachmentHtml = renderAttachments(task.id);
  const submittedBanner = state.isFinal
    ? `<div class="submitted-banner"><strong>这份记录已经最终确认。</strong>页面已设为只读；可以再次下载相同状态的 JSON。</div>`
    : taskLocked
      ? `<div class="submitted-banner"><strong>本题已提交并封存。</strong>答案只能查看，不能再修改。</div>`
      : "";
  const allocationSummary = task.id === "8" ? `<div id="allocation-total" class="allocation-total" role="status"></div>` : "";

  els.taskContainer.innerHTML = `
    ${submittedBanner}
    <header class="task-header">
      <div class="task-kicker"><span>任务 ${task.id}</span><span>·</span><span>${modeLabel}</span></div>
      <h1>${escapeHtml(task.title)}</h1>
      <div class="task-meta"><span>建议 ${task.recommendedMinutes} 分钟</span><span>本项可见作答 ${formatDuration(stats.activeMs)}</span></div>
      <div class="task-intro">${escapeHtml(task.intro)}</div>
    </header>
    <section class="prompt-card"><h2>题目</h2>${task.promptHtml}</section>
    ${allocationSummary}
    ${sectionsHtml}
    ${commonHtml}
    ${attachmentHtml}
  `;

  bindTaskInputs();
  if (task.id === "8") updateAllocationTotal();
  const taskIndex = TASKS.findIndex(item => item.id === task.id);
  const prefixCount = completedPrefixCount();
  els.prevTask.disabled = taskIndex === 0;
  els.nextTask.disabled = taskIndex >= prefixCount || taskIndex === TASKS.length - 1;
  els.completeTask.textContent = taskLocked
    ? "本题已提交并锁定"
    : task.id === TASKS[TASKS.length - 1].id
      ? "提交第8题并开放导出"
      : "提交本题并开始30分钟休息";
  els.completeTask.classList.toggle("done", taskLocked);
  els.completeTask.disabled = state.isFinal || taskLocked || taskIndex !== prefixCount;
  updateFinalButton();
  els.draftExportButton.disabled = state.isFinal;
  if (state.isFinal || taskLocked) disableTaskForm();
  logEvent("task_open", { taskId: task.id }, false);
  scheduleSave();
}

function renderField(taskId, item, value) {
  const id = `task-${taskId}-${item.key}`;
  const safeValue = value ?? "";
  if (item.type === "textarea") {
    return `<label for="${id}"><span class="field-label"><span>${escapeHtml(item.label)}</span></span>
      <textarea id="${id}" class="${item.size || ""}" data-task="${taskId}" data-field="${item.key}" placeholder="${escapeAttr(item.placeholder)}">${escapeHtml(safeValue)}</textarea></label>`;
  }
  if (item.type === "select") {
    const options = [`<option value="">请选择</option>`, ...item.options.map(option => `<option value="${escapeAttr(option.value)}" ${safeValue === option.value ? "selected" : ""}>${escapeHtml(option.label)}</option>`)].join("");
    return `<label for="${id}"><span>${escapeHtml(item.label)}</span><select id="${id}" data-task="${taskId}" data-field="${item.key}">${options}</select></label>`;
  }
  if (item.type === "number") {
    return `<label for="${id}"><span>${escapeHtml(item.label)}</span><input id="${id}" type="number" min="0" max="10" step="0.5" value="${escapeAttr(safeValue)}" data-task="${taskId}" data-field="${item.key}" placeholder="${escapeAttr(item.placeholder)}"></label>`;
  }
  return `<label for="${id}"><span>${escapeHtml(item.label)}</span><input id="${id}" type="text" value="${escapeAttr(safeValue)}" data-task="${taskId}" data-field="${item.key}" placeholder="${escapeAttr(item.placeholder)}"></label>`;
}

function renderCommonReflection(task, answers) {
  return `<section class="reflection-card">
    <h2>过程与自我观察</h2>
    <div class="answer-grid">
      <div class="inline-grid">
        ${renderRange(task.id, "confidenceBefore", "完成前信心", answers.confidenceBefore)}
        ${renderRange(task.id, "confidenceAfter", "当前信心", answers.confidenceAfter)}
      </div>
      <label><span>是否愿意再花一小时继续</span><select data-task="${task.id}" data-field="willingness">
        <option value="yes" ${answers.willingness === "yes" ? "selected" : ""}>愿意</option>
        <option value="uncertain" ${answers.willingness === "uncertain" ? "selected" : ""}>不确定</option>
        <option value="no" ${answers.willingness === "no" ? "selected" : ""}>不愿意</option>
      </select></label>
      ${renderField(task.id, field("initialThought", "最初思路", "textarea", "开始时最先想到什么？", "medium"), answers.initialThought)}
      ${renderField(task.id, field("failedAttempts", "失败尝试或改动", "textarea", "不要删除有代表性的错误路线。", "medium"), answers.failedAttempts)}
      ${renderField(task.id, field("hardestStep", "最困难的一步", "textarea", "卡在哪里？为什么？", "medium"), answers.hardestStep)}
      ${renderField(task.id, field("moreTime", "如果再给15分钟", "textarea", "你会验证、修改或补充什么？", "medium"), answers.moreTime)}
      ${renderField(task.id, field("toolsUsed", task.mode === "closed" ? "工具或外部帮助说明" : "使用的来源、工具或帮助概述", "textarea", task.mode === "closed" ? "没有可写“无”；如有误用或特殊情况，请如实说明。" : "详细来源日志仍写在作品部分。", "medium"), answers.toolsUsed)}
    </div>
  </section>`;
}

function renderRange(taskId, key, label, value) {
  const normalized = Number.isFinite(Number(value)) ? Number(value) : 50;
  return `<label><span>${escapeHtml(label)}（0–100）</span><div class="range-wrap">
    <input type="range" min="0" max="100" step="5" value="${normalized}" data-task="${taskId}" data-field="${key}">
    <output class="range-value">${normalized}</output>
  </div></label>`;
}

function renderAttachments(taskId) {
  const ids = state.answers[taskId].attachmentIds || [];
  const items = ids.map(id => attachments.get(id)).filter(Boolean);
  const list = items.map(item => `<div class="attachment-item">
    <div><strong>${escapeHtml(item.name)}</strong><small>${escapeHtml(item.type || "未知类型")} · ${formatBytes(item.size)}</small></div>
    <button class="remove-attachment" type="button" data-remove-attachment="${item.id}">移除</button>
  </div>`).join("");
  return `<section class="attachment-card">
    <h2>附件</h2>
    <div class="attachment-drop">
      <div>可加入手绘照片、PDF、图表、代码文件或任务5录音。附件会以 Base64 嵌入最终 JSON。</div>
      <small>单个文件最多8 MB；全部附件合计最多30 MB。</small>
      <input type="file" data-attachment-task="${taskId}" accept="image/*,audio/*,application/pdf,text/plain,.csv,.json,.py,.js" multiple ${state.isFinal ? "disabled" : ""}>
    </div>
    <div class="attachment-list">${list || "<small>尚未添加附件。</small>"}</div>
  </section>`;
}

function bindTaskInputs() {
  els.taskContainer.querySelectorAll("[data-task][data-field]").forEach(input => {
    const handler = () => {
      const taskId = input.dataset.task;
      const fieldKey = input.dataset.field;
      let value = input.value;
      if (input.type === "number") value = value === "" ? "" : Number(value);
      if (input.type === "range") {
        value = Number(value);
        input.parentElement.querySelector("output").textContent = value;
      }
      state.answers[taskId][fieldKey] = value;
      if (taskId === "8" && fieldKey.startsWith("alloc_") && fieldKey.endsWith("_hours")) updateAllocationTotal();
      registerEditBurst(taskId);
      scheduleSave();
    };
    input.addEventListener(input.tagName === "SELECT" ? "change" : "input", handler);
  });

  els.taskContainer.querySelectorAll("[data-attachment-task]").forEach(input => {
    input.addEventListener("change", () => addAttachments(input.dataset.attachmentTask, input.files));
  });
  els.taskContainer.querySelectorAll("[data-remove-attachment]").forEach(button => {
    button.addEventListener("click", () => removeAttachment(button.dataset.removeAttachment));
  });
}

function updateAllocationTotal() {
  const target = document.querySelector("#allocation-total");
  if (!target || !state) return;
  const answer = state.answers["8"] || {};
  const keys = ["math", "science", "debate", "english", "sports", "exploration"];
  const total = keys.reduce((sum, key) => sum + (Number(answer[`alloc_${key}_hours`]) || 0), 0);
  const matches = Math.abs(total - 10) < 0.001;
  target.className = `allocation-total ${matches ? "valid" : "warning"}`;
  target.textContent = matches ? "时间分配合计 10 小时。" : `时间分配当前合计 ${total} 小时，需要调整为 10 小时。`;
}

function registerEditBurst(taskId) {
  const now = Date.now();
  if (now - lastInputAt > 3000) state.taskStats[taskId].editBursts += 1;
  lastInputAt = now;
}

function disableTaskForm() {
  els.taskContainer.querySelectorAll("input, textarea, select, button.remove-attachment").forEach(node => node.disabled = true);
}

function navigateRelative(delta) {
  const index = TASKS.findIndex(task => task.id === state.currentTaskId);
  const next = TASKS[index + delta];
  if (next) navigateTask(next.id);
}

function navigateTask(taskId) {
  const index = TASKS.findIndex(task => task.id === taskId);
  if (index < 0) return;
  if (isCooldownActive()) {
    showToast("当前处于30分钟强制休息，倒计时结束后才能打开题目。", "warning");
    return;
  }
  const prefixCount = completedPrefixCount();
  if (!state.isFinal && index > prefixCount) {
    showToast("请先完成并提交当前题目。", "warning");
    return;
  }
  state.currentTaskId = taskId;
  renderApp();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function currentTask() {
  return TASKS.find(task => task.id === state.currentTaskId) || TASKS[0];
}

function completedPrefixCount() {
  if (!state) return 0;
  let count = 0;
  for (const task of TASKS) {
    if (!state.completedTasks.includes(task.id)) break;
    count += 1;
  }
  return count;
}

function cooldownRemainingMs() {
  if (!state?.cooldown?.endsAt) return 0;
  return Math.max(0, new Date(state.cooldown.endsAt).getTime() - Date.now());
}

function isCooldownActive() {
  return Boolean(state?.cooldown && cooldownRemainingMs() > 0);
}

async function finishExpiredCooldown(shouldRender = true) {
  if (!state?.cooldown || cooldownRemainingMs() > 0 || cooldownFinishing) return false;
  cooldownFinishing = true;
  const endedCooldown = structuredCloneSafe(state.cooldown);
  try {
    state.cooldown = null;
    state.currentTaskId = endedCooldown.nextTaskId;
    logEvent("cooldown_end", {
      taskId: endedCooldown.nextTaskId,
      cooldownId: endedCooldown.id,
      afterTaskId: endedCooldown.afterTaskId,
      nextTaskId: endedCooldown.nextTaskId,
      scheduledEndsAt: endedCooldown.endsAt,
      unlockedAt: new Date().toISOString()
    }, false);
    await saveState(true);
    if (shouldRender) renderApp();
    showToast(`休息结束，任务 ${endedCooldown.nextTaskId} 已解锁。`, "");
    return true;
  } finally {
    cooldownFinishing = false;
  }
}

function updateFinalButton() {
  if (state.isFinal) {
    els.finalOpenButton.disabled = false;
    els.finalOpenButton.textContent = "再次下载最终 JSON";
    return;
  }
  const completedCount = completedPrefixCount();
  const ready = completedCount === TASKS.length && !isCooldownActive();
  els.finalOpenButton.disabled = !ready;
  els.finalOpenButton.textContent = ready
    ? "最终确认与导出 JSON"
    : `完成全部题目后可导出（${completedCount}/${TASKS.length}）`;
}

async function toggleCurrentComplete() {
  const id = state.currentTaskId;
  const task = currentTask();
  const expectedId = TASKS[completedPrefixCount()]?.id;
  if (state.isFinal || state.completedTasks.includes(id) || id !== expectedId || isCooldownActive()) return;

  const missing = missingFieldsForTask(task);
  if (missing.length) {
    showToast(`还有 ${missing.length} 个回答框未填写。不会也请写出尝试、卡点或“无”。`, "warning");
    const first = els.taskContainer.querySelector(`[data-field="${CSS.escape(missing[0].key)}"]`);
    if (first) {
      first.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => first.focus(), 350);
    }
    return;
  }
  if (task.id === "8" && Math.abs(allocationHoursTotal() - 10) > 0.001) {
    showToast("任务8的时间分配必须合计10小时。", "warning");
    document.querySelector("#allocation-total")?.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  const isLast = task.id === TASKS[TASKS.length - 1].id;
  const confirmed = window.confirm(isLast
    ? "提交后第8题将永久锁定，随后可以导出最终JSON。确认提交？"
    : "提交后本题将永久锁定，并立即开始30分钟强制休息。休息结束前不能打开下一题。确认提交？");
  if (!confirmed) return;

  const now = new Date();
  state.completedTasks.push(id);
  state.taskStats[id].completedAt = now.toISOString();
  logEvent("task_submit_locked", { completedAt: now.toISOString() }, false);

  if (isLast) {
    state.cooldown = null;
    showToast("八项任务均已提交，可以进行最终确认与JSON导出。", "");
  } else {
    const nextTask = TASKS[TASKS.findIndex(item => item.id === id) + 1];
    state.cooldown = {
      id: uuid(),
      afterTaskId: id,
      nextTaskId: nextTask.id,
      startedAt: now.toISOString(),
      endsAt: new Date(now.getTime() + COOLDOWN_MS).toISOString(),
      durationMs: COOLDOWN_MS
    };
    logEvent("cooldown_start", {
      cooldownId: state.cooldown.id,
      afterTaskId: id,
      nextTaskId: nextTask.id,
      startedAt: state.cooldown.startedAt,
      endsAt: state.cooldown.endsAt,
      durationMs: COOLDOWN_MS
    }, false);
  }
  await saveState(true);
  renderApp();
}

function missingFieldsForTask(task) {
  const answer = state.answers[task.id] || {};
  const required = task.sections.flatMap(section => section.fields.map(item => ({ key: item.key, label: item.label })));
  required.push(
    { key: "initialThought", label: "最初思路" },
    { key: "failedAttempts", label: "失败尝试或改动" },
    { key: "hardestStep", label: "最困难的一步" },
    { key: "moreTime", label: "如果再给15分钟" },
    { key: "toolsUsed", label: "工具或帮助说明" }
  );
  return required.filter(item => {
    const value = answer[item.key];
    return value === undefined || value === null || String(value).trim() === "";
  });
}

function allocationHoursTotal() {
  const answer = state.answers["8"] || {};
  return ["math", "science", "debate", "english", "sports", "exploration"]
    .reduce((sum, key) => sum + (Number(answer[`alloc_${key}_hours`]) || 0), 0);
}

function updateProgress() {
  const count = state.completedTasks.length;
  els.progressCount.textContent = `${count} / ${TASKS.length}`;
  els.progressBar.style.width = `${(count / TASKS.length) * 100}%`;
}

function startClock() {
  clearInterval(clockTimer);
  clockTimer = setInterval(() => {
    const now = Date.now();
    const delta = Math.min(now - lastTick, 2000);
    lastTick = now;
    if (state?.cooldown && cooldownRemainingMs() <= 0) {
      finishExpiredCooldown();
      return;
    }
    const isActiveTick = state && !state.isFinal && !isCooldownActive() && document.visibilityState === "visible";
    if (isActiveTick) {
      state.sessionActiveMs += delta;
      state.taskStats[state.currentTaskId].activeMs += delta;
    }
    updateClock();
    if (isActiveTick && Math.floor(state.sessionActiveMs / 1000) % 10 === 0) scheduleSave();
  }, 1000);
}

function updateClock() {
  if (!state) return;
  if (isCooldownActive()) {
    const countdown = formatCountdown(cooldownRemainingMs());
    els.sessionClock.textContent = `休息 ${countdown}`;
    const cooldownCounter = document.querySelector("#cooldown-countdown");
    if (cooldownCounter) cooldownCounter.textContent = countdown;
    return;
  }
  els.sessionClock.textContent = formatClock(state.sessionActiveMs);
  const meta = els.taskContainer.querySelector(".task-meta span:nth-child(2)");
  if (meta) meta.textContent = `本项可见作答 ${formatDuration(state.taskStats[state.currentTaskId].activeMs)}`;
}

function scheduleSave() {
  if (!state || !db) return;
  els.saveStatus.textContent = "保存中…";
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => saveState(), 650);
}

async function saveState(immediate = false) {
  if (!state || !db) return;
  if (immediate) clearTimeout(saveTimer);
  state.lastSavedAt = new Date().toISOString();
  try {
    await dbPut("state", state, "draft");
    els.saveStatus.textContent = "已保存";
  } catch (error) {
    console.error(error);
    els.saveStatus.textContent = "保存失败";
    showToast("浏览器暂存失败，请立即下载草稿备份。", "warning");
  }
}

function logEvent(type, details = {}, save = true) {
  if (!state) return;
  state.activityLog.push({
    id: uuid(), type, at: new Date().toISOString(), taskId: details.taskId || state.currentTaskId,
    ...details
  });
  if (state.activityLog.length > 5000) state.activityLog = state.activityLog.slice(-5000);
  if (save) scheduleSave();
}

async function handleVisibilityChange() {
  if (!state || state.isFinal || state.plannedPause || isCooldownActive()) return;
  const task = currentTask();
  if (document.visibilityState === "hidden") {
    if (task.mode !== "closed") return;
    const hidden = { id: uuid(), taskId: task.id, hiddenAt: new Date().toISOString(), hiddenAtMs: Date.now() };
    state.pendingHidden = hidden;
    pendingInterruption = hidden;
    logEvent("page_hidden", { interruptionId: hidden.id }, false);
    await saveState(true);
    return;
  }

  const hidden = pendingInterruption || state.pendingHidden;
  if (!hidden) return;
  const durationMs = Math.max(0, Date.now() - hidden.hiddenAtMs);
  state.taskStats[hidden.taskId].hiddenCount += 1;
  state.taskStats[hidden.taskId].hiddenMs += durationMs;
  logEvent("page_visible", { interruptionId: hidden.id, taskId: hidden.taskId, durationMs }, false);
  pendingInterruption = { ...hidden, durationMs };
  state.pendingHidden = null;
  await saveState(true);
  if (durationMs >= 2000) showInterruptionDialog(pendingInterruption);
  else pendingInterruption = null;
}

function resolveHiddenAfterReload() {
  const hidden = state.pendingHidden;
  if (!hidden) return;
  const durationMs = Math.max(0, Date.now() - hidden.hiddenAtMs);
  state.taskStats[hidden.taskId].hiddenCount += 1;
  state.taskStats[hidden.taskId].hiddenMs += durationMs;
  logEvent("page_return_after_reload", { interruptionId: hidden.id, taskId: hidden.taskId, durationMs }, false);
  pendingInterruption = { ...hidden, durationMs };
  state.pendingHidden = null;
  if (durationMs >= 2000) setTimeout(() => showInterruptionDialog(pendingInterruption), 350);
}

function showInterruptionDialog(interruption) {
  if (!interruption || els.interruptionDialog.open) return;
  els.interruptionCopy.textContent = `闭卷任务期间页面离开了约 ${formatDuration(interruption.durationMs)}。系统只记录客观事件，请选择最接近的原因。`;
  els.interruptionReason.value = "accidental";
  els.interruptionNote.value = "";
  els.interruptionDialog.showModal();
}

function handleInterruptionReason(event) {
  event.preventDefault();
  if (!pendingInterruption) {
    els.interruptionDialog.close();
    return;
  }
  logEvent("interruption_explained", {
    interruptionId: pendingInterruption.id,
    taskId: pendingInterruption.taskId,
    durationMs: pendingInterruption.durationMs,
    reason: els.interruptionReason.value,
    note: els.interruptionNote.value.trim()
  });
  pendingInterruption = null;
  els.interruptionDialog.close();
  showToast("页面离开原因已记录，可以继续作答。", "warning");
}

async function pauseSession() {
  if (!state || state.isFinal) return;
  state.plannedPause = true;
  state.pendingHidden = null;
  pendingInterruption = null;
  logEvent("planned_pause", {}, false);
  await saveState(true);
  clearInterval(clockTimer);
  els.workspace.classList.add("hidden");
  els.welcome.classList.remove("hidden");
  els.resumeButton.classList.remove("hidden");
  els.resumeButton.textContent = "继续当前草稿";
  els.startButton.textContent = "开始新的答题（将覆盖现有记录）";
  els.storageMessage.textContent = `草稿已于 ${formatDateTime(state.lastSavedAt)} 保存在当前浏览器。`;
}

async function toggleFullscreen() {
  try {
    if (!document.fullscreenElement) await document.documentElement.requestFullscreen();
    else await document.exitFullscreen();
  } catch (error) {
    showToast("当前浏览器不支持或未允许全屏；仍可继续答题。", "warning");
  }
}

async function addAttachments(taskId, fileList) {
  const files = Array.from(fileList || []);
  if (!files.length) return;
  const currentTotal = Array.from(attachments.values()).reduce((sum, item) => sum + item.size, 0);
  let runningTotal = currentTotal;
  for (const file of files) {
    if (file.size > MAX_ATTACHMENT_BYTES) {
      showToast(`${file.name} 超过8 MB，未添加。`, "warning");
      continue;
    }
    if (runningTotal + file.size > MAX_TOTAL_ATTACHMENT_BYTES) {
      showToast("全部附件将超过30 MB，后续文件未添加。", "warning");
      break;
    }
    const item = {
      id: uuid(), taskId, name: file.name, type: file.type || "application/octet-stream",
      size: file.size, addedAt: new Date().toISOString(), dataUrl: await readFileAsDataUrl(file)
    };
    await dbPut("attachments", item);
    attachments.set(item.id, item);
    state.answers[taskId].attachmentIds.push(item.id);
    runningTotal += file.size;
    logEvent("attachment_add", { taskId, attachmentId: item.id, name: item.name, type: item.type, size: item.size });
  }
  await saveState(true);
  renderTask();
}

async function removeAttachment(id) {
  const item = attachments.get(id);
  if (!item) return;
  if (!window.confirm(`确认移除附件“${item.name}”？此操作只影响浏览器中的草稿。`)) return;
  await dbDelete("attachments", id);
  attachments.delete(id);
  state.answers[item.taskId].attachmentIds = state.answers[item.taskId].attachmentIds.filter(itemId => itemId !== id);
  logEvent("attachment_remove", { taskId: item.taskId, attachmentId: id, name: item.name });
  await saveState(true);
  renderTask();
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

function openFinalDialog() {
  if (state.isFinal) {
    exportSubmission("final");
    return;
  }
  if (isCooldownActive() || completedPrefixCount() !== TASKS.length) {
    showToast(`全部8题依次提交后才能最终确认。当前已完成 ${completedPrefixCount()} 题。`, "warning");
    return;
  }
  const incomplete = TASKS.filter(task => !state.completedTasks.includes(task.id));
  const emptyFields = countEmptyFields();
  const hidden = Object.values(state.taskStats).reduce((sum, item) => sum + item.hiddenCount, 0);
  const paste = Object.values(state.taskStats).reduce((sum, item) => sum + item.pasteCount, 0);
  els.finalSummary.innerHTML = `
    <strong>${state.completedTasks.length} / ${TASKS.length} 题已提交</strong><br>
    ${incomplete.length ? `未提交：${incomplete.map(item => `任务${item.id}`).join("、")}<br>` : ""}
    仍有 ${emptyFields} 个结构化回答框为空；页面离开 ${hidden} 次；闭卷粘贴 ${paste} 次。
  `;
  els.finalNote.value = state.finalNote || "";
  ["#final-review", "#final-help", "#final-log"].forEach(selector => document.querySelector(selector).checked = false);
  els.finalDialog.showModal();
}

async function handleFinalSubmit(event) {
  event.preventDefault();
  if (isCooldownActive() || completedPrefixCount() !== TASKS.length) {
    els.finalDialog.close();
    showToast("题目尚未全部依次提交，不能生成最终文件。", "warning");
    return;
  }
  const required = ["#final-review", "#final-help", "#final-log"].map(selector => document.querySelector(selector));
  if (required.some(input => !input.checked)) {
    showToast("请完成三项最终确认。", "warning");
    return;
  }
  state.finalNote = els.finalNote.value.trim();
  state.finalDeclaration = {
    reviewed: true, externalHelpDisclosed: true, activityLogUnderstood: true,
    confirmedAt: new Date().toISOString()
  };
  state.submittedAt = state.finalDeclaration.confirmedAt;
  state.isFinal = true;
  logEvent("final_confirm", { completedTaskCount: state.completedTasks.length }, false);
  await saveState(true);
  els.finalDialog.close();
  renderApp();
  await exportSubmission("final");
  showToast("最终 JSON 已生成。请确认浏览器下载列表中可以找到文件。", "");
}

function countEmptyFields() {
  let count = 0;
  for (const task of TASKS) {
    for (const section of task.sections) {
      for (const item of section.fields) {
        const value = state.answers[task.id][item.key];
        if (value === undefined || value === null || String(value).trim() === "") count += 1;
      }
    }
  }
  return count;
}

async function exportSubmission(type) {
  if (!state) return;
  if (type === "draft") {
    logEvent("draft_export", {}, false);
    await saveState(true);
  } else if (!state.isFinal) {
    openFinalDialog();
    return;
  }
  els.saveStatus.textContent = "正在生成…";
  const payload = await buildPayload(type);
  const json = JSON.stringify(payload, null, 2);
  const blob = new Blob([json], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const suffix = type === "final" ? "final" : "draft";
  link.href = url;
  link.download = `${sanitizeFilename(state.student.code)}_learning_diagnostic_${dateStamp()}_${suffix}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  els.saveStatus.textContent = "已保存";
}

async function buildPayload(type) {
  const taskPayloads = TASKS.map(task => {
    const answer = structuredCloneSafe(state.answers[task.id]);
    const attachmentPayload = (answer.attachmentIds || []).map(id => attachments.get(id)).filter(Boolean);
    delete answer.attachmentIds;
    return {
      id: task.id,
      title: task.title,
      mode: task.mode,
      recommendedMinutes: task.recommendedMinutes,
      promptText: htmlToText(task.promptHtml),
      markedComplete: state.completedTasks.includes(task.id),
      answers: answer,
      process: structuredCloneSafe(state.taskStats[task.id]),
      attachments: attachmentPayload
    };
  });

  const monitorSummary = {
    pageHiddenCount: sumStats("hiddenCount"),
    pageHiddenMs: sumStats("hiddenMs"),
    closedTaskPasteCount: sumStats("pasteCount"),
    fullscreenExitCount: state.activityLog.filter(item => item.type === "fullscreen_exit").length,
    note: "页面状态日志只能说明浏览器观察到的事件，不能单独证明或否定作弊。"
  };

  const base = {
    schemaVersion: SCHEMA_VERSION,
    appVersion: APP_VERSION,
    exportType: type,
    exportedAt: new Date().toISOString(),
    assessment: {
      id: ASSESSMENT_ID,
      title: "学习潜力诊断任务包",
      taskCount: TASKS.length,
      evaluatorMode: "manual",
      sequencePolicy: {
        strictOrder: true,
        completedTasksReadOnly: true,
        cooldownAfterTasks: TASKS.slice(0, -1).map(task => task.id),
        cooldownMs: COOLDOWN_MS
      }
    },
    student: structuredCloneSafe(state.student),
    acknowledgements: structuredCloneSafe(state.acknowledgements),
    session: {
      sessionId: state.sessionId,
      startedAt: state.startedAt,
      lastSavedAt: state.lastSavedAt,
      submittedAt: state.submittedAt,
      activeMs: state.sessionActiveMs,
      completedTaskIds: [...state.completedTasks],
      cooldown: structuredCloneSafe(state.cooldown),
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || null
    },
    finalDeclaration: structuredCloneSafe(state.finalDeclaration),
    finalNote: state.finalNote || "",
    monitorSummary,
    tasks: taskPayloads,
    activityLog: structuredCloneSafe(state.activityLog)
  };
  const sha256 = await sha256Hex(JSON.stringify(base));
  return {
    ...base,
    integrity: {
      algorithm: "SHA-256",
      digestOfPayloadWithoutIntegrity: sha256,
      purpose: "用于发现导出后文件的意外修改，不代表防作弊或身份认证。"
    }
  };
}

function sumStats(key) {
  return Object.values(state.taskStats).reduce((sum, item) => sum + (Number(item[key]) || 0), 0);
}

async function sha256Hex(text) {
  if (!crypto.subtle) return null;
  const bytes = new TextEncoder().encode(text);
  const hash = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(hash)).map(byte => byte.toString(16).padStart(2, "0")).join("");
}

function htmlToText(html) {
  const temp = document.createElement("div");
  temp.innerHTML = html;
  return temp.innerText.replace(/\n{3,}/g, "\n\n").trim();
}

function structuredCloneSafe(value) {
  return window.structuredClone ? structuredClone(value) : JSON.parse(JSON.stringify(value));
}

function showToast(message, kind = "") {
  const toast = document.createElement("div");
  toast.className = `toast ${kind}`;
  toast.textContent = message;
  els.toastRegion.appendChild(toast);
  setTimeout(() => toast.remove(), 4800);
}

function formatClock(ms) {
  const seconds = Math.floor(ms / 1000);
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remain = seconds % 60;
  return [hours, minutes, remain].map(item => String(item).padStart(2, "0")).join(":");
}

function formatCountdown(ms) {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const parts = hours > 0 ? [hours, minutes, seconds] : [minutes, seconds];
  return parts.map(item => String(item).padStart(2, "0")).join(":");
}

function formatDuration(ms) {
  const seconds = Math.max(0, Math.round(ms / 1000));
  if (seconds < 60) return `${seconds}秒`;
  const minutes = Math.floor(seconds / 60);
  const remain = seconds % 60;
  if (minutes < 60) return `${minutes}分${remain ? `${remain}秒` : ""}`;
  const hours = Math.floor(minutes / 60);
  return `${hours}小时${minutes % 60}分`;
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

function formatDateTime(value) {
  if (!value) return "未知时间";
  try { return new Date(value).toLocaleString("zh-CN", { hour12: false }); }
  catch { return value; }
}

function dateStamp() {
  const now = new Date();
  return `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}_${String(now.getHours()).padStart(2, "0")}${String(now.getMinutes()).padStart(2, "0")}`;
}

function sanitizeFilename(value) {
  return (value || "student").replace(/[^a-zA-Z0-9_-]+/g, "_").slice(0, 48) || "student";
}

function uuid() {
  return crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>'"]/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"}[char]));
}

function escapeAttr(value) {
  return escapeHtml(value).replace(/`/g, "&#96;");
}
