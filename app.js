const DIM_KEYS = Object.keys(DIMENSIONS); // ["W", "E", "M", "P", "G", "A", "S", "T", "R"]
const MAX_DISTANCE = Math.sqrt(DIM_KEYS.length * 16); // sqrt(9 * 16) = 12

let currentIndex = 0;
let answers = new Array(QUESTIONS.length).fill(null);
let lastResultSummary = "";

// DOM elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const prevBtn = document.getElementById("prev-btn");
const restartBtn = document.getElementById("restart-btn");
const copyBtn = document.getElementById("copy-btn");

const progressText = document.getElementById("progress-text");
const progressPercent = document.getElementById("progress-percent");
const progressFill = document.getElementById("progress-fill");
const questionText = document.getElementById("question-text");
const likertButtons = document.querySelectorAll(".likert-btn");

const resultImg = document.getElementById("result-img");
const resultFallback = document.getElementById("result-fallback");

function getInitials(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function showScreen(screen) {
  startScreen.classList.add("hidden");
  quizScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  screen.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderQuestion() {
  const q = QUESTIONS[currentIndex];
  const pct = Math.round((currentIndex / QUESTIONS.length) * 100);

  progressText.textContent = `Question ${currentIndex + 1} / ${QUESTIONS.length}`;
  progressPercent.textContent = `${pct}%`;
  progressFill.style.width = `${pct}%`;
  questionText.textContent = q.text;

  prevBtn.disabled = currentIndex === 0;

  likertButtons.forEach((btn) => {
    const val = Number(btn.dataset.value);
    btn.classList.toggle("selected", answers[currentIndex] === val);
  });
}

function handleAnswer(value) {
  answers[currentIndex] = value;

  likertButtons.forEach((btn) => {
    btn.classList.toggle("selected", Number(btn.dataset.value) === value);
  });

  setTimeout(() => {
    if (currentIndex < QUESTIONS.length - 1) {
      currentIndex++;
      renderQuestion();
    } else {
      calculateAndShowResult();
    }
  }, 160);
}

function computeUserProfile() {
  const sums = {};
  const counts = {};

  DIM_KEYS.forEach((k) => {
    sums[k] = 0;
    counts[k] = 0;
  });

  QUESTIONS.forEach((q, i) => {
    const raw = answers[i];
    const score = q.reverse ? 6 - raw : raw;
    sums[q.dim] += score;
    counts[q.dim] += 1;
  });

  const profile = {};
  DIM_KEYS.forEach((k) => {
    profile[k] = sums[k] / counts[k];
  });
  return profile;
}

// Hybrid score: 65% centered cosine similarity + 35% Euclidean similarity.
// Prevents shy voters (mostly 2s and 4s) from getting pulled only toward mid-score characters.
function computeMatch(userProfile, charScores) {
  let sumSqDiff = 0;
  let dot = 0;
  let normU = 0;
  let normC = 0;

  DIM_KEYS.forEach((k) => {
    const u = userProfile[k];
    const c = charScores[k];
    const diff = u - c;
    sumSqDiff += diff * diff;

    const uc = u - 3;
    const cc = c - 3;
    dot += uc * cc;
    normU += uc * uc;
    normC += cc * cc;
  });

  const dist = Math.sqrt(sumSqDiff);
  const euclidSim = Math.max(0, 1 - dist / MAX_DISTANCE);

  const magU = Math.sqrt(normU);
  const magC = Math.sqrt(normC);

  let hybridScore;
  if (magU < 0.05 || magC < 0.05) {
    // Fallback to pure Euclidean if answers are completely neutral (all 3s)
    hybridScore = euclidSim;
  } else {
    const cosine01 = (dot / (magU * magC) + 1) / 2;
    hybridScore = 0.65 * cosine01 + 0.35 * euclidSim;
  }

  return {
    dist,
    hybridScore,
    matchPct: Math.round(hybridScore * 100)
  };
}

function renderPortrait(char) {
  resultFallback.textContent = getInitials(char.name);
  resultFallback.classList.add("hidden");
  resultImg.classList.remove("hidden");

  resultImg.onload = () => {
    resultImg.classList.remove("hidden");
    resultFallback.classList.add("hidden");
  };

  resultImg.onerror = () => {
    resultImg.classList.add("hidden");
    resultFallback.classList.remove("hidden");
  };

  resultImg.alt = char.name;
  resultImg.src = char.image || "";
}

function calculateAndShowResult() {
  const userProfile = computeUserProfile();

  const ranked = CHARACTERS.map((char) => {
    const result = computeMatch(userProfile, char.scores);
    return { ...char, ...result };
  }).sort((a, b) => b.hybridScore - a.hybridScore || a.dist - b.dist);

  const top = ranked[0];
  const runners = ranked.slice(1, 4);

  // Main result
  renderPortrait(top);
  document.getElementById("result-name").textContent = top.name;
  document.getElementById("result-region").textContent = top.region;
  document.getElementById("result-percent").textContent = `${top.matchPct}%`;
  document.getElementById("result-tagline").textContent = top.tagline;
  document.getElementById("result-desc").textContent = top.desc;

  // 9-dimension comparison
  const barsContainer = document.getElementById("dimension-bars");
  barsContainer.innerHTML = "";
  DIM_KEYS.forEach((k) => {
    const dim = DIMENSIONS[k];
    const userPct = ((userProfile[k] - 1) / 4) * 100;
    const charPct = ((top.scores[k] - 1) / 4) * 100;

    const row = document.createElement("div");
    row.className = "dim-row";
    row.innerHTML = `
      <div class="dim-labels">
        <span>${dim.low}</span>
        <strong>${dim.name}</strong>
        <span>${dim.high}</span>
      </div>
      <div class="dim-track">
        <div class="marker char" style="left: ${charPct}%" title="${top.name}: ${top.scores[k].toFixed(1)}"></div>
        <div class="marker user" style="left: ${userPct}%" title="You: ${userProfile[k].toFixed(1)}"></div>
      </div>
    `;
    barsContainer.appendChild(row);
  });

  // Runner-ups (Top 2 - 4)
  const runnerContainer = document.getElementById("runner-ups");
  runnerContainer.innerHTML = "";
  runners.forEach((r, idx) => {
    const card = document.createElement("div");
    card.className = "runner-card";

    const avatarHtml = r.image
      ? `<img src="${r.image}" alt="${r.name}" onerror="this.remove();" />`
      : "";

    card.innerHTML = `
      <div class="runner-left">
        <div class="runner-avatar">${avatarHtml || getInitials(r.name)}</div>
        <div>
          <h4>#${idx + 2} ${r.name} <span style="color:var(--muted);font-weight:400;">(${r.region})</span></h4>
          <p>${r.tagline}</p>
        </div>
      </div>
      <span class="runner-pct">${r.matchPct}%</span>
    `;

    // If image fails, restore initials cleanly
    const imgEl = card.querySelector(".runner-avatar img");
    if (imgEl) {
      imgEl.addEventListener("error", () => {
        const box = card.querySelector(".runner-avatar");
        box.textContent = getInitials(r.name);
      });
    }

    runnerContainer.appendChild(card);
  });

  lastResultSummary =
    `My Genshin Male Ideal Type: ${top.name} (${top.matchPct}% match)\n` +
    `Runner-ups: ${runners.map((r) => `${r.name} (${r.matchPct}%)`).join(", ")}`;

  showScreen(resultScreen);
}

// Event listeners
startBtn.addEventListener("click", () => {
  currentIndex = 0;
  answers = new Array(QUESTIONS.length).fill(null);
  renderQuestion();
  showScreen(quizScreen);
});

likertButtons.forEach((btn) => {
  btn.addEventListener("click", () => handleAnswer(Number(btn.dataset.value)));
});

prevBtn.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    renderQuestion();
  }
});

restartBtn.addEventListener("click", () => {
  currentIndex = 0;
  answers = new Array(QUESTIONS.length).fill(null);
  renderQuestion();
  showScreen(quizScreen);
});

copyBtn.addEventListener("click", () => {
  navigator.clipboard.writeText(lastResultSummary).then(() => {
    copyBtn.textContent = "Copied!";
    setTimeout(() => {
      copyBtn.textContent = "Copy Result";
    }, 1500);
  });
});