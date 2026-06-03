const STORAGE_KEY = "bassCreatorStudio:v1";

const difficulties = [
  { value: "1", label: "Lv.1 超初心者" },
  { value: "2", label: "Lv.2 初心者" },
  { value: "3", label: "Lv.3 少し難しい" },
  { value: "4", label: "Lv.4 挑戦中" },
  { value: "5", label: "Lv.5 かなり難しい" }
];

const videoTypes = [
  "練習記録",
  "曲チャレンジ",
  "初心者向け解説",
  "失敗・改善記録",
  "機材紹介",
  "振り返り",
  "Shorts"
];

const priorities = ["High", "Medium", "Low"];

const statuses = [
  "アイデア",
  "撮影予定",
  "撮影済み",
  "編集中",
  "公開準備中",
  "公開済み"
];

const checklistItems = [
  "タイトルを決めた",
  "概要欄を書いた",
  "タグを設定した",
  "サムネイルを用意した",
  "音量バランスを確認した",
  "ベース音が聞こえるか確認した",
  "指板や手元が見えるか確認した",
  "曲名や練習テーマを明記した",
  "BPMや難易度を記録した",
  "著作権に注意した",
  "公開日時を決めた"
];

const sampleState = {
  practiceLogs: [
    {
      id: "log-1",
      date: "2026-05-29",
      title: "8分音符の粒をそろえる",
      songName: "Stand By Me",
      bpm: 82,
      difficulty: "2",
      practiceMinutes: 45,
      whatWentWell: "ルート音の移動は安定してきた。",
      whatWasHard: "小節の終わりで少し走る。",
      insight: "クリックを裏で感じると落ち着く。",
      nextAction: "BPM86で同じフレーズを録る。",
      createdAt: "2026-05-29T10:00:00.000Z",
      updatedAt: "2026-05-29T10:00:00.000Z"
    },
    {
      id: "log-2",
      date: "2026-05-31",
      title: "スライド入りフレーズ練習",
      songName: "丸の内サディスティック",
      bpm: 76,
      difficulty: "4",
      practiceMinutes: 60,
      whatWentWell: "ゆっくりなら音程が取りやすくなった。",
      whatWasHard: "左手の移動でノイズが出る。",
      insight: "右手のミュートを先に意識する。",
      nextAction: "手元アップで撮影して確認する。",
      createdAt: "2026-05-31T10:00:00.000Z",
      updatedAt: "2026-05-31T10:00:00.000Z"
    },
    {
      id: "log-3",
      date: "2026-06-02",
      title: "16分音符のリズム矯正",
      songName: "オリジナル練習リフ",
      bpm: 70,
      difficulty: "3",
      practiceMinutes: 35,
      whatWentWell: "2拍目までは安定。",
      whatWasHard: "4拍目でピッキングが崩れる。",
      insight: "速くする前に休符をきれいにする。",
      nextAction: "BPM70でShorts用に比較動画を撮る。",
      createdAt: "2026-06-02T10:00:00.000Z",
      updatedAt: "2026-06-02T10:00:00.000Z"
    }
  ],
  videoIdeas: [
    {
      id: "idea-1",
      title: "ベース初心者が8分音符をBPM82で整えるまで",
      theme: "地味だけど大事なリズム練習",
      songName: "Stand By Me",
      difficulty: "2",
      bpm: 82,
      type: "練習記録",
      priority: "High",
      status: "編集中",
      plannedPublishDate: "2026-06-05",
      relatedPracticeLogIds: ["log-1"],
      memo: "失敗テイクも少し入れて成長記録にする。",
      publishing: {
        mainTitle: "ベース初心者が8分音符をBPM82で整えるまで",
        description: "今日の練習テーマは8分音符の粒をそろえること。クリックに合わせて、走らないように弾いてみました。",
        hashtags: "#ベース初心者 #ベース練習 #Bass",
        youtubeTags: "ベース,初心者,練習,8分音符",
        pinnedComment: "同じ練習をしている方、BPMいくつで練習していますか？",
        thumbnailMemo: "手元アップ + BPM82を大きく表示",
        checklist: makeChecklist(["タイトルを決めた", "概要欄を書いた", "ベース音が聞こえるか確認した"])
      },
      review: emptyReview(),
      createdAt: "2026-05-29T12:00:00.000Z",
      updatedAt: "2026-05-29T12:00:00.000Z"
    },
    {
      id: "idea-2",
      title: "スライドでノイズが出る初心者の改善記録",
      theme: "左手移動と右手ミュート",
      songName: "丸の内サディスティック",
      difficulty: "4",
      bpm: 76,
      type: "失敗・改善記録",
      priority: "High",
      status: "撮影予定",
      plannedPublishDate: "2026-06-09",
      relatedPracticeLogIds: ["log-2"],
      memo: "手元アップで原因を見せる。",
      publishing: emptyPublishing(),
      review: emptyReview(),
      createdAt: "2026-05-31T12:00:00.000Z",
      updatedAt: "2026-05-31T12:00:00.000Z"
    },
    {
      id: "idea-3",
      title: "BPM70の16分音符、どこで崩れる？",
      theme: "Shorts向けの練習比較",
      songName: "オリジナル練習リフ",
      difficulty: "3",
      bpm: 70,
      type: "Shorts",
      priority: "Medium",
      status: "アイデア",
      plannedPublishDate: "",
      relatedPracticeLogIds: ["log-3"],
      memo: "メトロノーム音あり版となし版を比較。",
      publishing: emptyPublishing(),
      review: emptyReview(),
      createdAt: "2026-06-02T12:00:00.000Z",
      updatedAt: "2026-06-02T12:00:00.000Z"
    },
    {
      id: "idea-4",
      title: "公開後に伸びた練習動画を振り返る",
      theme: "次回につなげる分析",
      songName: "",
      difficulty: "2",
      bpm: "",
      type: "振り返り",
      priority: "Low",
      status: "公開済み",
      plannedPublishDate: "2026-05-24",
      relatedPracticeLogIds: [],
      memo: "コメントから次の曲候補を拾う。",
      publishing: emptyPublishing(),
      review: {
        publishedAt: "2026-05-24",
        views: 1280,
        likes: 54,
        comments: 12,
        audienceReaction: "テンポを落とした練習が参考になったという反応が多い。",
        goodPoint: "初心者目線の失敗を隠さなかった。",
        improvementPoint: "音量が少し小さい。",
        nextAction: "次回はベース音を少し上げる。"
      },
      createdAt: "2026-05-24T12:00:00.000Z",
      updatedAt: "2026-05-24T12:00:00.000Z"
    }
  ]
};

let state = loadState();

function emptyPublishing() {
  return {
    mainTitle: "",
    description: "",
    hashtags: "",
    youtubeTags: "",
    pinnedComment: "",
    thumbnailMemo: "",
    checklist: makeChecklist([])
  };
}

function emptyReview() {
  return {
    publishedAt: "",
    views: "",
    likes: "",
    comments: "",
    audienceReaction: "",
    goodPoint: "",
    improvementPoint: "",
    nextAction: ""
  };
}

function makeChecklist(doneLabels) {
  return checklistItems.reduce((acc, item) => {
    acc[item] = doneLabels.includes(item);
    return acc;
  }, {});
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return structuredClone(sampleState);
  try {
    const parsed = JSON.parse(raw);
    return {
      practiceLogs: Array.isArray(parsed.practiceLogs) ? parsed.practiceLogs : [],
      videoIdeas: Array.isArray(parsed.videoIdeas) ? parsed.videoIdeas.map(normalizeIdea) : []
    };
  } catch {
    return structuredClone(sampleState);
  }
}

function normalizeIdea(idea) {
  return {
    ...idea,
    relatedPracticeLogIds: Array.isArray(idea.relatedPracticeLogIds) ? idea.relatedPracticeLogIds : [],
    publishing: { ...emptyPublishing(), ...(idea.publishing || {}) },
    review: { ...emptyReview(), ...(idea.review || {}) }
  };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function $(selector) {
  return document.querySelector(selector);
}

function $all(selector) {
  return Array.from(document.querySelectorAll(selector));
}

function optionMarkup(items, selected = "", includeAll = false) {
  const all = includeAll ? ['<option value="">すべて</option>'] : [];
  return all.concat(items.map((item) => {
    const value = typeof item === "string" ? item : item.value;
    const label = typeof item === "string" ? item : item.label;
    return `<option value="${escapeHtml(value)}" ${String(value) === String(selected) ? "selected" : ""}>${escapeHtml(label)}</option>`;
  })).join("");
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function now() {
  return new Date().toISOString();
}

function uid(prefix) {
  return `${prefix}-${crypto.randomUUID()}`;
}

function difficultyLabel(value) {
  return difficulties.find((item) => item.value === String(value))?.label ?? "未設定";
}

function priorityClass(priority) {
  if (priority === "High") return "red";
  if (priority === "Medium") return "amber";
  return "teal";
}

function checklistProgress(idea) {
  const checklist = idea.publishing?.checklist || {};
  const done = checklistItems.filter((item) => checklist[item]).length;
  return { done, total: checklistItems.length, percent: Math.round((done / checklistItems.length) * 100) };
}

function renderAll() {
  renderDashboard();
  renderLogs();
  renderIdeas();
  renderBoard();
}

function renderDashboard() {
  const weekStart = new Date();
  weekStart.setDate(weekStart.getDate() - 7);
  const monthPrefix = today().slice(0, 7);
  const weekLogs = state.practiceLogs.filter((log) => new Date(log.date) >= weekStart);
  const publishedThisMonth = state.videoIdeas.filter((idea) => idea.status === "公開済み" && (idea.review?.publishedAt || idea.plannedPublishDate || "").startsWith(monthPrefix));
  const inProduction = state.videoIdeas.filter((idea) => !["アイデア", "公開済み"].includes(idea.status));
  const unchecked = state.videoIdeas.filter((idea) => idea.status === "公開準備中" && checklistProgress(idea).percent < 100);

  $("#statsGrid").innerHTML = [
    ["今週の練習", `${weekLogs.length}`],
    ["今月の投稿", `${publishedThisMonth.length}`],
    ["制作中", `${inProduction.length}`],
    ["未着手ネタ", `${state.videoIdeas.filter((idea) => idea.status === "アイデア").length}`],
    ["チェック未完了", `${unchecked.length}`]
  ].map(([label, value]) => `
    <article class="stat-card">
      <p class="stat-label">${label}</p>
      <p class="stat-value">${value}</p>
    </article>
  `).join("");

  $("#recentLogs").innerHTML = state.practiceLogs
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 4)
    .map((log) => `
      <article class="list-item">
        <p class="item-title">${escapeHtml(log.title)}</p>
        <p class="item-meta">${escapeHtml(log.date)} / ${escapeHtml(log.songName || "曲未設定")} / ${difficultyLabel(log.difficulty)}</p>
      </article>
    `).join("") || emptyState("練習ログはまだありません。");

  $("#nextIdeas").innerHTML = state.videoIdeas
    .filter((idea) => idea.status !== "公開済み")
    .slice()
    .sort((a, b) => priorityWeight(a.priority) - priorityWeight(b.priority))
    .slice(0, 4)
    .map((idea) => listIdeaMarkup(idea))
    .join("") || emptyState("動画ネタはまだありません。");

  $("#dashboardBoard").innerHTML = statuses.map((status) => {
    const ideas = state.videoIdeas.filter((idea) => idea.status === status).slice(0, 2);
    return `
      <section class="kanban-column">
        <div class="kanban-heading">
          <h3>${escapeHtml(status)}</h3>
          <span class="kanban-count">${ideas.length}</span>
        </div>
        <div class="kanban-list">
          ${ideas.map((idea) => miniCardMarkup(idea, false)).join("") || emptyState("なし")}
        </div>
      </section>
    `;
  }).join("");
}

function priorityWeight(priority) {
  return { High: 0, Medium: 1, Low: 2 }[priority] ?? 3;
}

function listIdeaMarkup(idea) {
  const progress = checklistProgress(idea);
  return `
    <article class="list-item">
      <p class="item-title">${escapeHtml(idea.title)}</p>
      <p class="item-meta">${escapeHtml(idea.status)} / ${escapeHtml(idea.type)} / ${progress.done}/${progress.total}</p>
    </article>
  `;
}

function emptyState(text) {
  return `<p class="empty-state">${escapeHtml(text)}</p>`;
}

function renderLogs() {
  const difficulty = $("#logDifficultyFilter").value;
  const keyword = $("#logSearchInput").value.trim().toLowerCase();
  const logs = state.practiceLogs
    .filter((log) => !difficulty || log.difficulty === difficulty)
    .filter((log) => !keyword || `${log.songName} ${log.title}`.toLowerCase().includes(keyword))
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date));

  $("#logsTableBody").innerHTML = logs.map((log) => `
    <tr>
      <td>${escapeHtml(log.date)}</td>
      <td><strong>${escapeHtml(log.title)}</strong><p class="item-meta">${escapeHtml(log.nextAction || "")}</p></td>
      <td>${escapeHtml(log.songName || "-")}</td>
      <td>${escapeHtml(log.bpm || "-")}</td>
      <td><span class="badge teal">${difficultyLabel(log.difficulty)}</span></td>
      <td>${escapeHtml(log.practiceMinutes || 0)} min</td>
      <td>
        <div class="row-actions">
          <button class="secondary-button" data-edit-log="${escapeHtml(log.id)}" type="button">Edit</button>
          <button class="primary-button" data-log-to-idea="${escapeHtml(log.id)}" type="button">Idea</button>
        </div>
      </td>
    </tr>
  `).join("") || `<tr><td colspan="7">${emptyState("条件に合う練習ログはありません。")}</td></tr>`;
}

function renderIdeas() {
  const type = $("#ideaTypeFilter").value;
  const status = $("#ideaStatusFilter").value;
  const keyword = $("#ideaSearchInput").value.trim().toLowerCase();
  const ideas = state.videoIdeas
    .filter((idea) => !type || idea.type === type)
    .filter((idea) => !status || idea.status === status)
    .filter((idea) => !keyword || `${idea.title} ${idea.theme} ${idea.songName}`.toLowerCase().includes(keyword))
    .slice()
    .sort((a, b) => priorityWeight(a.priority) - priorityWeight(b.priority));

  $("#ideasGrid").innerHTML = ideas.map((idea) => {
    const progress = checklistProgress(idea);
    return `
      <article class="idea-card">
        <div class="badge-row">
          <span class="badge ${priorityClass(idea.priority)}">${escapeHtml(idea.priority)}</span>
          <span class="badge">${escapeHtml(idea.status)}</span>
          <span class="badge teal">${escapeHtml(idea.type)}</span>
        </div>
        <p class="card-title">${escapeHtml(idea.title)}</p>
        <p class="item-meta">${escapeHtml(idea.theme || "テーマ未設定")}</p>
        <p class="item-meta">${escapeHtml(idea.songName || "曲未設定")} / ${difficultyLabel(idea.difficulty)} / BPM ${escapeHtml(idea.bpm || "-")}</p>
        <div>
          <p class="item-meta">Checklist ${progress.done}/${progress.total}</p>
          <div class="progress"><span style="width:${progress.percent}%"></span></div>
        </div>
        <button class="secondary-button" data-edit-idea="${escapeHtml(idea.id)}" type="button">Open Detail</button>
      </article>
    `;
  }).join("") || emptyState("条件に合う動画ネタはありません。");
}

function renderBoard() {
  $("#productionBoard").innerHTML = statuses.map((status) => {
    const ideas = state.videoIdeas.filter((idea) => idea.status === status);
    return `
      <section class="kanban-column">
        <div class="kanban-heading">
          <h3>${escapeHtml(status)}</h3>
          <span class="kanban-count">${ideas.length}</span>
        </div>
        <div class="kanban-list" data-drop-status="${escapeHtml(status)}">
          ${ideas.map((idea) => miniCardMarkup(idea, true)).join("") || emptyState("カードなし")}
        </div>
      </section>
    `;
  }).join("");
}

function miniCardMarkup(idea, draggable) {
  const progress = checklistProgress(idea);
  return `
    <article class="mini-card" ${draggable ? `draggable="true" data-drag-idea="${escapeHtml(idea.id)}"` : ""}>
      <p class="item-title">${escapeHtml(idea.title)}</p>
      <p class="item-meta">${escapeHtml(idea.type)} / ${difficultyLabel(idea.difficulty)}</p>
      <div class="badge-row">
        <span class="badge ${priorityClass(idea.priority)}">${escapeHtml(idea.priority)}</span>
        <span class="badge green">${progress.done}/${progress.total}</span>
        ${idea.plannedPublishDate ? `<span class="badge amber">${escapeHtml(idea.plannedPublishDate)}</span>` : ""}
      </div>
      ${draggable ? `<button class="text-button" data-edit-idea="${escapeHtml(idea.id)}" type="button">Detail</button>` : ""}
    </article>
  `;
}

function switchView(view) {
  $all(".nav-button").forEach((button) => button.classList.toggle("is-active", button.dataset.view === view));
  $all(".view").forEach((section) => section.classList.remove("is-active"));
  $(`#${view}View`).classList.add("is-active");
  $("#viewTitle").textContent = {
    dashboard: "Dashboard",
    logs: "Practice Logs",
    ideas: "Ideas",
    board: "Production Board"
  }[view];
}

function fillSelects() {
  $("#logDifficultyFilter").innerHTML = optionMarkup(difficulties, "", true);
  $("#ideaTypeFilter").innerHTML = optionMarkup(videoTypes, "", true);
  $("#ideaStatusFilter").innerHTML = optionMarkup(statuses, "", true);
  $("#logDifficulty").innerHTML = optionMarkup(difficulties, "2");
  $("#ideaDifficulty").innerHTML = optionMarkup(difficulties, "2");
  $("#ideaType").innerHTML = optionMarkup(videoTypes, "練習記録");
  $("#ideaPriority").innerHTML = optionMarkup(priorities, "Medium");
  $("#ideaStatus").innerHTML = optionMarkup(statuses, "アイデア");
}

function openLogModal(logId = "") {
  const log = state.practiceLogs.find((item) => item.id === logId);
  $("#logModalTitle").textContent = log ? "Edit Practice Log" : "New Practice Log";
  $("#logId").value = log?.id || "";
  $("#logDate").value = log?.date || today();
  $("#logTitle").value = log?.title || "";
  $("#logSongName").value = log?.songName || "";
  $("#logBpm").value = log?.bpm || "";
  $("#logDifficulty").value = log?.difficulty || "2";
  $("#logPracticeMinutes").value = log?.practiceMinutes || "";
  $("#logWhatWentWell").value = log?.whatWentWell || "";
  $("#logWhatWasHard").value = log?.whatWasHard || "";
  $("#logInsight").value = log?.insight || "";
  $("#logNextAction").value = log?.nextAction || "";
  $("#deleteLogButton").style.visibility = log ? "visible" : "hidden";
  $("#logModal").showModal();
}

function saveLog() {
  if (!$("#logForm").reportValidity()) return;
  const id = $("#logId").value || uid("log");
  const existing = state.practiceLogs.find((log) => log.id === id);
  const payload = {
    id,
    date: $("#logDate").value,
    title: $("#logTitle").value.trim(),
    songName: $("#logSongName").value.trim(),
    bpm: Number($("#logBpm").value) || "",
    difficulty: $("#logDifficulty").value,
    practiceMinutes: Number($("#logPracticeMinutes").value) || 0,
    whatWentWell: $("#logWhatWentWell").value.trim(),
    whatWasHard: $("#logWhatWasHard").value.trim(),
    insight: $("#logInsight").value.trim(),
    nextAction: $("#logNextAction").value.trim(),
    createdAt: existing?.createdAt || now(),
    updatedAt: now()
  };
  if (existing) {
    state.practiceLogs = state.practiceLogs.map((log) => log.id === id ? payload : log);
  } else {
    state.practiceLogs.push(payload);
  }
  saveState();
  $("#logModal").close();
  renderAll();
}

function deleteLog() {
  const id = $("#logId").value;
  if (!id) return;
  state.practiceLogs = state.practiceLogs.filter((log) => log.id !== id);
  state.videoIdeas = state.videoIdeas.map((idea) => ({
    ...idea,
    relatedPracticeLogIds: idea.relatedPracticeLogIds.filter((logId) => logId !== id)
  }));
  saveState();
  $("#logModal").close();
  renderAll();
}

function createIdeaFromLog(logId) {
  const log = state.practiceLogs.find((item) => item.id === logId);
  if (!log) return;
  openIdeaModal("", {
    title: `${log.title}を動画にする`,
    theme: log.insight || log.nextAction || log.title,
    songName: log.songName,
    bpm: log.bpm,
    difficulty: log.difficulty,
    type: "練習記録",
    priority: "Medium",
    status: "アイデア",
    relatedPracticeLogIds: [log.id],
    memo: `練習ログ「${log.title}」から作成。`
  });
}

function refreshRelatedLogOptions(selectedIds = []) {
  $("#ideaRelatedLogs").innerHTML = state.practiceLogs
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((log) => `
      <option value="${escapeHtml(log.id)}" ${selectedIds.includes(log.id) ? "selected" : ""}>
        ${escapeHtml(log.date)} / ${escapeHtml(log.title)}
      </option>
    `).join("");
}

function openIdeaModal(ideaId = "", draft = {}) {
  const idea = state.videoIdeas.find((item) => item.id === ideaId) || draft;
  const publishing = { ...emptyPublishing(), ...(idea.publishing || {}) };
  const review = { ...emptyReview(), ...(idea.review || {}) };
  $("#ideaModalTitle").textContent = ideaId ? "Video Detail" : "New Video Idea";
  $("#ideaId").value = ideaId || "";
  $("#ideaTitle").value = idea.title || "";
  $("#ideaTheme").value = idea.theme || "";
  $("#ideaSongName").value = idea.songName || "";
  $("#ideaBpm").value = idea.bpm || "";
  $("#ideaDifficulty").value = idea.difficulty || "2";
  $("#ideaType").value = idea.type || "練習記録";
  $("#ideaPriority").value = idea.priority || "Medium";
  $("#ideaStatus").value = idea.status || "アイデア";
  $("#ideaPlannedPublishDate").value = idea.plannedPublishDate || "";
  $("#ideaMemo").value = idea.memo || "";
  refreshRelatedLogOptions(idea.relatedPracticeLogIds || []);
  $("#publishMainTitle").value = publishing.mainTitle || "";
  $("#publishDescription").value = publishing.description || "";
  $("#publishHashtags").value = publishing.hashtags || "";
  $("#publishYoutubeTags").value = publishing.youtubeTags || "";
  $("#publishPinnedComment").value = publishing.pinnedComment || "";
  $("#publishThumbnailMemo").value = publishing.thumbnailMemo || "";
  renderChecklist(publishing.checklist || makeChecklist([]));
  $("#reviewPublishedAt").value = review.publishedAt || "";
  $("#reviewViews").value = review.views || "";
  $("#reviewLikes").value = review.likes || "";
  $("#reviewComments").value = review.comments || "";
  $("#reviewAudienceReaction").value = review.audienceReaction || "";
  $("#reviewGoodPoint").value = review.goodPoint || "";
  $("#reviewImprovementPoint").value = review.improvementPoint || "";
  $("#reviewNextAction").value = review.nextAction || "";
  $("#deleteIdeaButton").style.visibility = ideaId ? "visible" : "hidden";
  switchIdeaTab("basic");
  $("#ideaModal").showModal();
}

function renderChecklist(values) {
  $("#publishChecklist").innerHTML = checklistItems.map((item) => `
    <label class="check-item">
      <input type="checkbox" data-check-item="${escapeHtml(item)}" ${values[item] ? "checked" : ""}>
      <span>${escapeHtml(item)}</span>
    </label>
  `).join("");
}

function switchIdeaTab(tabName) {
  $all("[data-idea-tab]").forEach((button) => {
    const isActive = button.dataset.ideaTab === tabName;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  });
  $all("[data-idea-panel]").forEach((panel) => {
    panel.classList.toggle("is-active", panel.dataset.ideaPanel === tabName);
  });
}

function saveIdea() {
  if (!$("#ideaForm").reportValidity()) return;
  const id = $("#ideaId").value || uid("idea");
  const existing = state.videoIdeas.find((idea) => idea.id === id);
  const checklist = {};
  $all("[data-check-item]").forEach((input) => {
    checklist[input.dataset.checkItem] = input.checked;
  });
  const relatedPracticeLogIds = Array.from($("#ideaRelatedLogs").selectedOptions).map((option) => option.value);
  const payload = {
    id,
    title: $("#ideaTitle").value.trim(),
    theme: $("#ideaTheme").value.trim(),
    songName: $("#ideaSongName").value.trim(),
    difficulty: $("#ideaDifficulty").value,
    bpm: Number($("#ideaBpm").value) || "",
    type: $("#ideaType").value,
    priority: $("#ideaPriority").value,
    status: $("#ideaStatus").value,
    plannedPublishDate: $("#ideaPlannedPublishDate").value,
    relatedPracticeLogIds,
    memo: $("#ideaMemo").value.trim(),
    publishing: {
      mainTitle: $("#publishMainTitle").value.trim(),
      description: $("#publishDescription").value.trim(),
      hashtags: $("#publishHashtags").value.trim(),
      youtubeTags: $("#publishYoutubeTags").value.trim(),
      pinnedComment: $("#publishPinnedComment").value.trim(),
      thumbnailMemo: $("#publishThumbnailMemo").value.trim(),
      checklist
    },
    review: {
      publishedAt: $("#reviewPublishedAt").value,
      views: Number($("#reviewViews").value) || "",
      likes: Number($("#reviewLikes").value) || "",
      comments: Number($("#reviewComments").value) || "",
      audienceReaction: $("#reviewAudienceReaction").value.trim(),
      goodPoint: $("#reviewGoodPoint").value.trim(),
      improvementPoint: $("#reviewImprovementPoint").value.trim(),
      nextAction: $("#reviewNextAction").value.trim()
    },
    createdAt: existing?.createdAt || now(),
    updatedAt: now()
  };
  if (existing) {
    state.videoIdeas = state.videoIdeas.map((idea) => idea.id === id ? payload : idea);
  } else {
    state.videoIdeas.push(payload);
  }
  saveState();
  $("#ideaModal").close();
  renderAll();
}

function deleteIdea() {
  const id = $("#ideaId").value;
  if (!id) return;
  state.videoIdeas = state.videoIdeas.filter((idea) => idea.id !== id);
  saveState();
  $("#ideaModal").close();
  renderAll();
}

function bindEvents() {
  $all(".nav-button").forEach((button) => {
    button.addEventListener("click", () => switchView(button.dataset.view));
  });
  $all("[data-switch-view]").forEach((button) => {
    button.addEventListener("click", () => switchView(button.dataset.switchView));
  });
  $("#openLogFormButton").addEventListener("click", () => openLogModal());
  $("#openIdeaFormButton").addEventListener("click", () => openIdeaModal());
  $("#saveLogButton").addEventListener("click", saveLog);
  $("#deleteLogButton").addEventListener("click", deleteLog);
  $("#saveIdeaButton").addEventListener("click", saveIdea);
  $("#deleteIdeaButton").addEventListener("click", deleteIdea);
  $all("[data-idea-tab]").forEach((button) => {
    button.addEventListener("click", () => switchIdeaTab(button.dataset.ideaTab));
  });
  $("#resetSampleButton").addEventListener("click", () => {
    state = structuredClone(sampleState);
    saveState();
    renderAll();
  });

  ["#logDifficultyFilter", "#logSearchInput", "#ideaTypeFilter", "#ideaStatusFilter", "#ideaSearchInput"].forEach((selector) => {
    $(selector).addEventListener("input", renderAll);
  });

  document.addEventListener("click", (event) => {
    const editLog = event.target.closest("[data-edit-log]");
    const logToIdea = event.target.closest("[data-log-to-idea]");
    const editIdea = event.target.closest("[data-edit-idea]");
    if (editLog) openLogModal(editLog.dataset.editLog);
    if (logToIdea) createIdeaFromLog(logToIdea.dataset.logToIdea);
    if (editIdea) openIdeaModal(editIdea.dataset.editIdea);
  });

  document.addEventListener("dragstart", (event) => {
    const card = event.target.closest("[data-drag-idea]");
    if (!card) return;
    event.dataTransfer.setData("text/plain", card.dataset.dragIdea);
  });

  document.addEventListener("dragover", (event) => {
    const list = event.target.closest("[data-drop-status]");
    if (!list) return;
    event.preventDefault();
    list.classList.add("is-over");
  });

  document.addEventListener("dragleave", (event) => {
    const list = event.target.closest("[data-drop-status]");
    if (list) list.classList.remove("is-over");
  });

  document.addEventListener("drop", (event) => {
    const list = event.target.closest("[data-drop-status]");
    if (!list) return;
    event.preventDefault();
    list.classList.remove("is-over");
    const id = event.dataTransfer.getData("text/plain");
    state.videoIdeas = state.videoIdeas.map((idea) => (
      idea.id === id ? { ...idea, status: list.dataset.dropStatus, updatedAt: now() } : idea
    ));
    saveState();
    renderAll();
  });
}

fillSelects();
bindEvents();
renderAll();
