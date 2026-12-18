(function () {
  "use strict";

  const SECTION_ORDER = [
    "react-native",
    "nextjs",
    "dld",
    "dbms",
    "aptitude-a",
    "aptitude-b"
  ];

  const STORAGE_KEY = "preppulse_exam_progress_v1";
  const OPTION_KEYS = ["A", "B", "C", "D"];

  const state = {
    mode: "practice", // "practice" | "exam"
    activeSectionId: null,
    currentIndex: 0,
    answers: {}, // { [qIndex]: selectedOptionIndex }
    flagged: new Set(),
    paletteFilter: "all", // "all" | "review" | "unanswered"
    reviewFilter: "all", // "all" | "wrong" | "correct" | "review"
    submitted: false,
    secondsElapsed: 0,
    timerId: null,
    savedStats: loadSavedStats()
  };

  // DOM Elements
  const homeView = document.getElementById("homeView");
  const quizView = document.getElementById("quizView");
  const resultsView = document.getElementById("resultsView");
  const sectionsGrid = document.getElementById("sectionsGrid");
  const backHomeBtn = document.getElementById("backHomeBtn");
  const brandBtn = document.getElementById("brandBtn");
  const globalStatsText = document.getElementById("globalStatsText");
  const modeHint = document.getElementById("modeHint");

  // Quiz DOM
  const quizEmoji = document.getElementById("quizEmoji");
  const quizTitle = document.getElementById("quizTitle");
  const quizCounter = document.getElementById("quizCounter");
  const quizModeBadge = document.getElementById("quizModeBadge");
  const timerDisplay = document.getElementById("timerDisplay");
  const progressFill = document.getElementById("progressFill");
  const questionCard = document.getElementById("questionCard");
  const qNumBadge = document.getElementById("qNumBadge");
  const reviewFlagBtn = document.getElementById("reviewFlagBtn");
  const reviewFlagText = document.getElementById("reviewFlagText");
  const reviewNavBtn = document.getElementById("reviewNavBtn");
  const chartBox = document.getElementById("chartBox");
  const qText = document.getElementById("qText");
  const optionsList = document.getElementById("optionsList");
  const explanationCard = document.getElementById("explanationCard");
  const expBody = document.getElementById("expBody");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const submitTopBtn = document.getElementById("submitTopBtn");
  const submitBottomBtn = document.getElementById("submitBottomBtn");
  const palettePanel = document.getElementById("palettePanel");
  const paletteBackdrop = document.getElementById("paletteBackdrop");
  const paletteToggleBtn = document.getElementById("paletteToggleBtn");
  const paletteCloseBtn = document.getElementById("paletteCloseBtn");
  const paletteGrid = document.getElementById("paletteGrid");
  const statAnswered = document.getElementById("statAnswered");
  const statReview = document.getElementById("statReview");
  const statLeft = document.getElementById("statLeft");

  // Results DOM
  const scoreRingFg = document.getElementById("scoreRingFg");
  const scorePct = document.getElementById("scorePct");
  const resultsEmoji = document.getElementById("resultsEmoji");
  const resultsTitle = document.getElementById("resultsTitle");
  const resultsSubtitle = document.getElementById("resultsSubtitle");
  const resCorrect = document.getElementById("resCorrect");
  const resWrong = document.getElementById("resWrong");
  const resSkipped = document.getElementById("resSkipped");
  const resTime = document.getElementById("resTime");
  const retakeBtn = document.getElementById("retakeBtn");
  const resultsHomeBtn = document.getElementById("resultsHomeBtn");
  const reviewList = document.getElementById("reviewList");
  const confettiLayer = document.getElementById("confettiLayer");

  function loadSavedStats() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch {
      return {};
    }
  }

  function saveStats() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.savedStats));
    } catch {
      // Ignore storage quota errors
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatRichText(text) {
    const escaped = escapeHtml(text);
    return escaped.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
  }

  function formatTime(totalSeconds) {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function showView(viewEl) {
    [homeView, quizView, resultsView].forEach((v) => v.classList.remove("active"));
    viewEl.classList.add("active");
    backHomeBtn.classList.toggle("hidden", viewEl === homeView);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Render Home Section Cards
  function renderHome() {
    stopTimer();
    const totalQuestions = SECTION_ORDER.reduce(
      (sum, id) => sum + (window.MCQ_BANKS[id]?.questions.length || 0),
      0
    );
    const completedSections = SECTION_ORDER.filter((id) => state.savedStats[id]).length;
    globalStatsText.textContent =
      completedSections > 0
        ? `${completedSections}/${SECTION_ORDER.length} Completed • ${totalQuestions} MCQs`
        : `${totalQuestions} Verified MCQs`;

    sectionsGrid.innerHTML = "";
    SECTION_ORDER.forEach((id) => {
      const bank = window.MCQ_BANKS[id];
      if (!bank) return;
      const saved = state.savedStats[id];
      const bestPct = saved ? saved.bestPct : 0;
      const lastLabel = saved
        ? `Best: ${saved.bestScore}/${bank.questions.length} (${bestPct}%)`
        : "Not attempted yet";

      const card = document.createElement("article");
      card.className = "section-card";
      card.style.setProperty("--card-grad", bank.gradient);
      card.innerHTML = `
        <div class="sc-top">
          <div class="sc-icon">${bank.emoji}</div>
          <span class="sc-count">${bank.questions.length} MCQs</span>
        </div>
        <h3 class="sc-title">${escapeHtml(bank.title)}</h3>
        <p class="sc-desc">${escapeHtml(bank.description)}</p>
        <div class="sc-progress">
          <div class="sc-progress-meta">
            <span>${lastLabel}</span>
            <span>${saved ? "🏆" : ""}</span>
          </div>
          <div class="sc-bar">
            <div class="sc-bar-fill" style="width: ${bestPct}%"></div>
          </div>
        </div>
        <div class="sc-actions">
          <button type="button" class="btn btn-primary" style="flex:1; background:${bank.gradient}" data-start="${bank.id}">
            ${saved ? "Practice Again →" : "Start Test →"}
          </button>
        </div>
      `;
      card.querySelector("[data-start]").addEventListener("click", () => startSection(bank.id));
      sectionsGrid.appendChild(card);
    });

    showView(homeView);
  }

  function startSection(sectionId) {
    const bank = window.MCQ_BANKS[sectionId];
    if (!bank) return;

    state.activeSectionId = sectionId;
    state.currentIndex = 0;
    state.answers = {};
    state.flagged = new Set();
    state.paletteFilter = "all";
    state.submitted = false;
    state.secondsElapsed = 0;

    quizEmoji.textContent = bank.emoji;
    quizTitle.textContent = bank.title;
    quizModeBadge.textContent =
      state.mode === "practice" ? "⚡ Instant Feedback" : "📝 Exam Simulation";

    document.querySelectorAll(".p-filter").forEach((b) => {
      b.classList.toggle("active", b.dataset.filter === "all");
    });

    startTimer();
    renderQuestion();
    renderPalette();
    showView(quizView);
  }

  function startTimer() {
    stopTimer();
    timerDisplay.textContent = "00:00";
    state.timerId = setInterval(() => {
      state.secondsElapsed += 1;
      timerDisplay.textContent = formatTime(state.secondsElapsed);
    }, 1000);
  }

  function stopTimer() {
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function getActiveBank() {
    return window.MCQ_BANKS[state.activeSectionId];
  }

  // Render SVG Charts or Table for Data Interpretation questions
  function renderChart(chartKey, bank) {
    if (!chartKey || !bank.charts || !bank.charts[chartKey]) {
      chartBox.classList.add("hidden");
      chartBox.innerHTML = "";
      return;
    }

    const cfg = bank.charts[chartKey];
    chartBox.classList.remove("hidden");

    if (cfg.type === "table") {
      const ths = cfg.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("");
      const trs = cfg.rows
        .map((r) => `<tr>${r.map((c) => `<td>${escapeHtml(c)}</td>`).join("")}</tr>`)
        .join("");
      chartBox.innerHTML = `
        <div class="chart-title">${escapeHtml(cfg.title)}</div>
        <table class="di-table">
          <thead><tr>${ths}</tr></thead>
          <tbody>${trs}</tbody>
        </table>
      `;
      return;
    }

    if (cfg.type === "line") {
      const w = 520, h = 220, padL = 48, padR = 26, padT = 26, padB = 34, xInset = 32;
      const plotW = w - padL - padR;
      const innerW = plotW - xInset * 2;
      const plotH = h - padT - padB;
      const maxVal = Math.ceil((Math.max(...cfg.values) * 1.1) / 20) * 20;
      const minVal = 0;

      const pts = cfg.values.map((v, i) => {
        const x = padL + xInset + (i / (cfg.values.length - 1)) * innerW;
        const y = padT + plotH - ((v - minVal) / (maxVal - minVal)) * plotH;
        return { x, y, v, label: cfg.labels[i] };
      });

      const polyline = pts.map((p) => `${p.x},${p.y}`).join(" ");
      const area = `${pts[0].x},${padT + plotH} ${polyline} ${pts[pts.length - 1].x},${padT + plotH}`;

      const gridLines = [0, 0.25, 0.5, 0.75, 1]
        .map((t) => {
          const y = padT + plotH * (1 - t);
          const val = Math.round(maxVal * t);
          return `
            <line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="#e2e8f0" stroke-dasharray="4 4" />
            <text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#64748b">${val}</text>
          `;
        })
        .join("");

      const dots = pts
        .map(
          (p) => `
          <circle cx="${p.x}" cy="${p.y}" r="5.5" fill="#ffffff" stroke="${cfg.color}" stroke-width="3" />
          <text x="${p.x}" y="${p.y - 12}" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">${p.v}${cfg.unit}</text>
          <text x="${p.x}" y="${h - 10}" text-anchor="middle" font-size="12" font-weight="600" fill="#475569">${escapeHtml(p.label)}</text>
        `
        )
        .join("");

      chartBox.innerHTML = `
        <div class="chart-title">${escapeHtml(cfg.title)}</div>
        <div class="chart-svg-wrap">
          <svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${escapeHtml(cfg.title)}">
            ${gridLines}
            <polygon points="${area}" fill="${cfg.color}" opacity="0.12" />
            <polyline points="${polyline}" fill="none" stroke="${cfg.color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
            ${dots}
          </svg>
        </div>
      `;
      return;
    }

    if (cfg.type === "bar") {
      const w = 520, h = 230, padL = 44, padR = 20, padT = 26, padB = 36;
      const plotW = w - padL - padR;
      const plotH = h - padT - padB;
      const maxVal = Math.ceil((Math.max(...cfg.values) * 1.1) / 20) * 20;
      const barStep = plotW / cfg.values.length;
      const barW = Math.min(48, barStep * 0.56);

      const gridLines = [0, 0.25, 0.5, 0.75, 1]
        .map((t) => {
          const y = padT + plotH * (1 - t);
          const val = Math.round(maxVal * t);
          return `
            <line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="#e2e8f0" stroke-dasharray="4 4" />
            <text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#64748b">${val}</text>
          `;
        })
        .join("");

      const bars = cfg.values
        .map((v, i) => {
          const x = padL + i * barStep + (barStep - barW) / 2;
          const barH = (v / maxVal) * plotH;
          const y = padT + plotH - barH;
          return `
            <rect x="${x}" y="${y}" width="${barW}" height="${barH}" rx="6" fill="${cfg.color}" opacity="0.9" />
            <text x="${x + barW / 2}" y="${y - 7}" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">${v}</text>
            <text x="${x + barW / 2}" y="${h - 10}" text-anchor="middle" font-size="12" font-weight="600" fill="#475569">${escapeHtml(cfg.labels[i])}</text>
          `;
        })
        .join("");

      chartBox.innerHTML = `
        <div class="chart-title">${escapeHtml(cfg.title)}</div>
        <div class="chart-svg-wrap">
          <svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${escapeHtml(cfg.title)}">
            ${gridLines}
            ${bars}
          </svg>
        </div>
      `;
      return;
    }

    if (cfg.type === "pie") {
      const total = cfg.slices.reduce((s, x) => s + x.value, 0);
      const cx = 130, cy = 110, r = 84;
      let startAngle = -Math.PI / 2;

      const paths = cfg.slices
        .map((slice) => {
          const angle = (slice.value / total) * Math.PI * 2;
          const endAngle = startAngle + angle;
          const x1 = cx + r * Math.cos(startAngle);
          const y1 = cy + r * Math.sin(startAngle);
          const x2 = cx + r * Math.cos(endAngle);
          const y2 = cy + r * Math.sin(endAngle);
          const largeArc = angle > Math.PI ? 1 : 0;

          const mid = startAngle + angle / 2;
          const lx = cx + r * 0.62 * Math.cos(mid);
          const ly = cy + r * 0.62 * Math.sin(mid);

          const d = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
          startAngle = endAngle;
          return `
            <path d="${d}" fill="${slice.color}" stroke="#ffffff" stroke-width="2.5" />
            <text x="${lx}" y="${ly + 4}" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">${slice.value}%</text>
          `;
        })
        .join("");

      const legend = cfg.slices
        .map(
          (slice, idx) => `
          <g transform="translate(260, ${44 + idx * 36})">
            <rect width="14" height="14" rx="4" fill="${slice.color}" />
            <text x="22" y="12" font-size="13" font-weight="600" fill="#0f172a">${escapeHtml(slice.label)} (${slice.value}%)</text>
          </g>
        `
        )
        .join("");

      chartBox.innerHTML = `
        <div class="chart-title">${escapeHtml(cfg.title)}</div>
        <div class="chart-svg-wrap">
          <svg viewBox="0 0 460 220" role="img" aria-label="${escapeHtml(cfg.title)}">
            ${paths}
            ${legend}
          </svg>
        </div>
      `;
    }
  }

  function renderQuestion() {
    const bank = getActiveBank();
    const idx = state.currentIndex;
    const item = bank.questions[idx];
    const total = bank.questions.length;

    // Trigger subtle card pop animation
    questionCard.style.animation = "none";
    void questionCard.offsetWidth;
    questionCard.style.animation = "";

    quizCounter.textContent = `Question ${idx + 1} of ${total}`;
    qNumBadge.textContent = `Q${idx + 1}`;
    const answeredCount = Object.keys(state.answers).length;
    progressFill.style.width = `${Math.round(((idx + 1) / total) * 100)}%`;

    // Review flag state
    const isFlagged = state.flagged.has(idx);
    reviewFlagBtn.classList.toggle("active", isFlagged);
    reviewFlagText.textContent = isFlagged ? "Marked for Review" : "Mark for Review";
    reviewNavBtn.classList.toggle("flagged", isFlagged);
    reviewNavBtn.textContent = isFlagged ? "🚩 Marked" : "🚩 Review";

    renderChart(item.chart, bank);
    qText.innerHTML = formatRichText(item.q);

    const userAns = state.answers[idx];
    const showFeedback =
      (state.mode === "practice" && userAns !== undefined) || state.submitted;

    optionsList.innerHTML = "";
    item.options.forEach((opt, optIdx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";

      let statusIcon = "";
      if (showFeedback) {
        btn.classList.add("locked");
        if (optIdx === item.ans) {
          btn.classList.add("correct");
          statusIcon = "✅";
        } else if (optIdx === userAns && userAns !== item.ans) {
          btn.classList.add("wrong");
          statusIcon = "❌";
        }
      } else if (optIdx === userAns) {
        btn.classList.add("selected");
      }

      btn.innerHTML = `
        <span class="option-key">${OPTION_KEYS[optIdx]}</span>
        <span class="option-label">${formatRichText(opt)}</span>
        <span class="option-status">${statusIcon}</span>
      `;

      btn.addEventListener("click", () => selectOption(optIdx));
      optionsList.appendChild(btn);
    });

    if (showFeedback && item.exp) {
      explanationCard.classList.remove("hidden");
      expBody.innerHTML = formatRichText(item.exp);
    } else {
      explanationCard.classList.add("hidden");
    }

    prevBtn.disabled = idx === 0;
    nextBtn.disabled = idx === total - 1;
    nextBtn.textContent = idx === total - 1 ? "Last Question" : "Next →";

    // Update palette counts
    statAnswered.textContent = answeredCount;
    statReview.textContent = state.flagged.size;
    statLeft.textContent = total - answeredCount;
  }

  function selectOption(optIdx) {
    const idx = state.currentIndex;
    if (state.submitted) return;
    if (state.mode === "practice" && state.answers[idx] !== undefined) {
      return; // Already answered & revealed in practice mode
    }

    state.answers[idx] = optIdx;
    renderQuestion();
    renderPalette();
  }

  function toggleReviewFlag() {
    const idx = state.currentIndex;
    if (state.flagged.has(idx)) {
      state.flagged.delete(idx);
    } else {
      state.flagged.add(idx);
    }
    renderQuestion();
    renderPalette();
  }

  function renderPalette() {
    const bank = getActiveBank();
    if (!bank) return;

    paletteGrid.innerHTML = "";
    bank.questions.forEach((item, idx) => {
      const userAns = state.answers[idx];
      const isAnswered = userAns !== undefined;
      const isFlagged = state.flagged.has(idx);

      if (state.paletteFilter === "review" && !isFlagged) return;
      if (state.paletteFilter === "unanswered" && isAnswered) return;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "p-num";
      btn.textContent = idx + 1;

      if (idx === state.currentIndex) btn.classList.add("current");
      if (isFlagged) btn.classList.add("flagged");

      if (isAnswered) {
        if (state.mode === "practice" || state.submitted) {
          btn.classList.add(userAns === item.ans ? "is-correct" : "is-wrong");
        } else {
          btn.classList.add("answered");
        }
      }

      btn.addEventListener("click", () => {
        state.currentIndex = idx;
        renderQuestion();
        renderPalette();
        closePalette();
      });

      paletteGrid.appendChild(btn);
    });
  }

  function submitTest() {
    const bank = getActiveBank();
    if (!bank) return;

    const total = bank.questions.length;
    const answered = Object.keys(state.answers).length;
    if (answered < total && !state.submitted) {
      const unans = total - answered;
      const ok = window.confirm(
        `You have ${unans} unanswered question${unans === 1 ? "" : "s"}. Submit the test now?`
      );
      if (!ok) return;
    }

    state.submitted = true;
    stopTimer();

    let correct = 0;
    let wrong = 0;
    let skipped = 0;

    bank.questions.forEach((item, idx) => {
      const ua = state.answers[idx];
      if (ua === undefined) skipped++;
      else if (ua === item.ans) correct++;
      else wrong++;
    });

    const pct = Math.round((correct / total) * 100);

    // Save best score
    const prev = state.savedStats[bank.id];
    if (!prev || pct >= prev.bestPct) {
      state.savedStats[bank.id] = {
        bestScore: correct,
        bestPct: pct,
        lastAttempt: Date.now()
      };
      saveStats();
    }

    // Update results hero
    scorePct.textContent = `${pct}%`;
    resCorrect.textContent = correct;
    resWrong.textContent = wrong;
    resSkipped.textContent = skipped;
    resTime.textContent = formatTime(state.secondsElapsed);

    const circumference = 326.73;
    scoreRingFg.style.strokeDashoffset = circumference;
    scoreRingFg.style.stroke = pct >= 70 ? "#10b981" : pct >= 40 ? "#f59e0b" : "#ef4444";
    requestAnimationFrame(() => {
      scoreRingFg.style.strokeDashoffset = circumference - (pct / 100) * circumference;
    });

    if (pct >= 85) {
      resultsEmoji.textContent = "🏆";
      resultsTitle.textContent = "Outstanding Mastery!";
      launchConfetti();
    } else if (pct >= 70) {
      resultsEmoji.textContent = "🎉";
      resultsTitle.textContent = "Great Job!";
      launchConfetti();
    } else if (pct >= 45) {
      resultsEmoji.textContent = "💪";
      resultsTitle.textContent = "Solid Progress!";
    } else {
      resultsEmoji.textContent = "📖";
      resultsTitle.textContent = "Keep Practicing!";
    }

    resultsSubtitle.textContent = `You scored ${correct} out of ${total} in ${bank.title}. Review every explanation below.`;

    state.reviewFilter = "all";
    document.querySelectorAll(".r-filter").forEach((b) => {
      b.classList.toggle("active", b.dataset.rfilter === "all");
    });
    renderReviewList();
    showView(resultsView);
  }

  function renderReviewList() {
    const bank = getActiveBank();
    if (!bank) return;

    reviewList.innerHTML = "";
    let countShown = 0;

    bank.questions.forEach((item, idx) => {
      const ua = state.answers[idx];
      const isSkipped = ua === undefined;
      const isCorrect = !isSkipped && ua === item.ans;
      const isFlagged = state.flagged.has(idx);

      if (state.reviewFilter === "wrong" && (isCorrect || isSkipped)) return;
      if (state.reviewFilter === "correct" && !isCorrect) return;
      if (state.reviewFilter === "review" && !isFlagged) return;

      countShown++;
      const card = document.createElement("div");
      card.className = `review-item ${isSkipped ? "r-skip" : isCorrect ? "r-correct" : "r-wrong"}`;

      const statusBadge = isSkipped
        ? '<span class="ri-badge b-skip">⚪ Unanswered</span>'
        : isCorrect
        ? '<span class="ri-badge b-correct">✅ Correct</span>'
        : '<span class="ri-badge b-wrong">❌ Wrong</span>';

      const optsHtml = item.options
        .map((opt, optIdx) => {
          let cls = "ri-opt";
          let mark = "";
          if (optIdx === item.ans) {
            cls += " opt-true";
            mark = " ✅";
          } else if (optIdx === ua && !isCorrect) {
            cls += " opt-false";
            mark = " ❌ (Your answer)";
          }
          return `<div class="${cls}"><b>${OPTION_KEYS[optIdx]}.</b> ${formatRichText(opt)}${mark}</div>`;
        })
        .join("");

      card.innerHTML = `
        <div class="ri-top">
          <strong>Question ${idx + 1} ${isFlagged ? "🚩" : ""}</strong>
          ${statusBadge}
        </div>
        <div class="ri-q">${formatRichText(item.q)}</div>
        <div class="ri-options">${optsHtml}</div>
        <div class="ri-exp"><b>💡 Why:</b> ${formatRichText(item.exp)}</div>
      `;
      reviewList.appendChild(card);
    });

    if (countShown === 0) {
      reviewList.innerHTML = `
        <div class="review-item" style="text-align:center; color:#64748b;">
          No questions match this filter.
        </div>
      `;
    }
  }

  function launchConfetti() {
    confettiLayer.innerHTML = "";
    const colors = ["#4f46e5", "#10b981", "#f59e0b", "#ec4899", "#06b6d4"];
    for (let i = 0; i < 36; i++) {
      const dot = document.createElement("span");
      dot.className = "confetti-dot";
      dot.style.left = `${Math.random() * 100}%`;
      dot.style.background = colors[i % colors.length];
      dot.style.animationDelay = `${Math.random() * 0.6}s`;
      confettiLayer.appendChild(dot);
    }
  }

  // Event Listeners
  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.mode = btn.dataset.mode;
      document.querySelectorAll(".mode-btn").forEach((b) => b.classList.toggle("active", b === btn));
      modeHint.textContent =
        state.mode === "practice"
          ? "Instant green/red feedback & explanation right after each answer."
          : "Answer all questions, mark for review, then submit to see results.";
    });
  });

  backHomeBtn.addEventListener("click", renderHome);
  brandBtn.addEventListener("click", renderHome);
  resultsHomeBtn.addEventListener("click", renderHome);

  retakeBtn.addEventListener("click", () => {
    if (state.activeSectionId) startSection(state.activeSectionId);
  });

  prevBtn.addEventListener("click", () => {
    if (state.currentIndex > 0) {
      state.currentIndex--;
      renderQuestion();
      renderPalette();
    }
  });

  nextBtn.addEventListener("click", () => {
    const bank = getActiveBank();
    if (bank && state.currentIndex < bank.questions.length - 1) {
      state.currentIndex++;
      renderQuestion();
      renderPalette();
    }
  });

  reviewFlagBtn.addEventListener("click", toggleReviewFlag);
  reviewNavBtn.addEventListener("click", toggleReviewFlag);

  submitTopBtn.addEventListener("click", submitTest);
  submitBottomBtn.addEventListener("click", submitTest);

  function openPalette() {
    palettePanel.classList.add("open");
    paletteBackdrop.classList.add("open");
  }

  function closePalette() {
    palettePanel.classList.remove("open");
    paletteBackdrop.classList.remove("open");
  }

  paletteToggleBtn.addEventListener("click", () => {
    if (palettePanel.classList.contains("open")) closePalette();
    else openPalette();
  });
  paletteCloseBtn.addEventListener("click", closePalette);
  paletteBackdrop.addEventListener("click", closePalette);

  document.querySelectorAll(".p-filter").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.paletteFilter = btn.dataset.filter;
      document.querySelectorAll(".p-filter").forEach((b) => b.classList.toggle("active", b === btn));
      renderPalette();
    });
  });

  document.querySelectorAll(".r-filter").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.reviewFilter = btn.dataset.rfilter;
      document.querySelectorAll(".r-filter").forEach((b) => b.classList.toggle("active", b === btn));
      renderReviewList();
    });
  });

  // Keyboard shortcuts inside quiz view
  document.addEventListener("keydown", (e) => {
    if (!quizView.classList.contains("active")) return;
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;

    if (e.key === "ArrowRight") {
      nextBtn.click();
    } else if (e.key === "ArrowLeft") {
      prevBtn.click();
    } else if (e.key.toLowerCase() === "r") {
      toggleReviewFlag();
    } else if (["1", "2", "3", "4"].includes(e.key)) {
      selectOption(Number(e.key) - 1);
    }
  });

  // Initialize
  renderHome();
})();
