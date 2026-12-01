(() => {
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];

  const progress = $("#readingProgress");
  const updateProgress = () => {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  const sections = $$(".lesson-section[id]");
  const tocLinks = $$(".toc-link");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            tocLinks.forEach((link) =>
              link.classList.toggle(
                "active",
                link.getAttribute("href") === `#${entry.target.id}`,
              ),
            );
          }
        });
      },
      { rootMargin: "-18% 0px -68% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
  }

  const foodData = {
    hewani: {
      icon: "🐟",
      title: "Pangan hewani",
      text: "Ikan, daging, ayam, dan kerang merupakan contoh sumber zat besi heme. Pilih bahan pangan yang aman dan olah hingga matang sesuai anjuran keamanan pangan.",
      tags: ["Ikan", "Daging", "Ayam", "Kerang"],
    },
    nabati: {
      icon: "🫘",
      title: "Pangan nabati",
      text: "Kacang-kacangan, tahu, tempe, dan beberapa sayuran merupakan contoh sumber zat besi non-heme. Padukan dengan pangan sumber vitamin C untuk membantu penyerapannya.",
      tags: ["Tempe", "Tahu", "Kacang merah", "Sayuran hijau"],
    },
    fortifikasi: {
      icon: "🥣",
      title: "Pangan fortifikasi",
      text: "Sebagian produk pangan, misalnya tepung terigu atau sereal tertentu, dapat difortifikasi dengan zat besi. Periksa label kemasan untuk mengetahui kandungan zat gizi produk.",
      tags: ["Tepung fortifikasi", "Sereal fortifikasi", "Produk berlabel"],
    },
  };
  $$(".food-tab").forEach((tab) =>
    tab.addEventListener("click", () => {
      $$(".food-tab").forEach((item) => {
        item.classList.remove("active");
        item.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      const item = foodData[tab.dataset.food];
      $("#foodPanel").innerHTML =
        `<div class="food-panel-icon">${item.icon}</div><div><h3>${item.title}</h3><p>${item.text}</p><div class="example-list">${item.tags.map((tag) => `<span>${tag}</span>`).join("")}</div></div>`;
    }),
  );

  $("#buildMeal")?.addEventListener("click", () => {
    const iron = $("#ironChoice").value;
    const vitamin = $("#vitCChoice").value;
    $("#mealResult").innerHTML =
      `<span class="meal-result-icon">🍽️</span><div><b>${iron} + ${vitamin}</b><p>Kombinasi ini memasangkan pilihan sumber zat besi dengan pangan sumber vitamin C. Vitamin C dapat membantu penyerapan zat besi non-heme, terutama dari bahan pangan nabati.</p></div>`;
  });

  const questions = [
    {
      q: "Apa peran utama zat besi dalam pembentukan sel darah merah?",
      a: [
        "Membentuk hemoglobin",
        "Menghasilkan vitamin C",
        "Menggantikan fungsi oksigen",
      ],
      correct: 0,
      why: "Zat besi merupakan komponen penting hemoglobin yang membantu pengangkutan oksigen.",
    },
    {
      q: "Manakah contoh sumber zat besi non-heme?",
      a: ["Daging sapi", "Tempe dan kacang-kacangan", "Ikan laut"],
      correct: 1,
      why: "Tempe dan kacang-kacangan merupakan pangan nabati yang mengandung zat besi non-heme.",
    },
    {
      q: "Apa yang dapat membantu penyerapan zat besi non-heme?",
      a: [
        "Minum teh saat makan",
        "Vitamin C dari buah",
        "Menghindari semua sayuran",
      ],
      correct: 1,
      why: "Vitamin C dapat meningkatkan penyerapan zat besi non-heme.",
    },
  ];
  let current = 0,
    score = 0,
    answered = false;
  const renderQuestion = () => {
    const q = questions[current];
    $("#quizCounter").textContent =
      `PERTANYAAN ${current + 1} DARI ${questions.length}`;
    $("#quizProgress").style.width =
      `${((current + 1) / questions.length) * 100}%`;
    $("#quizQuestion").innerHTML =
      `<h3>${q.q}</h3><div class="quiz-options">${q.a.map((answer, i) => `<button type="button" data-index="${i}">${answer}</button>`).join("")}</div>`;
    $("#quizFeedback").textContent = "";
    $("#nextQuestion").disabled = true;
    $("#nextQuestion").textContent =
      current === questions.length - 1 ? "Lihat hasil" : "Selanjutnya →";
    answered = false;
    $$(".quiz-options button").forEach((button) =>
      button.addEventListener("click", () => {
        if (answered) return;
        answered = true;
        const chosen = Number(button.dataset.index);
        if (chosen === q.correct) score++;
        $$(".quiz-options button").forEach((option, i) => {
          option.disabled = true;
          if (i === q.correct) option.classList.add("correct");
          if (i === chosen && chosen !== q.correct)
            option.classList.add("wrong");
        });
        $("#quizFeedback").textContent =
          `${chosen === q.correct ? "Benar! " : "Belum tepat. "}${q.why}`;
        $("#quizScore").textContent = `Skor: ${score}`;
        $("#nextQuestion").disabled = false;
      }),
    );
  };
  $("#nextQuestion")?.addEventListener("click", () => {
    if (!answered) return;
    if (current < questions.length - 1) {
      current++;
      renderQuestion();
    } else {
      $("#quizQuestion").innerHTML =
        `<div class="quiz-finish"><h3>Kuis selesai!</h3><p>Skor kamu: <b>${score} dari ${questions.length}</b>.</p><p>${score === questions.length ? "Hebat, semua jawaban benar!" : "Terus pelajari materi dan coba lagi untuk memperkuat pemahaman."}</p><button class="btn btn-outline" id="retryQuiz">Ulangi kuis ↻</button></div>`;
      $("#quizFeedback").textContent = "";
      $("#nextQuestion").style.display = "none";
      $("#retryQuiz").addEventListener("click", () => {
        current = 0;
        score = 0;
        $("#quizScore").textContent = "Skor: 0";
        $("#nextQuestion").style.display = "";
        renderQuestion();
      });
    }
  });
  renderQuestion();

  const menuToggle = $("#menuToggle"),
    nav = $("#mainNav");
  menuToggle?.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    nav?.classList.toggle("open", !expanded);
  });
  nav?.querySelectorAll("a").forEach((link) =>
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    }),
  );
})();
