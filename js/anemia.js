const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)];
const menuToggle = $("#menuToggle"),
  mainNav = $("#mainNav");
menuToggle?.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute(
    "aria-label",
    open ? "Tutup navigasi" : "Buka navigasi",
  );
});
$$(".main-nav a").forEach((a) =>
  a.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  }),
);
$("#year").textContent = new Date().getFullYear();
function updateProgress() {
  const d = document.documentElement,
    max = d.scrollHeight - innerHeight,
    v = max > 0 ? Math.min(100, Math.max(0, (scrollY / max) * 100)) : 0;
  $("#readingProgress").style.width = `${v}%`;
  $("#progressLabel").textContent = `${Math.round(v)}%`;
}
addEventListener("scroll", updateProgress, { passive: true });
updateProgress();
const toc = $$(".toc-link"),
  sections = toc
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting)
          toc.forEach((a) =>
            a.classList.toggle(
              "active",
              a.getAttribute("href") === `#${e.target.id}`,
            ),
          );
      }),
    { rootMargin: "-18% 0px -68% 0px" },
  );
  sections.forEach((s) => io.observe(s));
}
const roleText = {
  oxygen:
    "Oksigen dari udara masuk ke paru-paru dan berdifusi ke dalam darah. Di sinilah hemoglobin dapat mengikat oksigen.",
  transport:
    "Sel darah merah yang mengandung hemoglobin bergerak mengikuti aliran darah untuk mengantarkan oksigen ke jaringan.",
  tissue:
    "Oksigen dilepaskan dan digunakan oleh jaringan tubuh untuk mendukung fungsi sel dan menghasilkan energi.",
};
$$(".role-btn").forEach((b) =>
  b.addEventListener("click", () => {
    $$(".role-btn").forEach((x) => x.classList.remove("active"));
    b.classList.add("active");
    $("#roleDescription").textContent = roleText[b.dataset.role];
  }),
);
$$(".cause-card").forEach((c) =>
  c.addEventListener("click", () => {
    const open = c.classList.toggle("open");
    c.setAttribute("aria-expanded", String(open));
    c.querySelector("small").textContent = open
      ? "Tutup detail −"
      : "Ketuk untuk detail +";
  }),
);
const opts = $$(".mini-options button"),
  feedback = $("#miniFeedback");
opts.forEach((b) =>
  b.addEventListener("click", () => {
    opts.forEach((o) => {
      o.disabled = true;
      o.classList.remove("correct", "incorrect");
    });
    if (b.dataset.correct === "true") {
      b.classList.add("correct");
      feedback.textContent =
        "Benar! Anemia ditentukan melalui pemeriksaan kadar hemoglobin dengan ambang yang sesuai kelompok usia dan kondisi fisiologis.";
    } else {
      b.classList.add("incorrect");
      opts.find((o) => o.dataset.correct === "true").classList.add("correct");
      feedback.textContent =
        "Belum tepat. Gejala saja tidak memastikan anemia, dan penyebab anemia tidak selalu kekurangan zat besi. Pemeriksaan Hb diperlukan.";
    }
  }),
);
$("#resetMiniQuiz").addEventListener("click", () => {
  opts.forEach((o) => {
    o.disabled = false;
    o.classList.remove("correct", "incorrect");
  });
  feedback.textContent = "Pilih satu jawaban untuk melihat pembahasan.";
});
