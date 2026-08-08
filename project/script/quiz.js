// Quiz Data Array
const quizQuestions = [
  {
    question: "Which state is the most populous in Nigeria?",
    options: ["Lagos", "Kano", "Kaduna", "Rivers"],
    correct: 1,
    fact: "Kano State has an estimated population of over 16 million (2023), making it Nigeria's most populous state.",
  },
  {
    question: "How many states are in Nigeria, excluding the FCT?",
    options: ["30", "36", "37", "42"],
    correct: 1,
    fact: "Nigeria has 36 states plus the Federal Capital Territory (FCT), making 37 administrative units total.",
  },
  {
    question: "What is the official language of Nigeria?",
    options: ["Hausa", "Yoruba", "English", "Igbo"],
    correct: 2,
    fact: "English is the official language, used in government, education, and formal commerce across all regions.",
  },
  {
    question: "Which geopolitical zone is Lagos State located in?",
    options: ["South-East", "South-South", "South-West", "North-Central"],
    correct: 2,
    fact: "Lagos is in the South-West zone, the heartland of the Yoruba people and Nigeria's economic engine.",
  },
  {
    question: "Which ethnic group is predominant in the South-East?",
    options: ["Hausa-Fulani", "Yoruba", "Igbo", "Ijaw"],
    correct: 2,
    fact: "The Igbo people are the dominant ethnic group in Nigeria's South-East, with a rich entrepreneurial heritage.",
  },
  {
    question: "What is Nigeria's approximate total population (2025 estimate)?",
    options: ["150 million", "200 million", "230 million", "300 million"],
    correct: 2,
    fact: "Nigeria's population is estimated at approximately 230-240 million, making it Africa's most populous nation.",
  },
  {
    question: "Which city serves as Nigeria's Federal Capital Territory?",
    options: ["Lagos", "Kano", "Abuja", "Ibadan"],
    correct: 2,
    fact: "Abuja became the capital in 1991, replacing Lagos. It was purpose-built in the geographic center of the country.",
  },
  {
    question:
      "How many major ethnic groups are commonly recognized in Nigeria?",
    options: ["2", "3", "5", "10"],
    correct: 1,
    fact: "The three major groups are Hausa-Fulani (~29%), Yoruba (~21%), and Igbo (~18%). Together they comprise about 68% of the population.",
  },
  {
    question: "Which state has the smallest population in Nigeria?",
    options: ["Bayelsa", "Ekiti", "Nasarawa", "FCT"],
    correct: 0,
    fact: "Bayelsa State has the smallest population at approximately 2.4 million, located in the Niger Delta region.",
  },
  {
    question: "Which geopolitical zone contains the most states?",
    options: ["North-West", "North-East", "South-West", "South-South"],
    correct: 0,
    fact: "The North-West has 7 states: Kano, Kaduna, Katsina, Jigawa, Sokoto, Zamfara, and Kebbi.",
  },
];

// Quiz State
let quizState = {
  currentQuestion: 0,
  score: 0,
  answered: false,
  selectedAnswer: null,
};

// DOM Element Selectors
const quizStart = document.getElementById("quizStart");
const quizQuestion = document.getElementById("quizQuestion");
const quizResults = document.getElementById("quizResults");
const questionText = document.getElementById("questionText");
const answersGrid = document.getElementById("answersGrid");
const progressBar = document.getElementById("progressBar");
const questionCounter = document.getElementById("questionCounter");
const feedbackMessage = document.getElementById("feedbackMessage");
const factBox = document.getElementById("factBox");
const nextBtn = document.getElementById("nextBtn");
const scoreNumber = document.getElementById("scoreNumber");
const scoreMessage = document.getElementById("scoreMessage");
const scoreDetail = document.getElementById("scoreDetail");

// Leaderboard localStorage
const getLeaderboard = () => {
  const stored = localStorage.getItem("nigeriaQuizLeaderboard");
  return stored ? JSON.parse(stored) : [];
};

const saveLeaderboard = (entries) => {
  localStorage.setItem("nigeriaQuizLeaderboard", JSON.stringify(entries));
};

// Render Functions

const renderQuestion = () => {
  const q = quizQuestions[quizState.currentQuestion];

  // Update progress
  const progressPercent =
    (quizState.currentQuestion / quizQuestions.length) * 100;
  progressBar.style.width = `${progressPercent}%`;
  questionCounter.textContent = `Question ${quizState.currentQuestion + 1} of ${quizQuestions.length}`;

  // Render question
  questionText.textContent = q.question;

  // Render answers using template literals
  const labels = ["A", "B", "C", "D"];
  answersGrid.innerHTML = q.options
    .map(
      (opt, index) => `
    <button class="answer-btn" data-index="${index}" onclick="handleAnswerClick(${index})">
      <span class="answer-label">${labels[index]}</span>
      <span>${opt}</span>
    </button>
  `,
    )
    .join("");

  // Reset feedback
  feedbackMessage.className = "feedback-message";
  feedbackMessage.textContent = "";
  factBox.style.display = "none";
  nextBtn.style.display = "none";

  quizState.answered = false;
  quizState.selectedAnswer = null;
};

const renderResults = () => {
  quizQuestion.style.display = "none";
  quizResults.classList.add("active");

  const percentage = Math.round((quizState.score / quizQuestions.length) * 100);
  scoreNumber.textContent = `${quizState.score}/${quizQuestions.length}`;

  // Conditional branching for score message
  let message = "";
  let detail = "";
  if (percentage === 100) {
    message = "🏆 Perfect Score! You are a Nigeria Demographics Expert!";
    detail = "Incredible! You answered every question correctly.";
  } else if (percentage >= 80) {
    message = "🌟 Excellent! You really know Nigeria!";
    detail = `You got ${quizState.score} out of ${quizQuestions.length} correct. Great job!`;
  } else if (percentage >= 60) {
    message = "👍 Good effort! Keep learning.";
    detail = `You got ${quizState.score} out of ${quizQuestions.length} correct. Room to grow!`;
  } else if (percentage >= 40) {
    message = "📚 Not bad! Explore the site to learn more.";
    detail = `You got ${quizState.score} out of ${quizQuestions.length} correct. Check out the Explore page!`;
  } else {
    message = "🌱 Keep exploring! Nigeria has so much to discover.";
    detail = `You got ${quizState.score} out of ${quizQuestions.length} correct. Visit the Explore page to study up!`;
  }

  scoreMessage.textContent = message;
  scoreDetail.textContent = detail;

  renderLeaderboard();
};

const renderLeaderboard = () => {
  const tbody = document.getElementById("leaderboardBody");
  const entries = getLeaderboard();

  // Sort by score descending, then by date
  entries.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return new Date(b.date) - new Date(a.date);
  });

  if (entries.length === 0) {
    tbody.innerHTML = `<tr><td colspan="4" style="text-align: center; color: var(--text-light);">No scores yet. Be the first!</td></tr>`;
    return;
  }

  tbody.innerHTML = entries
    .slice(0, 10)
    .map((entry, index) => {
      const rankClass =
        index === 0
          ? "rank-1"
          : index === 1
            ? "rank-2"
            : index === 2
              ? "rank-3"
              : "";
      const medal =
        index === 0
          ? "🥇"
          : index === 1
            ? "🥈"
            : index === 2
              ? "🥉"
              : `${index + 1}`;
      const dateStr = new Date(entry.date).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });

      return `
      <tr>
        <td class="${rankClass}">${medal}</td>
        <td>${entry.name}</td>
        <td><strong>${entry.score}</strong> / ${entry.total}</td>
        <td>${dateStr}</td>
      </tr>
    `;
    })
    .join("");
};

// Answer Handling

const handleAnswerClick = (selectedIndex) => {
  if (quizState.answered) return;

  quizState.answered = true;
  quizState.selectedAnswer = selectedIndex;

  const q = quizQuestions[quizState.currentQuestion];
  const buttons = answersGrid.querySelectorAll(".answer-btn");

  buttons.forEach((btn, index) => {
    btn.disabled = true;
    if (index === q.correct) {
      btn.classList.add("correct");
    } else if (index === selectedIndex && selectedIndex !== q.correct) {
      btn.classList.add("incorrect");
    }
  });

  // Conditional branching for correct/incorrect
  if (selectedIndex === q.correct) {
    quizState.score++;
    feedbackMessage.textContent = "✅ Correct! Well done.";
    feedbackMessage.className = "feedback-message show correct";
  } else {
    feedbackMessage.textContent =
      "❌ Incorrect. The correct answer is highlighted.";
    feedbackMessage.className = "feedback-message show incorrect";
  }

  factBox.innerHTML = `<strong>Did you know?</strong> ${q.fact}`;
  factBox.style.display = "block";

  // Update progress bar to show completion of this question
  const progressPercent =
    ((quizState.currentQuestion + 1) / quizQuestions.length) * 100;
  progressBar.style.width = `${progressPercent}%`;

  // Show next button or finish button
  if (quizState.currentQuestion < quizQuestions.length - 1) {
    nextBtn.textContent = "Next Question →";
  } else {
    nextBtn.textContent = "See Results 🏆";
  }
  nextBtn.style.display = "inline-flex";
};

const handleNext = () => {
  if (!quizState.answered) return;

  if (quizState.currentQuestion < quizQuestions.length - 1) {
    quizState.currentQuestion++;
    renderQuestion();
  } else {
    renderResults();
  }
};

// Save Score

const handleSaveScore = (event) => {
  event.preventDefault();
  const nameInput = document.getElementById("playerName");
  const name = nameInput.value.trim();

  if (!name) {
    alert("Please enter your name to save your score.");
    return;
  }

  const entry = {
    name: name,
    score: quizState.score,
    total: quizQuestions.length,
    date: new Date().toISOString(),
  };

  const entries = getLeaderboard();
  entries.push(entry);
  saveLeaderboard(entries);

  nameInput.value = "";
  renderLeaderboard();
  alert(`Score saved! Great job, ${name}!`);
};

// Reset Quiz

const resetQuiz = () => {
  quizState = {
    currentQuestion: 0,
    score: 0,
    answered: false,
    selectedAnswer: null,
  };

  quizResults.classList.remove("active");
  quizQuestion.style.display = "block";
  renderQuestion();
};

const startQuiz = () => {
  quizStart.style.display = "none";
  quizQuestion.style.display = "block";
  renderQuestion();
};

// Event Listeners & Init

document.addEventListener("DOMContentLoaded", () => {
  // Mobile nav
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      const isExpanded = mainNav.classList.toggle("active");
      navToggle.setAttribute("aria-expanded", isExpanded);
    });
  }

  // Year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Quiz buttons
  const startBtn = document.getElementById("startBtn");
  const nextButton = document.getElementById("nextBtn");
  const restartBtn = document.getElementById("restartBtn");
  const saveScoreForm = document.getElementById("saveScoreForm");

  if (startBtn) startBtn.addEventListener("click", startQuiz);
  if (nextButton) nextButton.addEventListener("click", handleNext);
  if (restartBtn) restartBtn.addEventListener("click", resetQuiz);
  if (saveScoreForm) saveScoreForm.addEventListener("submit", handleSaveScore);

  // Initial leaderboard render (in case user visits without playing)
  renderLeaderboard();
});
