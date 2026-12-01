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

/* =========================================
   KALKULATOR KEBUTUHAN GIZI HARIAN
   Sumber: Permenkes RI No. 28 Tahun 2019
   Lampiran I, Tabel 1, 2, dan 3

   Sasaran: Usia 10-18 tahun
========================================= */

/*
  Setiap array nutrisi menggunakan format:
  [nama, nilai, satuan, deskripsi]
*/

const nutritionAKG = {
  male: {
    "10-12": {
      group: "10–12 tahun",
      macro: [
        ["Energi", 2000, "kkal", "Kebutuhan energi harian"],
        ["Protein", 50, "g", "Mendukung pertumbuhan dan perbaikan jaringan"],
        [
          "Lemak total",
          65,
          "g",
          "Sumber energi dan membantu penyerapan vitamin",
        ],
        ["Omega 3", 1.2, "g", "Asam lemak esensial"],
        ["Omega 6", 12, "g", "Asam lemak esensial"],
        ["Karbohidrat", 300, "g", "Sumber energi utama tubuh"],
        ["Serat", 28, "g", "Mendukung kesehatan pencernaan"],
        ["Air", 1850, "ml", "Acuan kebutuhan air harian"],
      ],
      vitamin: [
        ["Vitamin A", 600, "RE", "Mendukung kesehatan mata dan pertumbuhan"],
        ["Vitamin D", 15, "mcg", "Membantu penyerapan kalsium"],
        ["Vitamin E", 11, "mg", "Antioksidan"],
        ["Vitamin K", 35, "mcg", "Berperan dalam pembekuan darah"],
        ["Vitamin B1", 1.1, "mg", "Mendukung metabolisme energi"],
        ["Vitamin B2", 1.3, "mg", "Mendukung metabolisme energi"],
        ["Vitamin B3", 12, "mg", "Mendukung fungsi metabolisme"],
        ["Vitamin B5", 5, "mg", "Membantu metabolisme zat gizi"],
        ["Vitamin B6", 1.3, "mg", "Berperan dalam metabolisme protein"],
        ["Folat", 400, "mcg", "Mendukung pembentukan sel"],
        ["Vitamin B12", 3.5, "mcg", "Mendukung pembentukan sel darah merah"],
        ["Biotin", 20, "mcg", "Mendukung metabolisme zat gizi"],
        ["Kolin", 375, "mg", "Mendukung fungsi sel dan saraf"],
        [
          "Vitamin C",
          50,
          "mg",
          "Mendukung daya tahan tubuh dan penyerapan zat besi",
        ],
      ],
      mineral: [
        ["Kalsium", 1200, "mg", "Mendukung pembentukan tulang"],
        ["Fosfor", 1250, "mg", "Mendukung tulang dan gigi"],
        ["Magnesium", 160, "mg", "Mendukung fungsi otot dan saraf"],
        ["Zat besi", 8, "mg", "Mendukung pembentukan hemoglobin"],
        ["Iodium", 120, "mcg", "Mendukung fungsi tiroid"],
        ["Seng", 8, "mg", "Mendukung pertumbuhan dan imunitas"],
        ["Selenium", 22, "mcg", "Berperan sebagai antioksidan"],
        ["Mangan", 1.9, "mg", "Mendukung metabolisme"],
        ["Fluor", 1.8, "mg", "Mendukung kesehatan gigi"],
        ["Kromium", 28, "mcg", "Berperan dalam metabolisme glukosa"],
        ["Kalium", 3900, "mg", "Mendukung fungsi otot dan saraf"],
        ["Natrium", 1300, "mg", "Mendukung keseimbangan cairan"],
        ["Klor", 1900, "mg", "Mendukung keseimbangan elektrolit"],
        ["Tembaga", 700, "mcg", "Mendukung metabolisme zat besi"],
      ],
    },

    "13-15": {
      group: "13–15 tahun",
      macro: [
        ["Energi", 2400, "kkal", "Kebutuhan energi harian"],
        ["Protein", 70, "g", "Mendukung pertumbuhan dan perbaikan jaringan"],
        [
          "Lemak total",
          80,
          "g",
          "Sumber energi dan membantu penyerapan vitamin",
        ],
        ["Omega 3", 1.6, "g", "Asam lemak esensial"],
        ["Omega 6", 16, "g", "Asam lemak esensial"],
        ["Karbohidrat", 350, "g", "Sumber energi utama tubuh"],
        ["Serat", 34, "g", "Mendukung kesehatan pencernaan"],
        ["Air", 2100, "ml", "Acuan kebutuhan air harian"],
      ],
      vitamin: [
        ["Vitamin A", 600, "RE", "Mendukung kesehatan mata dan pertumbuhan"],
        ["Vitamin D", 15, "mcg", "Membantu penyerapan kalsium"],
        ["Vitamin E", 15, "mg", "Antioksidan"],
        ["Vitamin K", 55, "mcg", "Berperan dalam pembekuan darah"],
        ["Vitamin B1", 1.2, "mg", "Mendukung metabolisme energi"],
        ["Vitamin B2", 1.3, "mg", "Mendukung metabolisme energi"],
        ["Vitamin B3", 16, "mg", "Mendukung fungsi metabolisme"],
        ["Vitamin B5", 5, "mg", "Membantu metabolisme zat gizi"],
        ["Vitamin B6", 1.3, "mg", "Berperan dalam metabolisme protein"],
        ["Folat", 400, "mcg", "Mendukung pembentukan sel"],
        ["Vitamin B12", 4, "mcg", "Mendukung pembentukan sel darah merah"],
        ["Biotin", 25, "mcg", "Mendukung metabolisme zat gizi"],
        ["Kolin", 550, "mg", "Mendukung fungsi sel dan saraf"],
        [
          "Vitamin C",
          75,
          "mg",
          "Mendukung daya tahan tubuh dan penyerapan zat besi",
        ],
      ],
      mineral: [
        ["Kalsium", 1200, "mg", "Mendukung pembentukan tulang"],
        ["Fosfor", 1250, "mg", "Mendukung tulang dan gigi"],
        ["Magnesium", 225, "mg", "Mendukung fungsi otot dan saraf"],
        ["Zat besi", 11, "mg", "Mendukung pembentukan hemoglobin"],
        ["Iodium", 150, "mcg", "Mendukung fungsi tiroid"],
        ["Seng", 11, "mg", "Mendukung pertumbuhan dan imunitas"],
        ["Selenium", 30, "mcg", "Berperan sebagai antioksidan"],
        ["Mangan", 2.2, "mg", "Mendukung metabolisme"],
        ["Fluor", 2.5, "mg", "Mendukung kesehatan gigi"],
        ["Kromium", 36, "mcg", "Berperan dalam metabolisme glukosa"],
        ["Kalium", 4800, "mg", "Mendukung fungsi otot dan saraf"],
        ["Natrium", 1500, "mg", "Mendukung keseimbangan cairan"],
        ["Klor", 2300, "mg", "Mendukung keseimbangan elektrolit"],
        ["Tembaga", 795, "mcg", "Mendukung metabolisme zat besi"],
      ],
    },

    "16-18": {
      group: "16–18 tahun",
      macro: [
        ["Energi", 2650, "kkal", "Kebutuhan energi harian"],
        ["Protein", 75, "g", "Mendukung pertumbuhan dan perbaikan jaringan"],
        [
          "Lemak total",
          85,
          "g",
          "Sumber energi dan membantu penyerapan vitamin",
        ],
        ["Omega 3", 1.6, "g", "Asam lemak esensial"],
        ["Omega 6", 16, "g", "Asam lemak esensial"],
        ["Karbohidrat", 400, "g", "Sumber energi utama tubuh"],
        ["Serat", 37, "g", "Mendukung kesehatan pencernaan"],
        ["Air", 2300, "ml", "Acuan kebutuhan air harian"],
      ],
      vitamin: [
        ["Vitamin A", 700, "RE", "Mendukung kesehatan mata dan pertumbuhan"],
        ["Vitamin D", 15, "mcg", "Membantu penyerapan kalsium"],
        ["Vitamin E", 15, "mg", "Antioksidan"],
        ["Vitamin K", 55, "mcg", "Berperan dalam pembekuan darah"],
        ["Vitamin B1", 1.2, "mg", "Mendukung metabolisme energi"],
        ["Vitamin B2", 1.3, "mg", "Mendukung metabolisme energi"],
        ["Vitamin B3", 16, "mg", "Mendukung fungsi metabolisme"],
        ["Vitamin B5", 5, "mg", "Membantu metabolisme zat gizi"],
        ["Vitamin B6", 1.3, "mg", "Berperan dalam metabolisme protein"],
        ["Folat", 400, "mcg", "Mendukung pembentukan sel"],
        ["Vitamin B12", 4, "mcg", "Mendukung pembentukan sel darah merah"],
        ["Biotin", 30, "mcg", "Mendukung metabolisme zat gizi"],
        ["Kolin", 550, "mg", "Mendukung fungsi sel dan saraf"],
        [
          "Vitamin C",
          90,
          "mg",
          "Mendukung daya tahan tubuh dan penyerapan zat besi",
        ],
      ],
      mineral: [
        ["Kalsium", 1200, "mg", "Mendukung pembentukan tulang"],
        ["Fosfor", 1250, "mg", "Mendukung tulang dan gigi"],
        ["Magnesium", 270, "mg", "Mendukung fungsi otot dan saraf"],
        ["Zat besi", 11, "mg", "Mendukung pembentukan hemoglobin"],
        ["Iodium", 150, "mcg", "Mendukung fungsi tiroid"],
        ["Seng", 11, "mg", "Mendukung pertumbuhan dan imunitas"],
        ["Selenium", 36, "mcg", "Berperan sebagai antioksidan"],
        ["Mangan", 2.3, "mg", "Mendukung metabolisme"],
        ["Fluor", 4, "mg", "Mendukung kesehatan gigi"],
        ["Kromium", 41, "mcg", "Berperan dalam metabolisme glukosa"],
        ["Kalium", 5300, "mg", "Mendukung fungsi otot dan saraf"],
        ["Natrium", 1700, "mg", "Mendukung keseimbangan cairan"],
        ["Klor", 2500, "mg", "Mendukung keseimbangan elektrolit"],
        ["Tembaga", 890, "mcg", "Mendukung metabolisme zat besi"],
      ],
    },
  },

  female: {
    "10-12": {
      group: "10–12 tahun",
      macro: [
        ["Energi", 1900, "kkal", "Kebutuhan energi harian"],
        ["Protein", 55, "g", "Mendukung pertumbuhan dan perbaikan jaringan"],
        [
          "Lemak total",
          65,
          "g",
          "Sumber energi dan membantu penyerapan vitamin",
        ],
        ["Omega 3", 1, "g", "Asam lemak esensial"],
        ["Omega 6", 10, "g", "Asam lemak esensial"],
        ["Karbohidrat", 280, "g", "Sumber energi utama tubuh"],
        ["Serat", 27, "g", "Mendukung kesehatan pencernaan"],
        ["Air", 1850, "ml", "Acuan kebutuhan air harian"],
      ],
      vitamin: [
        ["Vitamin A", 600, "RE", "Mendukung kesehatan mata dan pertumbuhan"],
        ["Vitamin D", 15, "mcg", "Membantu penyerapan kalsium"],
        ["Vitamin E", 15, "mg", "Antioksidan"],
        ["Vitamin K", 35, "mcg", "Berperan dalam pembekuan darah"],
        ["Vitamin B1", 1, "mg", "Mendukung metabolisme energi"],
        ["Vitamin B2", 1, "mg", "Mendukung metabolisme energi"],
        ["Vitamin B3", 12, "mg", "Mendukung fungsi metabolisme"],
        ["Vitamin B5", 5, "mg", "Membantu metabolisme zat gizi"],
        ["Vitamin B6", 1.2, "mg", "Berperan dalam metabolisme protein"],
        ["Folat", 400, "mcg", "Mendukung pembentukan sel"],
        ["Vitamin B12", 3.5, "mcg", "Mendukung pembentukan sel darah merah"],
        ["Biotin", 20, "mcg", "Mendukung metabolisme zat gizi"],
        ["Kolin", 375, "mg", "Mendukung fungsi sel dan saraf"],
        [
          "Vitamin C",
          50,
          "mg",
          "Mendukung daya tahan tubuh dan penyerapan zat besi",
        ],
      ],
      mineral: [
        ["Kalsium", 1200, "mg", "Mendukung pembentukan tulang"],
        ["Fosfor", 1250, "mg", "Mendukung tulang dan gigi"],
        ["Magnesium", 170, "mg", "Mendukung fungsi otot dan saraf"],
        ["Zat besi", 8, "mg", "Mendukung pembentukan hemoglobin"],
        ["Iodium", 120, "mcg", "Mendukung fungsi tiroid"],
        ["Seng", 8, "mg", "Mendukung pertumbuhan dan imunitas"],
        ["Selenium", 19, "mcg", "Berperan sebagai antioksidan"],
        ["Mangan", 1.6, "mg", "Mendukung metabolisme"],
        ["Fluor", 1.9, "mg", "Mendukung kesehatan gigi"],
        ["Kromium", 26, "mcg", "Berperan dalam metabolisme glukosa"],
        ["Kalium", 4400, "mg", "Mendukung fungsi otot dan saraf"],
        ["Natrium", 1400, "mg", "Mendukung keseimbangan cairan"],
        ["Klor", 2100, "mg", "Mendukung keseimbangan elektrolit"],
        ["Tembaga", 700, "mcg", "Mendukung metabolisme zat besi"],
      ],
    },

    "13-15": {
      group: "13–15 tahun",
      macro: [
        ["Energi", 2050, "kkal", "Kebutuhan energi harian"],
        ["Protein", 65, "g", "Mendukung pertumbuhan dan perbaikan jaringan"],
        [
          "Lemak total",
          70,
          "g",
          "Sumber energi dan membantu penyerapan vitamin",
        ],
        ["Omega 3", 1.1, "g", "Asam lemak esensial"],
        ["Omega 6", 11, "g", "Asam lemak esensial"],
        ["Karbohidrat", 300, "g", "Sumber energi utama tubuh"],
        ["Serat", 29, "g", "Mendukung kesehatan pencernaan"],
        ["Air", 2100, "ml", "Acuan kebutuhan air harian"],
      ],
      vitamin: [
        ["Vitamin A", 600, "RE", "Mendukung kesehatan mata dan pertumbuhan"],
        ["Vitamin D", 15, "mcg", "Membantu penyerapan kalsium"],
        ["Vitamin E", 15, "mg", "Antioksidan"],
        ["Vitamin K", 55, "mcg", "Berperan dalam pembekuan darah"],
        ["Vitamin B1", 1.1, "mg", "Mendukung metabolisme energi"],
        ["Vitamin B2", 1, "mg", "Mendukung metabolisme energi"],
        ["Vitamin B3", 14, "mg", "Mendukung fungsi metabolisme"],
        ["Vitamin B5", 5, "mg", "Membantu metabolisme zat gizi"],
        ["Vitamin B6", 1.2, "mg", "Berperan dalam metabolisme protein"],
        ["Folat", 400, "mcg", "Mendukung pembentukan sel"],
        ["Vitamin B12", 4, "mcg", "Mendukung pembentukan sel darah merah"],
        ["Biotin", 25, "mcg", "Mendukung metabolisme zat gizi"],
        ["Kolin", 400, "mg", "Mendukung fungsi sel dan saraf"],
        [
          "Vitamin C",
          65,
          "mg",
          "Mendukung daya tahan tubuh dan penyerapan zat besi",
        ],
      ],
      mineral: [
        ["Kalsium", 1200, "mg", "Mendukung pembentukan tulang"],
        ["Fosfor", 1250, "mg", "Mendukung tulang dan gigi"],
        ["Magnesium", 220, "mg", "Mendukung fungsi otot dan saraf"],
        ["Zat besi", 15, "mg", "Mendukung pembentukan hemoglobin"],
        ["Iodium", 150, "mcg", "Mendukung fungsi tiroid"],
        ["Seng", 9, "mg", "Mendukung pertumbuhan dan imunitas"],
        ["Selenium", 24, "mcg", "Berperan sebagai antioksidan"],
        ["Mangan", 1.6, "mg", "Mendukung metabolisme"],
        ["Fluor", 2.4, "mg", "Mendukung kesehatan gigi"],
        ["Kromium", 27, "mcg", "Berperan dalam metabolisme glukosa"],
        ["Kalium", 4800, "mg", "Mendukung fungsi otot dan saraf"],
        ["Natrium", 1500, "mg", "Mendukung keseimbangan cairan"],
        ["Klor", 2300, "mg", "Mendukung keseimbangan elektrolit"],
        ["Tembaga", 795, "mcg", "Mendukung metabolisme zat besi"],
      ],
    },

    "16-18": {
      group: "16–18 tahun",
      macro: [
        ["Energi", 2100, "kkal", "Kebutuhan energi harian"],
        ["Protein", 65, "g", "Mendukung pertumbuhan dan perbaikan jaringan"],
        [
          "Lemak total",
          70,
          "g",
          "Sumber energi dan membantu penyerapan vitamin",
        ],
        ["Omega 3", 1.1, "g", "Asam lemak esensial"],
        ["Omega 6", 11, "g", "Asam lemak esensial"],
        ["Karbohidrat", 300, "g", "Sumber energi utama tubuh"],
        ["Serat", 29, "g", "Mendukung kesehatan pencernaan"],
        ["Air", 2150, "ml", "Acuan kebutuhan air harian"],
      ],
      vitamin: [
        ["Vitamin A", 600, "RE", "Mendukung kesehatan mata dan pertumbuhan"],
        ["Vitamin D", 15, "mcg", "Membantu penyerapan kalsium"],
        ["Vitamin E", 15, "mg", "Antioksidan"],
        ["Vitamin K", 55, "mcg", "Berperan dalam pembekuan darah"],
        ["Vitamin B1", 1.1, "mg", "Mendukung metabolisme energi"],
        ["Vitamin B2", 1, "mg", "Mendukung metabolisme energi"],
        ["Vitamin B3", 14, "mg", "Mendukung fungsi metabolisme"],
        ["Vitamin B5", 5, "mg", "Membantu metabolisme zat gizi"],
        ["Vitamin B6", 1.2, "mg", "Berperan dalam metabolisme protein"],
        ["Folat", 400, "mcg", "Mendukung pembentukan sel"],
        ["Vitamin B12", 4, "mcg", "Mendukung pembentukan sel darah merah"],
        ["Biotin", 30, "mcg", "Mendukung metabolisme zat gizi"],
        ["Kolin", 425, "mg", "Mendukung fungsi sel dan saraf"],
        [
          "Vitamin C",
          75,
          "mg",
          "Mendukung daya tahan tubuh dan penyerapan zat besi",
        ],
      ],
      mineral: [
        ["Kalsium", 1200, "mg", "Mendukung pembentukan tulang"],
        ["Fosfor", 1250, "mg", "Mendukung tulang dan gigi"],
        ["Magnesium", 230, "mg", "Mendukung fungsi otot dan saraf"],
        ["Zat besi", 15, "mg", "Mendukung pembentukan hemoglobin"],
        ["Iodium", 150, "mcg", "Mendukung fungsi tiroid"],
        ["Seng", 9, "mg", "Mendukung pertumbuhan dan imunitas"],
        ["Selenium", 26, "mcg", "Berperan sebagai antioksidan"],
        ["Mangan", 1.8, "mg", "Mendukung metabolisme"],
        ["Fluor", 3, "mg", "Mendukung kesehatan gigi"],
        ["Kromium", 29, "mcg", "Berperan dalam metabolisme glukosa"],
        ["Kalium", 5000, "mg", "Mendukung fungsi otot dan saraf"],
        ["Natrium", 1600, "mg", "Mendukung keseimbangan cairan"],
        ["Klor", 2400, "mg", "Mendukung keseimbangan elektrolit"],
        ["Tembaga", 890, "mcg", "Mendukung metabolisme zat besi"],
      ],
    },
  },
};

// =========================================
// ELEMEN HTML
// =========================================

const nutritionAge = document.getElementById("nutritionAge");
const nutritionSex = document.getElementById("nutritionSex");
const nutritionCalculate = document.getElementById("nutritionCalculate");
const nutritionResult = document.getElementById("nutritionResult");
const nutritionDetail = document.getElementById("nutritionDetail");
const nutritionItems = document.getElementById("nutritionItems");
const nutritionExplanation = document.getElementById("nutritionExplanation");

let currentNutritionData = null;
let currentNutritionTab = "macro";

// =========================================
// FORMAT ANGKA
// =========================================

function formatNutritionNumber(value) {
  return new Intl.NumberFormat("id-ID", {
    maximumFractionDigits: 2,
  }).format(value);
}

// =========================================
// CARI KELOMPOK UMUR
// =========================================

function getNutritionAgeGroup(age) {
  if (age >= 10 && age <= 12) return "10-12";
  if (age >= 13 && age <= 15) return "13-15";
  if (age >= 16 && age <= 18) return "16-18";

  return null;
}

// =========================================
// TAMPILKAN RINGKASAN
// =========================================

function renderNutritionSummary(age, sex, data) {
  const sexLabel = sex === "female" ? "Perempuan" : "Laki-laki";

  const energy = data.macro.find((item) => item[0] === "Energi");
  const protein = data.macro.find((item) => item[0] === "Protein");
  const iron = data.mineral.find((item) => item[0] === "Zat besi");
  const vitaminC = data.vitamin.find((item) => item[0] === "Vitamin C");

  nutritionResult.innerHTML = `
    <div class="nutrition-summary">

      <span class="nutrition-summary-label">
        HASIL AKG HARIAN
      </span>

      <h3>${sexLabel}, ${age} tahun</h3>

      <p>Kelompok umur ${data.group}</p>

      <div class="nutrition-summary-highlight">

        <div class="nutrition-summary-item">
          <span>Energi</span>
          <strong>
            ${formatNutritionNumber(energy[1])}
            <small>kkal</small>
          </strong>
        </div>

        <div class="nutrition-summary-item">
          <span>Protein</span>
          <strong>
            ${formatNutritionNumber(protein[1])}
            <small>g</small>
          </strong>
        </div>

        <div class="nutrition-summary-item">
          <span>Zat besi</span>
          <strong>
            ${formatNutritionNumber(iron[1])}
            <small>mg</small>
          </strong>
        </div>

        <div class="nutrition-summary-item">
          <span>Vitamin C</span>
          <strong>
            ${formatNutritionNumber(vitaminC[1])}
            <small>mg</small>
          </strong>
        </div>

      </div>

    </div>
  `;
}

// =========================================
// TAMPILKAN KARTU NUTRISI
// =========================================

function renderNutritionItems(category) {
  if (!currentNutritionData || !nutritionItems) return;

  const items = currentNutritionData[category];

  nutritionItems.innerHTML = items
    .map(
      (item) => `
    <article class="nutrient-card">

      <div class="nutrient-card-top">
        <h4>${item[0]}</h4>

        <span class="nutrient-card-icon">
          <i data-lucide="${
            category === "macro"
              ? "utensils"
              : category === "vitamin"
                ? "apple"
                : "gem"
          }"></i>
        </span>
      </div>

      <div class="nutrient-card-value">
        ${formatNutritionNumber(item[1])}
        <small>${item[2]}</small>
      </div>

      <p class="nutrient-card-description">
        ${item[3]}
      </p>

    </article>
  `,
    )
    .join("");

  const explanations = {
    macro:
      "Makronutrien dibutuhkan tubuh dalam jumlah relatif besar. Energi, protein, lemak, dan karbohidrat mendukung aktivitas, pertumbuhan, serta pemeliharaan tubuh. Serat dan air juga penting untuk fungsi tubuh.",

    vitamin:
      "Vitamin merupakan zat gizi mikro yang membantu berbagai proses tubuh, termasuk metabolisme, pertumbuhan, daya tahan tubuh, dan pembentukan sel.",

    mineral:
      "Mineral berperan dalam pembentukan tulang, pembentukan hemoglobin, keseimbangan cairan, fungsi otot, dan berbagai proses metabolisme.",
  };

  nutritionExplanation.textContent = explanations[category];

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// =========================================
// GANTI KATEGORI
// =========================================

document.querySelectorAll(".nutrition-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    currentNutritionTab = tab.dataset.nutritionTab;

    document.querySelectorAll(".nutrition-tab").forEach((item) => {
      const active = item === tab;

      item.classList.toggle("active", active);
      item.setAttribute("aria-selected", String(active));
    });

    renderNutritionItems(currentNutritionTab);
  });
});

// =========================================
// HITUNG KEBUTUHAN GIZI
// =========================================

function calculateNutrition() {
  const age = Number(nutritionAge.value);
  const sex = nutritionSex.value;

  if (!Number.isInteger(age) || age < 10 || age > 18) {
    nutritionResult.innerHTML = `
      <div class="nutrition-error">
        <i data-lucide="alert-circle"></i>
        <h3>Usia belum sesuai</h3>
        <p>Masukkan usia antara 10 sampai 18 tahun.</p>
      </div>
    `;

    nutritionDetail.hidden = true;

    if (window.lucide) {
      window.lucide.createIcons();
    }

    return;
  }

  const ageGroup = getNutritionAgeGroup(age);
  const data = nutritionAKG[sex][ageGroup];

  if (!data) return;

  currentNutritionData = data;
  currentNutritionTab = "macro";

  renderNutritionSummary(age, sex, data);

  nutritionDetail.hidden = false;

  document.querySelectorAll(".nutrition-tab").forEach((tab) => {
    const active = tab.dataset.nutritionTab === "macro";

    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });

  renderNutritionItems("macro");

  // Arahkan perhatian pengguna ke hasil
  nutritionDetail.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });

  console.log("Kalkulator AKG:", {
    age,
    sex,
    ageGroup,
    data,
  });
}

// =========================================
// EVENT LISTENER
// =========================================

if (nutritionCalculate) {
  nutritionCalculate.addEventListener("click", calculateNutrition);
}

// =========================================
// HASIL DEFAULT
// =========================================

calculateNutrition();
