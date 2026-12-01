(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [
    ...root.querySelectorAll(selector),
  ];

  const progress = $("#readingProgress");
  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress)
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
          if (entry.isIntersecting)
            tocLinks.forEach((link) =>
              link.classList.toggle(
                "active",
                link.getAttribute("href") === `#${entry.target.id}`,
              ),
            );
        });
      },
      { rootMargin: "-18% 0px -68% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
  }

  const habitChecks = $$('.habit-option input[type="checkbox"]');
  const habitCount = $("#habitCount");
  const habitProgress = $("#habitProgress");
  const habitMessage = $("#habitMessage");
  const updateHabits = () => {
    const count = habitChecks.filter((item) => item.checked).length;
    if (habitCount) habitCount.textContent = `${count}/${habitChecks.length}`;
    if (habitProgress)
      habitProgress.style.width = `${(count / habitChecks.length) * 100}%`;
    if (habitMessage) {
      habitMessage.textContent =
        count === 0
          ? "Belum ada kebiasaan yang dipilih. Mulai dari satu langkah sederhana."
          : count === habitChecks.length
            ? "Semua kebiasaan telah dipilih. Pilih yang realistis dan lakukan secara bertahap."
            : `${count} kebiasaan dipilih. Bagus! Fokus pada langkah yang paling mudah dilakukan terlebih dahulu.`;
    }
  };
  habitChecks.forEach((input) =>
    input.addEventListener("change", updateHabits),
  );
  $("#resetHabits")?.addEventListener("click", () => {
    habitChecks.forEach((input) => {
      input.checked = false;
    });
    updateHabits();
  });
  updateHabits();

  const questions = [
    {
      q: "Apa langkah yang dapat membantu penyerapan zat besi non-heme?",
      a: [
        "Memadukannya dengan sumber vitamin C",
        "Minum teh bersamaan dengan makan",
        "Menghindari buah dan sayur",
      ],
      correct: 0,
      why: "Vitamin C dapat membantu meningkatkan penyerapan zat besi non-heme.",
    },
    {
      q: "Mengapa pemeriksaan hemoglobin dapat diperlukan?",
      a: [
        "Untuk memastikan diagnosis dan membantu penilaian",
        "Untuk mengetahui golongan darah saja",
        "Karena semua rasa lelah pasti anemia",
      ],
      correct: 0,
      why: "Gejala saja tidak cukup untuk memastikan anemia. Pemeriksaan membantu menilai kadar hemoglobin.",
    },
    {
      q: "Bagaimana sebaiknya mengonsumsi Tablet Tambah Darah?",
      a: [
        "Menggandakan dosis jika lupa",
        "Mengikuti aturan program dan petunjuk tenaga kesehatan",
        "Mengonsumsi sebanyak mungkin agar cepat sehat",
      ],
      correct: 1,
      why: "TTD digunakan sesuai ketentuan program atau petunjuk tenaga kesehatan, bukan dengan menggandakan dosis.",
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
        `<h3>Kuis selesai!</h3><p>Skor kamu: <b>${score} dari ${questions.length}</b>.</p><p>${score === questions.length ? "Hebat, semua jawaban benar!" : "Pelajari kembali materi dan coba lagi untuk memperkuat pemahaman."}</p><button class="btn btn-outline" id="retryQuiz" type="button">Ulangi kuis ↻</button>`;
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
