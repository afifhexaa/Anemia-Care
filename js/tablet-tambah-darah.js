(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [
    ...root.querySelectorAll(selector),
  ];

  // Reading progress
  const progress = $("#readingProgress");
  const updateProgress = () => {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
  updateProgress();

  // Active table of contents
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

  // Step-by-step TTD guide
  const steps = [
    {
      number: "LANGKAH 01",
      icon: "📦",
      title: "Periksa tablet dan petunjuknya",
      text: "Pastikan tablet berasal dari sumber yang jelas, kemasan baik, dan belum melewati tanggal kedaluwarsa. Ikuti aturan dari program atau tenaga kesehatan.",
    },
    {
      number: "LANGKAH 02",
      icon: "🍽️",
      title: "Konsumsi setelah makan",
      text: "Panduan edukasi Kementerian Kesehatan menganjurkan TTD diminum setelah makan. Cara ini juga dapat membantu mengurangi rasa tidak nyaman pada lambung.",
    },
    {
      number: "LANGKAH 03",
      icon: "💧",
      title: "Telan dengan air putih",
      text: "TTD dapat diminum bersama air putih atau jus buah. Hindari menelannya bersamaan dengan teh, kopi, atau susu karena dapat mengurangi penyerapan zat besi.",
    },
    {
      number: "LANGKAH 04",
      icon: "🍊",
      title: "Lanjutkan dengan kebiasaan yang mendukung",
      text: "Buah sumber vitamin C dapat membantu penyerapan zat besi. Catat konsumsi sesuai jadwal mingguan program dan konsultasikan jika mengalami keluhan.",
    },
  ];
  let activeStep = 0;
  const stepPanel = $("#stepPanel");
  const renderStep = () => {
    const step = steps[activeStep];
    stepPanel.innerHTML = `
      <div class="step-number">${step.number}</div>
      <div class="step-illustration" aria-hidden="true">${step.icon}</div>
      <div class="step-copy"><h3>${step.title}</h3><p>${step.text}</p></div>
      <div class="step-controls">
        <button type="button" id="prevStep" ${activeStep === 0 ? "disabled" : ""}>← Sebelumnya</button>
        <button type="button" id="nextStep">${activeStep === steps.length - 1 ? "Selesai ✓" : "Langkah berikutnya →"}</button>
      </div>`;
    $$(".step-tab").forEach((tab, index) => {
      tab.classList.toggle("active", index === activeStep);
      tab.setAttribute("aria-selected", String(index === activeStep));
    });
    $("#prevStep")?.addEventListener("click", () => {
      if (activeStep > 0) {
        activeStep--;
        renderStep();
      }
    });
    $("#nextStep")?.addEventListener("click", () => {
      if (activeStep < steps.length - 1) {
        activeStep++;
        renderStep();
      } else {
        $("#stepPanel .step-copy p").textContent =
          "Kamu telah menyelesaikan panduan singkat. Ingat untuk selalu mengikuti jadwal program dan arahan tenaga kesehatan.";
      }
    });
  };
  $$(".step-tab").forEach((tab) =>
    tab.addEventListener("click", () => {
      activeStep = Number(tab.dataset.step);
      renderStep();
    }),
  );
  renderStep();

  // Weekly reminder note. This creates text only, not a device notification.
  $("#makeReminder")?.addEventListener("click", () => {
    const day = $("#reminderDay").value;
    $("#reminderResult").innerHTML =
      `<span aria-hidden="true">🔔</span><p><b>Catatan pengingat:</b> Periksa jadwal konsumsi Tablet Tambah Darah setiap hari ${day}. Ikuti jadwal program atau arahan tenaga kesehatan. Catatan ini bukan notifikasi otomatis.</p>`;
  });

  // Knowledge quiz
  const questions = [
    {
      q: "Berapa frekuensi konsumsi TTD untuk pencegahan pada remaja putri sesuai program pemerintah?",
      a: [
        "Satu tablet setiap minggu",
        "Dua tablet setiap hari untuk semua orang",
        "Hanya ketika merasa lelah",
      ],
      correct: 0,
      why: "Program pencegahan bagi remaja putri menganjurkan satu tablet setiap minggu sepanjang tahun.",
    },
    {
      q: "Minuman apa yang sebaiknya tidak dikonsumsi bersamaan dengan TTD?",
      a: ["Air putih", "Teh, kopi, dan susu", "Jus buah sumber vitamin C"],
      correct: 1,
      why: "Teh, kopi, dan susu dapat mengurangi penyerapan zat besi. Air putih merupakan pilihan yang dianjurkan.",
    },
    {
      q: "Apa yang sebaiknya dilakukan jika lupa mengonsumsi TTD pada jadwalnya?",
      a: [
        "Menggandakan dosis pada kesempatan berikutnya",
        "Mengonsumsi beberapa tablet sekaligus",
        "Tidak menggandakan dosis dan mengikuti arahan program atau tenaga kesehatan",
      ],
      correct: 2,
      why: "Jangan menggandakan dosis. Tanyakan kepada tenaga kesehatan atau ikuti petunjuk program untuk melanjutkan jadwal.",
    },
  ];
  let currentQuestion = 0;
  let score = 0;
  let answered = false;

  const renderQuestion = () => {
    const question = questions[currentQuestion];
    $("#quizCounter").textContent =
      `PERTANYAAN ${currentQuestion + 1} DARI ${questions.length}`;
    $("#quizProgress").style.width =
      `${((currentQuestion + 1) / questions.length) * 100}%`;
    $("#quizQuestion").innerHTML = `
      <h3>${question.q}</h3>
      <div class="quiz-options">
        ${question.a.map((answer, index) => `<button type="button" data-index="${index}">${answer}</button>`).join("")}
      </div>`;
    $("#quizFeedback").textContent = "";
    $("#nextQuestion").disabled = true;
    $("#nextQuestion").textContent =
      currentQuestion === questions.length - 1
        ? "Lihat hasil"
        : "Selanjutnya →";
    answered = false;

    $$(".quiz-options button").forEach((button) => {
      button.addEventListener("click", () => {
        if (answered) return;
        answered = true;
        const chosen = Number(button.dataset.index);
        if (chosen === question.correct) score += 1;

        $$(".quiz-options button").forEach((option, index) => {
          option.disabled = true;
          if (index === question.correct) option.classList.add("correct");
          if (index === chosen && chosen !== question.correct)
            option.classList.add("wrong");
        });

        $("#quizFeedback").textContent =
          `${chosen === question.correct ? "Benar! " : "Belum tepat. "}${question.why}`;
        $("#quizScore").textContent = `Skor: ${score}`;
        $("#nextQuestion").disabled = false;
      });
    });
  };

  $("#nextQuestion")?.addEventListener("click", () => {
    if (!answered) return;
    if (currentQuestion < questions.length - 1) {
      currentQuestion += 1;
      renderQuestion();
      return;
    }

    $("#quizQuestion").innerHTML = `
      <div class="quiz-finish">
        <h3>Kuis selesai!</h3>
        <p>Skor kamu: <b>${score} dari ${questions.length}</b>.</p>
        <p>${
          score === questions.length
            ? "Hebat, semua jawaban benar!"
            : "Pelajari kembali materi dan coba lagi untuk memperkuat pemahaman."
        }</p>
        <button class="btn btn-outline" id="retryQuiz" type="button">Ulangi kuis ↻</button>
      </div>`;
    $("#quizFeedback").textContent = "";
    $("#nextQuestion").style.display = "none";
    $("#retryQuiz").addEventListener("click", () => {
      currentQuestion = 0;
      score = 0;
      $("#quizScore").textContent = "Skor: 0";
      $("#nextQuestion").style.display = "";
      renderQuestion();
    });
  });
  renderQuestion();

  // Mobile navigation
  const menuToggle = $("#menuToggle");
  const nav = $("#mainNav");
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
