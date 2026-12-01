# ANEMIA CARE

Website edukasi anemia untuk remaja putri. Dibangun menggunakan HTML, CSS, dan Vanilla JavaScript agar ringan dan mudah dipublikasikan melalui GitHub Pages.

## Fitur
- Enam area pembelajaran: pengenalan anemia, zat besi, pencegahan, TTD, mitos/fakta, dan kuis.
- Food explorer berdasarkan kelompok pangan.
- Simulasi konseptual penyerapan zat besi non-heme.
- Kuis edukasi dengan skor otomatis dan pembahasan.
- Layout responsif dan navigasi mobile.
- Identitas peneliti/institusi berupa placeholder.

## Menjalankan secara lokal
Buka `index.html` di browser. Untuk pengalaman yang lebih konsisten, jalankan server lokal sederhana, misalnya ekstensi Live Server di VS Code.

## Deploy ke GitHub Pages
1. Buat repository GitHub, misalnya `anemia-care`.
2. Unggah seluruh isi folder proyek ke root repository.
3. Buka **Settings → Pages**.
4. Pada **Build and deployment**, pilih `Deploy from a branch`.
5. Pilih branch `main` dan folder `/ (root)`, lalu Save.
6. Tunggu proses deployment selesai. URL website akan ditampilkan pada halaman Pages.

## Kustomisasi identitas penelitian
Edit bagian `IDENTITAS PENGEMBANGAN` di `index.html`:
- [Nama Peneliti]
- [Program Studi / Jurusan]
- [Nama Institusi]
- [Nama Dosen Pembimbing]

Jangan memasukkan data pribadi peserta penelitian ke dalam website statis publik.

## Catatan akademik dan kesehatan
Konten saat ini adalah draft edukasi awal. Sebelum digunakan sebagai intervensi penelitian:
- Validasi materi oleh ahli gizi/ahli materi dan pembimbing.
- Tambahkan sitasi spesifik pada setiap materi kesehatan.
- Cocokkan informasi TTD dengan pedoman resmi dan protokol program yang berlaku.
- Tetapkan versi konten, durasi, urutan, dan cara akses yang konsisten untuk seluruh peserta.
- Gunakan instrumen pre-test dan post-test penelitian yang terpisah dari kuis pembelajaran pada website.

Food explorer hanya menampilkan contoh kelompok pangan, bukan nilai kandungan zat besi kuantitatif. Simulasi penyerapan adalah ilustrasi konseptual, bukan prediksi penyerapan individual. Website bukan alat diagnosis.
