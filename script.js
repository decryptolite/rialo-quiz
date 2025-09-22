const splash = document.getElementById("splash");
const startBtn = document.getElementById("startBtn");
const quiz = document.getElementById("quiz");
const result = document.getElementById("result");
const restartBtn = document.getElementById("restartBtn");

const els = {
  question: document.getElementById("question"),
  options: document.getElementById("options"),
  timerText: document.getElementById("timer-text"),
  timerCircle: document.querySelector(".timer-circle"),
  score: document.getElementById("score")
};

let current = 0, scoreCount = 0, timer, circumference;
const QUESTION_TIME = 25;

// Questions Array
const questions = [
  {
    q: "What is the primary mission of Rialo, built by Subzero Labs?",
    options: ["Launching a cryptocurrency exchange", "Building a developer-first blockchain for scalable dApps", "Creating a centralized cloud platform", "Developing a social media network"],
    answer: 1
  },
  {
    q: "What type of applications is Rialo designed to support?",
    options: ["Centralized payment systems", "Mobile games only", "Internet-scale decentralized applications (dApps)", "Desktop software"],
    answer: 2
  },
  {
    q: "Which company founded Rialo?",
    options: ["a16z", "Mysten Labs", "Subzero Labs", "Binance Labs"],
    answer: 2
  },
  {
    q: "How much funding was raised in Rialo’s seed round?",
    options: ["$25M", "$20M", "$15M", "$10M"],
    answer: 1
  },
  {
    q: "Who led Rialo’s seed funding round?",
    options: ["Solana Foundation", "Hashed", "Pantera Capital", "Coinbase Ventures"],
    answer: 2
  },
  {
    q: "Which smart contract architecture does Rialo use for complex computations?",
    options: ["Cosmos SDK", "RISC-V", "WASM", "EVM"],
    answer: 1
  },
  {
    q: "What blockchain’s virtual machine is Rialo compatible with to ease developer migration?",
    options: ["Polkadot", "Ethereum", "Bitcoin", "Solana"],
    answer: 3
  },
  {
    q: "How does Rialo eliminate the need for oracles in DeFi protocols?",
    options: ["Third-party APIs", "Native internet interaction for real-time data", "Manual data input", "Using centralized servers"],
    answer: 1
  },
  {
    q: "What is Rialo’s core mantra as stated in their X bio?",
    options: ["Connect. Trade. Grow.", "Build. Launch. Profit.", "Rethink. Rebuild. Rialo.", "Innovate. Accelerate. Dominate."],
    answer: 2
  },
  {
    q: "What type of execution model does Rialo use for Web2-level responsiveness?",
    options: ["Proof-of-stake voting", "Sequential block processing", "Event-driven execution", "Batch transaction bundling"],
    answer: 2
  },
  {
    q: "What feature ensures privacy in Rialo’s blockchain?",
    options: ["Anonymous wallet mixing", "Public key broadcasting", "Identity-based encryption and confidential compute", "Open transaction logs"],
    answer: 2
  },
  {
    q: "What previous company did Rialo’s co-founder Adepoju work at before Subzero Labs?",
    options: ["Amazon", "Netflix", "Google", "Meta"],
    answer: 1
  },
  {
    q: "How can developers earn early access roles in Rialo’s Discord community?",
    options: ["Completing a survey", "Inviting 50 friends", "Paying a fee", "Connecting GitHub"],
    answer: 3
  },
  {
    q: "What is one benefit of Rialo’s Solana VM compatibility?",
    options: ["Limited smart contract support", "Higher gas fees", "Easier porting of existing Solana apps", "Slower transaction speeds"],
    answer: 2
  },
  {
    q: "What kind of data access does Rialo provide to developers for dApps?",
    options: ["Centralized database queries", "Real-time, trust-minimized internet data", "Historical blockchain data only", "Simulated testnet data"],
    answer: 1
  },
  {
    q: "What is a key advantage of Rialo’s RISC-V architecture?",
    options: ["Requires external validators", "Supports only basic transactions", "Limits developer flexibility", "Enables custom logic and complex computations"],
    answer: 3
  },
  {
    q: "What type of developers is Rialo primarily targeting?",
    options: ["Centralized app developers", "Web3 developers building scalable dApps", "Game developers only", "Web2 developers only"],
    answer: 1
  },
  {
    q: "How does Rialo’s event-driven execution benefit dApps?",
    options: ["Increases latency", "Mimics Web2 app responsiveness", "Requires manual triggers", "Delays transaction processing"],
    answer: 1
  },
  {
    q: "What is one way non-developers can contribute to Rialo’s community?",
    options: ["Hosting nodes", "Writing code", "Posting guides on Discord", "Paying for access"],
    answer: 2
  },
  {
    q: "What makes Rialo’s blockchain secure by default?",
    options: ["Centralized key management", "Identity-based encryption", "Public transaction auditing", "Open-source wallets"],
    answer: 1
  }
];

// Start Quiz
startBtn.addEventListener("click", () => {
  splash.classList.add("hidden");
  quiz.classList.remove("hidden");
  loadQuestion();
});

// Restart Quiz
restartBtn.addEventListener("click", () => {
  result.classList.add("hidden");
  current = 0; scoreCount = 0;
  quiz.classList.remove("hidden");
  loadQuestion();
});

// Load Question
function loadQuestion() {
  clearInterval(timer);
  if (current >= questions.length) return finishQuiz();

  let q = questions[current];
  els.question.textContent = q.q;
  els.options.innerHTML = "";

  q.options.forEach((opt, i) => {
    let btn = document.createElement("button");
    btn.textContent = opt;
    btn.addEventListener("click", () => handleAnswer(i, q.answer, btn));
    els.options.appendChild(btn);
  });

  startTimer();
}

// Handle Answer
function handleAnswer(selected, correct, btn) {
  clearInterval(timer);
  if (selected === correct) {
    btn.classList.add("correct");
    scoreCount++;
  } else {
    btn.classList.add("wrong");
    els.options.children[correct].classList.add("correct");
  }

  setTimeout(() => {
    current++;
    loadQuestion();
  }, 1200);
}

// Timer
function startTimer() {
  let time = QUESTION_TIME;
  els.timerText.textContent = time;
  circumference = els.timerCircle.r.baseVal.value * 2 * Math.PI;

  els.timerCircle.style.strokeDasharray = circumference;
  els.timerCircle.style.strokeDashoffset = 0;

  timer = setInterval(() => {
    time--;
    els.timerText.textContent = time;
    const offset = circumference - (time / QUESTION_TIME) * circumference;
    els.timerCircle.style.strokeDashoffset = offset;

    if (time <= 0) {
      clearInterval(timer);
      current++;
      loadQuestion();
    }
  }, 1000);
}

// Finish Quiz
function finishQuiz() {
  quiz.classList.add("hidden");
  result.classList.remove("hidden");
  els.score.textContent = `You scored ${scoreCount} / ${questions.length} (${Math.round((scoreCount/questions.length)*100)}%) 🎉`;

  // Confetti effect
  for (let i = 0; i < 50; i++) {
    let conf = document.createElement("div");
    conf.className = "confetti";
    conf.style.left = Math.random() * 100 + "vw";
    conf.style.animationDuration = 2 + Math.random() * 3 + "s";
    result.appendChild(conf);
    setTimeout(() => conf.remove(), 5000);
  }
}

