# 🌸 SheConnect

> **Platform Pemberdayaan Digital & Ruang Dukungan Komunitas Pekerja Perempuan Informal**  
> *Proyek Pengembangan Prototipe Aplikasi untuk Mata Kuliah **Pengalaman Pengguna (User Experience)** - Semester 5, Telkom University Surabaya.*

---

## 📌 Latar Belakang & Masalah

Pekerja perempuan sektor informal (seperti penjahit rumahan, pedagang warung kecil, dan pengrajin lokal) seringkali menghadapi **kesenjangan digital (digital divide)**. Banyak dari mereka yang belum melek teknologi merasa terintimidasi oleh aplikasi modern yang rumit, memiliki alur berbelit-belit, atau dipenuhi oleh istilah-istilah teknis yang membingungkan.

**SheConnect** hadir sebagai solusi berbasis *mobile-first web* yang dirancang khusus dengan filosofi **"Ramah Pengguna & Anti-Intimidasi"**. Aplikasi ini bertujuan untuk mendampingi pekerja perempuan informal dalam meningkatkan kapasitas usaha, mempermudah akses pelatihan digital, serta menyediakan ruang komunitas yang aman guna saling mendukung satu sama lain.

---

## 🌟 Fitur Utama & Value Proposition

Aplikasi prototipe SheConnect dilengkapi dengan empat fitur pilar yang terintegrasi secara harmonis:

1. **Dashboard Progresif (Beranda)**
   - Menyambut pengguna dengan sapaan hangat yang personal.
   - Menampilkan visualisasi progres belajar dalam bentuk persentase progress bar yang ceria dan intuitif.
   - Menyediakan rekomendasi pelatihan terdekat yang diselenggarakan oleh Dinas UMKM kota setempat.

2. **Learning Path Map (Peta Belajar Mandiri)**
   - Jalur pembelajaran langkah-demi-langkah (step-by-step) untuk memandu pemula dari nol.
   - Pengguna dapat melacak modul mana saja yang sudah diselesaikan, sedang berjalan, atau belum dimulai.
   - Dirancang tanpa batasan waktu agar proses belajar bebas dari stres dan tekanan.

3. **Curhat Digital (Forum Komunitas)**
   - Ruang aman bagi sesama pekerja perempuan untuk berbagi cerita harian, kiat-kiat dagang, hingga motivasi.
   - Dilengkapi dengan fitur interaksi suka (like) serta simulasi membalas postingan guna merajut jejaring sosial yang erat.

4. **Kolaborasi Lembaga Lokal (Lembaga)**
   - Menghubungkan secara langsung pelaku usaha kecil dengan dinas pemerintahan (Dinas UMKM Surabaya) serta LSM Perempuan Mandiri.
   - Pendaftaran lokakarya/workshop secara instan dan integrasi pintasan hubungi pendamping melalui WhatsApp.

---

## 🎨 Keputusan Desain & Estetika (UI/UX)

SheConnect dirancang dengan prinsip estetika premium yang memikat mata sekaligus menjaga aksesibilitas bagi pemula:

- **Empowering Pink Color Palette**: Menggunakan dominasi warna merah muda pastel hangat (`#ff4f8b`) dan gradasi lembut ke warna aksen peach. Palet ini dipilih secara sengaja untuk memancarkan aura pemberdayaan perempuan (*female empowerment*), empati, dan keramahan visual.
- **Mobile-First App Shell**: Halaman web dibungkus dalam kontainer berukuran `390px` dengan sudut membulat lebar (`border-radius: 32px`) dan bayangan lembut (*soft drop shadow*) untuk menyimulasikan tampilan aplikasi ponsel pintar di peramban desktop secara realistis.
- **Sleek Micro-Animations**: Interaksi tombol, efek hover, perpindahan navigasi bawah (*bottom navigation*), serta notifikasi melayang menggunakan transisi CSS yang sangat halus untuk memberikan kepuasan taktil bagi pengguna.
- **Clear Typography**: Memanfaatkan jenis huruf sans-serif sistem modern yang tajam, kontras tinggi, dan mudah dibaca oleh semua kalangan usia.

---

## 🛠️ Sistem Simulasi Interaktif (No-Backend Architecture)

Agar prototipe ini terasa **hidup, dinamis, dan responsif** saat dipresentasikan tanpa perlu repot menyiapkan server web, database, atau dependency Node.js, proyek ini dilengkapi dengan **Interactive Simulation Engine** di dalam file `simulation.js`.

### Cara Kerja Simulasi:
- **Persistent State**: Data disimpan di dalam **`localStorage`** peramban (browser) pengguna secara otomatis.
- **Cross-Page Sync**: Perubahan data di satu halaman akan langsung memengaruhi halaman lainnya (misal: jika Anda memperbarui progres di halaman belajar, progress bar di halaman beranda akan ikut bergeser secara real-time).
- **Custom Toasts Alert**: Menggantikan jendela pop-up peringatan bawaan browser (`window.alert`) yang kaku dengan notifikasi melayang bergaya modern dan memiliki animasi transisi lembut.

---

## 📂 Struktur Berkas Proyek

```bash
SheConnect/
├── README.md             # Dokumentasi premium proyek (berkas ini)
├── SheConnect.css        # Desain sistem, palet warna, dan tata letak UI
├── simulation.js         # Logika simulasi dinamis & state manager (localStorage)
├── login.html            # Halaman masuk simulasi
├── register.html         # Halaman pendaftaran nama kustom
├── forgot.html           # Halaman pemulihan kata sandi
├── dashboard.html        # Halaman utama (beranda) aplikasi SheConnect
├── learning.html         # Peta jalur pembelajaran (Learning Path)
├── curhat.html           # Forum dukungan komunitas (Curhat Digital)
├── colab.html            # Pusat kolaborasi UMKM & Lembaga lokal
└── dasboard.json         # Cetak biru (blueprint) representasi UI prototipe
```

---

## 🚀 Skenario Uji Simulasi Lengkap

Untuk mendemonstrasikan kekuatan interaksi prototipe SheConnect, ikuti urutan skenario pengujian di bawah ini:

### 🎭 Skenario 1: Pendaftaran Akun Kustom
1. Jalankan aplikasi dan buka halaman `register.html`.
2. Masukkan nama lengkap Anda (misal: **Riana**), email, dan buat kata sandi minimal 6 karakter.
3. Klik tombol **Buat Akun ✨**.
4. Sistem akan menampilkan toast notifikasi pendaftaran sukses dan secara otomatis mengalihkan Anda ke halaman Beranda (`dashboard.html`).
5. **Perhatikan**: Sapaan di pojok kiri atas sekarang secara dinamis tertulis **"Halo, Riana 👋"** (bukan Siti lagi!).

### 📚 Skenario 2: Mengubah Progres Belajar secara Real-Time
1. Di halaman Beranda, perhatikan progres belajar Anda tertulis **"3 dari 5 modul terselesaikan"** dengan progress bar terisi 60%.
2. Klik tab **Belajar 📚** pada bar navigasi bawah untuk berpindah ke peta belajar (`learning.html`).
3. Pada halaman belajar, klik pada judul atau tombol status modul ke-3 **"3. Cara Balas Chat Pelanggan"**.
4. Statusnya akan berubah dari **"Selesai"** menjadi **"Belum dimulai"**. Perhatikan progress bar di atas langsung menyusut secara real-time menjadi 40%!
5. Klik kembali judul tersebut hingga statusnya berubah menjadi **"Sedang berjalan"** atau **"Selesai"**.
6. Klik tab **Beranda 🏠** di navigasi bawah.
7. **Perhatikan**: Progres belajar di beranda Anda telah tersinkronisasi secara otomatis mengikuti aksi yang baru saja Anda lakukan di halaman belajar!

### 💬 Skenario 3: Membagikan Cerita Baru di Forum Curhat
1. Klik tab **Curhat 💬** pada bar navigasi bawah.
2. Di dalam kotak textarea status, ketik cerita inspiratif Anda (misal: *"Hari ini pesanan jahitanku naik 2x lipat berkat foto produk yang ciamik! Terima kasih SheConnect! 💖"*).
3. Klik tombol **Kirim Status 💬**.
4. **Perhatikan**: Status baru Anda langsung muncul secara instan di baris paling atas forum komunitas, lengkap dengan nama kustom Anda (misal: **Riana**), pekerjaan "Pekerja Informal", avatar dinamis, tagar kustom, serta tombol interaksi suka (like) berlogo hati merah yang bisa Anda klik secara interaktif!
5. Refresh browser Anda. Postingan baru Anda tetap tersimpan persisten di dalam forum berkat teknologi `localStorage`!

### 🏢 Skenario 4: Mendaftar Pelatihan Dinas UMKM & WhatsApp
1. Klik tab **Lembaga 🏢** pada bar navigasi bawah.
2. Di bawah kartu "Dinas UMKM Surabaya", klik tombol **Daftar Pelatihan Sekarang 📅**.
3. Sistem akan memproses pendaftaran, memunculkan toast sukses, dan mengubah status tombol menjadi **"Sudah Terdaftar ✓"** berwarna merah muda lembut dan dinonaktifkan (mencegah klik ganda).
4. Klik tombol **Hubungi via WhatsApp 📱**. Anda akan melihat umpan balik simulasi bahwa peramban sedang mencoba menghubungkan Anda dengan pendamping dinas.
5. Anda juga bisa menjelajahi daftar workshop di bawahnya dan mengeklik tombol pendaftaran pada workshop lain untuk melihat status pendaftarannya tersinkronisasi langsung ke Beranda Anda!

### 🔄 Skenario 5: Reset Data Simulasi
1. Jika Anda ingin mengulang simulasi dari awal untuk presentasi baru, Anda tidak perlu menghapus cache browser secara manual.
2. Cukup klik tombol **Reset Data Simulasi 🔄** di bagian bawah halaman sebelum bar navigasi.
3. Seluruh data di `localStorage` akan kembali bersih ke data bawaan awal (Siti) dan Anda akan dialihkan kembali secara otomatis ke halaman login untuk memulai simulasi baru!

---

## 💻 Cara Menjalankan Aplikasi

Aplikasi prototipe ini berjalan sepenuhnya di sisi klien (Client-Side) dan **tidak memerlukan instalasi dependensi atau konfigurasi server apa pun**.

### Cara 1: Buka File Langsung (Paling Mudah)
1. Unduh atau salin seluruh berkas proyek SheConnect ke dalam satu folder di komputer Anda.
2. Klik dua kali (*double click*) berkas **`login.html`** untuk membukanya di browser favorit Anda (Chrome, Edge, Firefox, Safari, dll.).
3. Anda siap menjalankan simulasi!

### Cara 2: Menggunakan Live Server di VS Code (Sangat Disarankan)
1. Buka folder proyek SheConnect di Visual Studio Code.
2. Instal ekstensi **Live Server** (oleh Ritwick Dey) jika belum terpasang.
3. Klik kanan berkas `login.html` dan pilih **Open with Live Server** (atau tekan tombol *Go Live* di pojok kanan bawah editor).
4. Aplikasi akan terbuka di browser lokal dengan alamat `http://127.0.0.1:5500/login.html`.

---

> [!TIP]
> **Kiat Sukses Presentasi Tugas:**  
> Sebelum mempresentasikan proyek ini di depan dosen penguji atau rekan mahasiswa, klik tombol **Reset Data Simulasi 🔄** terlebih dahulu untuk memastikan seluruh alur demonstrasi berjalan mulus dari halaman registrasi akun baru hingga pengiriman curhat! 🚀
