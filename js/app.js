const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];

const menuToggle = $("#menuToggle");
const mainNav = $("#mainNav");
menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute(
    "aria-label",
    open ? "Tutup navigasi" : "Buka navigasi",
  );
});
$$(".main-nav a").forEach((link) =>
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }),
);

// Food explorer: examples are educational categories, not nutrient calculations.
const foods = {
  animal: [
    ["🥩", "Daging sapi", "Contoh sumber zat besi heme"],
    ["🐟", "Ikan", "Mengandung protein dan zat besi"],
    ["🍗", "Ayam", "Sumber protein hewani"],
    ["🥚", "Telur", "Mengandung berbagai zat gizi"],
    ["🦪", "Kerang", "Beberapa jenis kaya zat besi"],
    ["🫘", "Hati", "Kaya zat besi, konsumsi sesuai anjuran"],
  ],
  plant: [
    ["🥬", "Sayuran hijau", "Contoh sumber zat besi non-heme"],
    ["🫘", "Kacang-kacangan", "Mengandung zat besi dan protein"],
    ["🟫", "Tempe", "Pangan olahan kedelai"],
    ["🟨", "Tahu", "Sumber protein nabati"],
    ["🌾", "Serealia", "Kandungan bergantung jenis dan fortifikasi"],
    ["🥜", "Biji-bijian", "Mengandung mineral dan lemak sehat"],
  ],
  vitc: [
    ["🍊", "Jeruk", "Sumber vitamin C"],
    ["🥭", "Jambu biji", "Dapat mengandung vitamin C tinggi"],
    ["🍓", "Stroberi", "Sumber vitamin C"],
    ["🥝", "Kiwi", "Sumber vitamin C"],
    ["🍅", "Tomat", "Mengandung vitamin C"],
    ["🥦", "Brokoli", "Mengandung vitamin C dan serat"],
  ],
};
function renderFoods(type) {
  $("#foodDisplay").innerHTML = foods[type]
    .map(
      (item) =>
        `<article class="food-item"><span class="food-emoji" aria-hidden="true">${item[0]}</span><b>${item[1]}</b><small>${item[2]}</small></article>`,
    )
    .join("");
}
$$(".food-tab").forEach((tab) =>
  tab.addEventListener("click", () => {
    $$(".food-tab").forEach((t) => {
      t.classList.remove("active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    renderFoods(tab.dataset.food);
  }),
);
renderFoods("animal");

// Absorption concept slider
const slider = $("#vitaminSlider");
function updateSimulation() {
  const value = Number(slider.value);
  const states = [
    {
      emoji: "?",
      title: "Zat besi non-heme",
      text: "Zat besi dari pangan nabati dapat memiliki penyerapan yang dipengaruhi oleh komposisi makanan.",
      status: "Pilih kondisi pada penggeser",
    },
    {
      emoji: "🍊",
      title: "Vitamin C ditambahkan",
      text: "Vitamin C dapat membantu meningkatkan penyerapan zat besi non-heme ketika dikonsumsi bersama makanan sumber zat besi.",
      status: "Kombinasi yang mendukung penyerapan",
    },
    {
      emoji: "🥝",
      title: "Contoh buah sumber vitamin C",
      text: "Buah seperti jambu biji, jeruk, atau kiwi dapat menjadi pilihan sumber vitamin C untuk melengkapi makanan.",
      status: "Pahami kombinasi makanan",
    },
  ];
  const s = states[value];
  $("#plateVitc").textContent = s.emoji;
  $("#simTitle").textContent = s.title;
  $("#simText").textContent = s.text;
  $("#simStatus").textContent = s.status;
}
slider.addEventListener("input", updateSimulation);

// Myth/fact cards
$$(".myth-card").forEach((card) =>
  card.addEventListener("click", () => {
    const open = card.classList.toggle("open");
    card.setAttribute("aria-expanded", String(open));
  }),
);

// Learning quiz. This is not the research pre-test/post-test instrument.
const questions = [
  {
    q: "Apa fungsi utama hemoglobin dalam tubuh?",
    a: [
      "Mencerna makanan",
      "Membantu membawa oksigen",
      "Mengatur suhu tubuh",
      "Membentuk vitamin",
    ],
    correct: 1,
    why: "Hemoglobin dalam sel darah merah membantu mengikat dan membawa oksigen ke jaringan tubuh.",
  },
  {
    q: "Manakah pernyataan yang tepat tentang penyebab anemia?",
    a: [
      "Semua anemia disebabkan kurang zat besi",
      "Anemia hanya terjadi pada remaja putri",
      "Anemia dapat disebabkan oleh berbagai faktor",
      "Anemia selalu menimbulkan gejala berat",
    ],
    correct: 2,
    why: "Anemia dapat disebabkan kekurangan zat gizi, kehilangan darah, infeksi, penyakit tertentu, dan faktor lainnya.",
  },
  {
    q: "Vitamin C berperan dalam penyerapan jenis zat besi yang mana?",
    a: [
      "Zat besi non-heme",
      "Zat besi heme saja",
      "Semua mineral secara sama",
      "Tidak berperan",
    ],
    correct: 0,
    why: "Vitamin C dapat membantu penyerapan zat besi non-heme yang banyak ditemukan pada pangan nabati.",
  },
  {
    q: "Apa kepanjangan TTD dalam program kesehatan remaja?",
    a: [
      "Terapi Tubuh Dasar",
      "Tablet Tambah Darah",
      "Tambahan Tinggi Daya",
      "Tindakan Terapi Darurat",
    ],
    correct: 1,
    why: "TTD adalah Tablet Tambah Darah, suplemen yang mengandung zat besi dan asam folat.",
  },
  {
    q: "Apa langkah tepat jika mengalami keluhan yang diduga berkaitan dengan anemia?",
    a: [
      "Mendiagnosis sendiri dari gejala",
      "Mengonsumsi suplemen sebanyak mungkin",
      "Mengabaikannya jika masih bisa beraktivitas",
      "Berkonsultasi dan melakukan pemeriksaan sesuai anjuran tenaga kesehatan",
    ],
    correct: 3,
    why: "Gejala tidak cukup untuk memastikan anemia. Pemeriksaan dan penilaian tenaga kesehatan diperlukan.",
  },
];
let questionIndex = 0,
  score = 0,
  chosen = null,
  answered = false;
function renderQuestion() {
  const q = questions[questionIndex];
  $("#questionCount").textContent =
    `PERTANYAAN ${String(questionIndex + 1).padStart(2, "0")} / ${questions.length}`;
  $("#quizProgressText").textContent =
    `${Math.round(((questionIndex + 1) / questions.length) * 100)}%`;
  $("#quizProgress").style.width =
    `${((questionIndex + 1) / questions.length) * 100}%`;
  $("#questionText").textContent = q.q;
  $("#feedback").textContent = "Pilih satu jawaban yang paling tepat.";
  $("#nextQuestion").disabled = true;
  $("#nextQuestion").textContent =
    questionIndex === questions.length - 1 ? "Lihat hasil" : "Selanjutnya →";
  $("#answerList").innerHTML = q.a
    .map(
      (a, i) =>
        `<button class="answer-option" data-index="${i}">${String.fromCharCode(65 + i)}. ${a}</button>`,
    )
    .join("");
  $$(".answer-option").forEach((btn) =>
    btn.addEventListener("click", () =>
      selectAnswer(Number(btn.dataset.index)),
    ),
  );
  chosen = null;
  answered = false;
}
function selectAnswer(index) {
  if (answered) return;
  answered = true;
  chosen = index;
  const q = questions[questionIndex];
  $$(".answer-option").forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.correct) btn.classList.add("correct");
    else if (i === index) btn.classList.add("wrong");
  });
  if (index === q.correct) {
    score++;
    $("#feedback").textContent = "Tepat! " + q.why;
  } else $("#feedback").textContent = "Belum tepat. " + q.why;
  $("#nextQuestion").disabled = false;
}
function showResult() {
  $("#quizBox").innerHTML =
    `<div class="quiz-result"><div class="eyebrow">HASIL BELAJAR</div><div class="score">${score}/${questions.length}</div><h3>${score >= 4 ? "Bagus sekali!" : "Terus belajar, ya!"}</h3><p>Kamu telah menyelesaikan kuis edukasi ANEMIA CARE. Buka kembali materi untuk memperkuat pemahamanmu.</p><button class="btn btn-primary" id="retryQuiz">Ulangi kuis ↻</button></div>`;
  $("#retryQuiz").addEventListener("click", () => {
    questionIndex = 0;
    score = 0;
    $("#quizBox").innerHTML =
      `<div class="quiz-top"><span id="questionCount"></span><span id="quizProgressText"></span></div><div class="progress-track"><span id="quizProgress"></span></div><h3 id="questionText"></h3><div class="answer-list" id="answerList"></div><div class="quiz-bottom"><span id="feedback" aria-live="polite"></span><button class="btn btn-primary" id="nextQuestion" disabled>Selanjutnya →</button></div>`;
    bindNext();
    renderQuestion();
  });
}
function bindNext() {
  $("#nextQuestion").addEventListener("click", () => {
    if (!answered) return;
    if (questionIndex < questions.length - 1) {
      questionIndex++;
      renderQuestion();
    } else showResult();
  });
}
bindNext();
renderQuestion();

$("#year").textContent = new Date().getFullYear();
