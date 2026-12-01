/* =========================================
   FOOD EXPLORER
========================================= */

// Database makanan
const foods = {
  // =======================================
  // PANGAN HEWANI
  // =======================================
  animal: {
    title: "Pangan Hewani",
    subtitle: "Sumber zat besi heme yang lebih mudah diserap tubuh.",
    type: "ZAT BESI HEME",
    color: "animal",

    items: [
      {
        name: "Hati Ayam",
        iron: "15,8",
        unit: "mg",
        image: "Hati Ayam.webp",
        nutrient: "Zat besi",
        description: "Mengandung zat besi yang tinggi.",
        detail: "Juga mengandung protein dan vitamin B12.",
      },
      {
        name: "Kerang Segar",
        iron: "15,6",
        unit: "mg",
        image: "Kerang Segar.webp",
        nutrient: "Zat besi",
        description: "Salah satu sumber zat besi dari hasil laut.",
        detail: "Mengandung protein dan mineral.",
      },
      {
        name: "Hati Sapi",
        iron: "6,6",
        unit: "mg",
        image: "Hati Sapi.webp",
        nutrient: "Zat besi",
        description: "Mengandung zat besi dan vitamin B12.",
        detail: "Mendukung pembentukan sel darah merah.",
      },
      {
        name: "Daging Sapi",
        iron: "2,9",
        unit: "mg",
        image: "Daging Sapi.webp",
        nutrient: "Zat besi",
        description: "Sumber zat besi heme dan protein.",
        detail: "Mengandung protein berkualitas tinggi.",
      },
      {
        name: "Daging Ayam",
        iron: "1,5",
        unit: "mg",
        image: "Daging Ayam.webp",
        nutrient: "Zat besi",
        description: "Mengandung protein dan zat besi.",
        detail: "Dapat menjadi bagian dari menu bergizi seimbang.",
      },
    ],
  },

  // =======================================
  // PANGAN NABATI
  // =======================================
  plant: {
    title: "Sumber Zat Besi Nabati",
    subtitle:
      "Zat besi non-heme terdapat pada kacang-kacangan, sayuran, dan olahan kedelai.",
    type: "ZAT BESI NON-HEME",
    color: "plant",

    items: [
      {
        name: "Kacang Kedelai",
        iron: "10,0",
        unit: "mg",
        image: "Kacang Kedelai.webp",
        nutrient: "Zat besi",
        description: "Sumber zat besi nabati.",
        detail: "Mengandung protein dan lemak tidak jenuh.",
      },
      {
        name: "Kacang Hijau",
        iron: "7,5",
        unit: "mg",
        image: "Kacang Hijau.webp",
        nutrient: "Zat besi",
        description: "Kaya zat besi dan serat pangan.",
        detail: "Mengandung protein nabati dan folat.",
      },
      {
        name: "Bayam Hijau",
        iron: "3,5",
        unit: "mg",
        image: "Bayam Hijau.webp",
        nutrient: "Zat besi",
        description: "Sayuran hijau sumber zat besi non-heme.",
        detail: "Mengandung serat, folat, dan vitamin C.",
      },
      {
        name: "Tahu",
        iron: "3,4",
        unit: "mg",
        image: "Tahu.webp",
        nutrient: "Zat besi",
        description: "Olahan kedelai yang mudah ditemukan.",
        detail: "Mengandung protein dan kalsium.",
      },
      {
        name: "Tempe",
        iron: "2,6",
        unit: "mg",
        image: "Tempe.webp",
        nutrient: "Zat besi",
        description: "Pangan fermentasi berbahan kedelai.",
        detail: "Sumber protein nabati dan serat.",
      },
    ],
  },

  // =======================================
  // SUMBER VITAMIN C
  // =======================================
  vitc: {
    title: "Sumber Vitamin C",
    subtitle: "Vitamin C membantu meningkatkan penyerapan zat besi non-heme.",
    type: "VITAMIN C",
    color: "vitc",

    items: [
      {
        name: "Jambu Biji",
        vitaminC: "87",
        unit: "mg",
        image: "Jambu Biji.webp",
        nutrient: "Vitamin C",
        description: "Salah satu buah dengan kandungan vitamin C tinggi.",
        detail: "Juga mengandung serat dan antioksidan.",
      },
      {
        name: "Pepaya",
        vitaminC: "78",
        unit: "mg",
        image: "Pepaya.webp",
        nutrient: "Vitamin C",
        description: "Buah yang kaya vitamin C.",
        detail: "Mengandung serat dan provitamin A.",
      },
      {
        name: "Rambutan",
        vitaminC: "58",
        unit: "mg",
        image: "Rambutan.webp",
        nutrient: "Vitamin C",
        description: "Buah tropis dengan kandungan vitamin C.",
        detail: "Mengandung karbohidrat dan serat.",
      },
      {
        name: "Lemon",
        vitaminC: "50",
        unit: "mg",
        image: "Lemon.webp",
        nutrient: "Vitamin C",
        description: "Buah sitrus sumber vitamin C.",
        detail: "Mengandung asam sitrat.",
      },
      {
        name: "Jeruk Manis",
        vitaminC: "49",
        unit: "mg",
        image: "Jeruk Manis.webp",
        nutrient: "Vitamin C",
        description: "Buah yang mudah ditemukan sehari-hari.",
        detail: "Mengandung air, serat, dan folat.",
      },
      {
        name: "Belimbing",
        vitaminC: "35",
        unit: "mg",
        image: "Belimbing.webp",
        nutrient: "Vitamin C",
        description: "Buah segar dengan kandungan vitamin C.",
        detail: "Mengandung air dan serat pangan.",
      },
    ],
  },
};

// =========================================
// ELEMEN HTML
// =========================================

const foodDisplay = document.getElementById("foodDisplay");
const foodTabs = document.querySelectorAll(".food-tab");

// =========================================
// FUNGSI RENDER MAKANAN
// =========================================

function renderFoods(category) {
  const group = foods[category];

  if (!group || !foodDisplay) {
    console.error(
      "Food Explorer: kategori atau elemen tidak ditemukan.",
      category,
    );
    return;
  }

  foodDisplay.innerHTML = `
    <div class="food-display-heading">
      <div>
        <span class="food-display-label">
          ${group.type}
        </span>

        <h3>${group.title}</h3>

        <p>${group.subtitle}</p>
      </div>

      <span class="food-count">
        ${group.items.length} bahan pangan
      </span>
    </div>

    <div class="food-grid">

      ${group.items
        .map(
          (food, index) => `
            <article
              class="food-card ${group.color}"
              style="--card-index: ${index}"
            >

              <div class="food-card-visual">

                ${
                  food.image
                    ? `
                      <img
                        src="assets/images/${food.image}"
                        alt="${food.name}"
                        loading="lazy"
                        width="400"
                        height="400"
                        onerror="this.style.display='none'"
                      />
                    `
                    : `
                      <div class="food-card-icon">
                        <i data-lucide="${food.icon || "utensils"}"></i>
                      </div>
                    `
                }

                <span class="food-card-number">
                  ${String(index + 1).padStart(2, "0")}
                </span>

              </div>

              <div class="food-card-content">

                <h4>${food.name}</h4>

                <p class="food-description">
                  ${food.description}
                </p>

                <div class="food-nutrient">

                  <div>
                    <span>${food.nutrient}</span>

                    <strong>
                      ${food.iron ?? food.vitaminC}
                      <small>${food.unit}</small>
                    </strong>
                  </div>

                  <span class="nutrient-unit">
                    / 100 g BDD
                  </span>

                </div>

                <div class="food-detail">
                  <i data-lucide="check-circle-2"></i>
                  <span>${food.detail}</span>
                </div>

              </div>

            </article>
          `,
        )
        .join("")}

    </div>
  `;

  // Render ikon Lucide
  if (window.lucide) {
    window.lucide.createIcons();
  }

  console.log("Food Explorer berhasil ditampilkan:", category);
}

// =========================================
// EVENT LISTENER KATEGORI
// =========================================

foodTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const category = tab.dataset.food;

    // Reset semua tab
    foodTabs.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });

    // Aktifkan tab yang dipilih
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");

    // Render kategori terpilih
    renderFoods(category);
  });
});

// =========================================
// RENDER KATEGORI AWAL
// =========================================

renderFoods("animal");
