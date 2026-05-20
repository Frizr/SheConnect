/**
 * SheConnect - Interactive Simulation Engine
 * Menggunakan localStorage untuk mengelola state prototype secara dinamis.
 */

// --- DATA DEFAULT ---
const DEFAULT_USER = {
  name: "Siti",
  email: "siti@email.com",
  level: "Level Pemula"
};

const DEFAULT_MODULES = [
  { id: 0, title: "1. Kenalan dengan HP & Internet", desc: "Video singkat & latihan", status: "Selesai" },
  { id: 1, title: "2. Bikin Foto Produk yang Menarik", desc: "Praktik pakai HP sendiri", status: "Selesai" },
  { id: 2, title: "3. Cara Balas Chat Pelanggan", desc: "Contoh chat + respon", status: "Selesai" },
  { id: 3, title: "4. Membuat Akun Toko Online", desc: "Panduan praktis e-commerce", status: "Belum dimulai" },
  { id: 4, title: "5. Mengatur Keuangan Digital", desc: "Aplikasi pencatatan uang", status: "Belum dimulai" }
];

const DEFAULT_POSTS = [
  {
    id: 1,
    name: "Ani",
    job: "Penjahit",
    avatar: "👩‍🦱",
    time: "10 menit lalu",
    tag: "#Motivasi",
    text: "Hari ini belajar foto produk, ternyata ga seseram yang aku kira. Pelan-pelan tapi senang. 💪",
    likes: 12,
    hasLiked: false
  },
  {
    id: 2,
    name: "Sari",
    job: "Pedagang",
    avatar: "👩‍🦰",
    time: "30 menit lalu",
    tag: "#Curhat",
    text: "Masih suka takut salah kalau pakai aplikasi, tapi senang ada SheConnect yang jelasin pelan-pelan. 😊",
    likes: 9,
    hasLiked: false
  }
];

const DEFAULT_WORKSHOPS = [
  { id: "workshop-1", title: "Workshop Fotografi Produk", organizer: "Dinas UMKM", date: "12 Mei", registered: false },
  { id: "workshop-2", title: "Kelas Dasar Jualan Online", organizer: "LSM Perempuan", date: "20 Mei", registered: false },
  { id: "workshop-3", title: "Workshop Branding Produk", organizer: "LSM Perempuan Mandiri", date: "25 Mei", registered: false },
  { id: "workshop-4", title: "Kelas Dasar Keuangan Usaha", organizer: "Dinas UMKM", date: "30 Mei", registered: false }
];

// --- FUNGSI UTAMA ENGINE ---

function initStorage() {
  if (!localStorage.getItem("sheconnect_initialized")) {
    localStorage.setItem("sheconnect_user", JSON.stringify(DEFAULT_USER));
    localStorage.setItem("sheconnect_modules", JSON.stringify(DEFAULT_MODULES));
    localStorage.setItem("sheconnect_posts", JSON.stringify(DEFAULT_POSTS));
    localStorage.setItem("sheconnect_workshops", JSON.stringify(DEFAULT_WORKSHOPS));
    localStorage.setItem("sheconnect_initialized", "true");
  }
}

// Reset data simulasi
function resetSimulation() {
  localStorage.removeItem("sheconnect_initialized");
  localStorage.removeItem("sheconnect_user");
  localStorage.removeItem("sheconnect_modules");
  localStorage.removeItem("sheconnect_posts");
  localStorage.removeItem("sheconnect_workshops");
  initStorage();
  alert("Simulasi di-reset kembali ke data awal!");
  window.location.href = "login.html";
}

// Mengambil state saat ini
function getAppState() {
  initStorage();
  return {
    user: JSON.parse(localStorage.getItem("sheconnect_user")),
    modules: JSON.parse(localStorage.getItem("sheconnect_modules")),
    posts: JSON.parse(localStorage.getItem("sheconnect_posts")),
    workshops: JSON.parse(localStorage.getItem("sheconnect_workshops"))
  };
}

// Menyimpan user baru (Registrasi)
function registerUser(name, email) {
  const newUser = {
    name: name || "Siti",
    email: email || "siti@email.com",
    level: "Level Pemula"
  };
  localStorage.setItem("sheconnect_user", JSON.stringify(newUser));
  return newUser;
}

// --- FUNGSI HALAMAN ---

document.addEventListener("DOMContentLoaded", () => {
  initStorage();
  const state = getAppState();
  const path = window.location.pathname;
  const pageName = path.split("/").pop();

  // 1. Tampilkan nama user aktif di semua halaman yang memiliki elemen nama
  updateActiveUserUI(state.user);

  // 2. Jalankan logika spesifik berdasarkan halaman
  if (pageName === "login.html") {
    setupLoginPage();
  } else if (pageName === "register.html") {
    setupRegisterPage();
  } else if (pageName === "forgot.html") {
    setupForgotPage();
  } else if (pageName === "dashboard.html") {
    setupDashboardPage(state);
  } else if (pageName === "learning.html") {
    setupLearningPage(state);
  } else if (pageName === "curhat.html") {
    setupCurhatPage(state);
  } else if (pageName === "colab.html") {
    setupColabPage(state);
  }

  // Tambahkan tombol reset simulasi di footer profil (halaman login/profil)
  injectResetButton(pageName);
});

// Update UI nama user di dashboard dll
function updateActiveUserUI(user) {
  const greetingEl = document.querySelector(".screen-title");
  if (greetingEl && greetingEl.textContent.includes("Halo,")) {
    greetingEl.innerHTML = `Halo, ${user.name} 👋`;
  }
}

// LOGIKA HALAMAN LOGIN
function setupLoginPage() {
  const emailInput = document.querySelector("input[type='email']");
  const passwordInput = document.querySelector("input[type='password']");
  const loginBtn = document.querySelector(".btn-primary");

  if (loginBtn && emailInput) {
    // Ubah link menjadi tombol aksi
    loginBtn.removeAttribute("href");
    loginBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const email = emailInput.value.trim();
      const password = passwordInput.value;

      if (!email || !password) {
        showToast("Email dan Kata Sandi harus diisi!", "error");
        return;
      }

      // Simulasi masuk
      const state = getAppState();
      // Jika email berbeda dari user default yang tersimpan, update emailnya saja
      if (email !== state.user.email) {
        const updatedUser = { ...state.user, email: email };
        localStorage.setItem("sheconnect_user", JSON.stringify(updatedUser));
      }

      showToast("Berhasil Masuk! Membuka Dashboard...", "success");
      setTimeout(() => {
        window.location.href = "dashboard.html";
      }, 1000);
    });
  }
}

// LOGIKA HALAMAN REGISTER
function setupRegisterPage() {
  const nameInput = document.querySelector("input[placeholder='Nama kamu']");
  const emailInput = document.querySelector("input[type='email']");
  const passwordInput = document.querySelector("input[type='password']");
  const registerBtn = document.querySelector(".btn-primary");

  if (registerBtn && nameInput) {
    registerBtn.removeAttribute("href");
    registerBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const password = passwordInput.value;

      if (!name || !email || !password) {
        showToast("Semua kolom pendaftaran wajib diisi!", "error");
        return;
      }

      if (password.length < 6) {
        showToast("Kata Sandi minimal 6 karakter!", "error");
        return;
      }

      // Daftar user baru
      registerUser(name, email);
      showToast(`Pendaftaran Berhasil! Selamat Datang ${name}.`, "success");
      
      setTimeout(() => {
        window.location.href = "dashboard.html";
      }, 1200);
    });
  }
}

// LOGIKA HALAMAN FORGOT PASSWORD
function setupForgotPage() {
  const emailInput = document.querySelector("input[type='email']");
  const resetBtn = document.querySelector(".btn-primary");

  if (resetBtn) {
    resetBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const email = emailInput.value.trim();

      if (!email) {
        showToast("Masukkan email Anda terlebih dahulu!", "error");
        return;
      }

      showToast(`Tautan reset telah dikirim ke ${email}!`, "success");
      setTimeout(() => {
        window.location.href = "login.html";
      }, 2000);
    });
  }
}

// LOGIKA HALAMAN DASHBOARD
function setupDashboardPage(state) {
  // 1. Hitung progres belajar dinamis
  const totalModul = state.modules.length;
  const selesaiModul = state.modules.filter(m => m.status === "Selesai").length;
  const persentase = Math.round((selesaiModul / totalModul) * 100);

  // Update teks progres belajar
  const progressTextEl = document.querySelector(".card-subtitle");
  if (progressTextEl && progressTextEl.textContent.includes("modul terselesaikan")) {
    progressTextEl.textContent = `${selesaiModul} dari ${totalModul} modul terselesaikan`;
  }

  // Update progress bar fill
  const progressFillEl = document.querySelector(".progress-bar-inner");
  if (progressFillEl) {
    progressFillEl.style.width = `${persentase}%`;
  }

  // 2. Modul berjalan dinamis di dashboard (Ambil modul pertama yang statusnya "Sedang berjalan" atau "Belum dimulai")
  const currentModule = state.modules.find(m => m.status === "Sedang berjalan") || state.modules.find(m => m.status === "Belum dimulai");
  const startModuleTitleEl = document.querySelector(".grid-2 .card:first-child .card-subtitle");
  if (startModuleTitleEl && currentModule) {
    startModuleTitleEl.innerHTML = `“${currentModule.title.split('. ')[1]}”`;
  }

  // 3. Status pendaftaran pelatihan UMKM di Beranda secara dinamis
  const listItems = document.querySelectorAll(".screen > .mt-12 .list-item");
  listItems.forEach(item => {
    const titleEl = item.querySelector(".list-title");
    if (titleEl) {
      const workshopTitle = titleEl.textContent.trim();
      // Temukan di state
      const dbWorkshop = state.workshops.find(w => w.title === workshopTitle);
      const pill = item.querySelector(".pill-sm");
      
      if (dbWorkshop && pill) {
        if (dbWorkshop.registered) {
          pill.textContent = "Terdaftar ✓";
          pill.style.background = "#ffe0ec";
          pill.style.color = "#ff4f8b";
          pill.style.fontWeight = "bold";
        } else {
          pill.textContent = "Daftar";
          pill.style.cursor = "pointer";
          pill.addEventListener("click", () => {
            dbWorkshop.registered = true;
            localStorage.setItem("sheconnect_workshops", JSON.stringify(state.workshops));
            showToast(`Berhasil mendaftar ${workshopTitle}!`, "success");
            setupDashboardPage(getAppState()); // Re-render dashboard
          });
        }
      }
    }
  });
}

// LOGIKA HALAMAN LEARNING PATH
function setupLearningPage(state) {
  // Hitung progres bar utama
  const totalModul = state.modules.length;
  const selesaiModul = state.modules.filter(m => m.status === "Selesai").length;
  const persentase = Math.round((selesaiModul / totalModul) * 100);

  // Update header card progress
  const progressTag = document.querySelector(".card .tag");
  if (progressTag) {
    progressTag.textContent = `${selesaiModul}/${totalModul} Modul`;
  }
  const progressFill = document.querySelector(".progress-bar-inner");
  if (progressFill) {
    progressFill.style.width = `${persentase}%`;
  }

  // Render daftar modul secara dinamis
  const modulesContainer = document.querySelector(".mt-8");
  if (modulesContainer) {
    modulesContainer.innerHTML = ""; // Bersihkan
    state.modules.forEach(modul => {
      const item = document.createElement("div");
      item.className = "list-item";
      
      let badgeStyle = "background: #f1f1f1; color: #666;";
      if (modul.status === "Selesai") {
        badgeStyle = "background: #e2fbe8; color: #1e7e34; font-weight: 600;";
      } else if (modul.status === "Sedang berjalan") {
        badgeStyle = "background: #fff3cd; color: #856404; font-weight: 600;";
      }

      item.innerHTML = `
        <div style="flex: 1;">
          <div class="list-title" style="cursor: pointer;">${modul.title}</div>
          <div class="list-subtitle">${modul.desc}</div>
        </div>
        <span class="pill-sm" style="${badgeStyle}; cursor: pointer;">${modul.status}</span>
      `;

      // Event klik untuk toggle status modul
      const toggleStatus = () => {
        let nextStatus = "Belum dimulai";
        if (modul.status === "Belum dimulai") nextStatus = "Sedang berjalan";
        else if (modul.status === "Sedang berjalan") nextStatus = "Selesai";
        else if (modul.status === "Selesai") nextStatus = "Belum dimulai";

        modul.status = nextStatus;
        localStorage.setItem("sheconnect_modules", JSON.stringify(state.modules));
        showToast(`Status modul "${modul.title.split('. ')[1]}" diubah ke: ${nextStatus}`, "success");
        setupLearningPage(getAppState()); // Re-render
      };

      item.querySelector(".list-title").addEventListener("click", toggleStatus);
      item.querySelector(".pill-sm").addEventListener("click", toggleStatus);

      modulesContainer.appendChild(item);
    });
  }
}

// LOGIKA HALAMAN CURHAT (FORUM KOMUNITAS)
function setupCurhatPage(state) {
  const textarea = document.querySelector("textarea");
  const postBtn = document.querySelector(".card .btn-primary");
  const postsContainer = document.querySelector(".screen > .mt-12");

  if (postBtn && textarea) {
    postBtn.removeAttribute("href");
    postBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const content = textarea.value.trim();

      if (!content) {
        showToast("Tuliskan sesuatu terlebih dahulu!", "error");
        return;
      }

      // Buat postingan baru
      const newPost = {
        id: Date.now(),
        name: state.user.name,
        job: "Pekerja Informal",
        avatar: "👩",
        time: "Baru saja",
        tag: "#CurhatPemberdayaan",
        text: content,
        likes: 0,
        hasLiked: false
      };

      state.posts.unshift(newPost); // Taruh paling atas
      localStorage.setItem("sheconnect_posts", JSON.stringify(state.posts));
      
      textarea.value = ""; // Kosongkan
      showToast("Cerita berhasil dikirim ke forum!", "success");
      
      // Re-render daftar postingan curhat
      renderPosts(state.posts);
    });
  }

  // Fungsi merender seluruh postingan curhat
  function renderPosts(posts) {
    if (!postsContainer) return;
    postsContainer.innerHTML = ""; // Bersihkan

    posts.forEach(post => {
      const postRow = document.createElement("div");
      postRow.className = "status-row";
      postRow.style.paddingBottom = "12px";
      postRow.style.borderBottom = "1px solid #f9ebf3";
      postRow.style.marginBottom = "12px";

      postRow.innerHTML = `
        <div class="status-avatar">${post.avatar}</div>
        <div class="status-body">
          <div class="status-name">${post.name} • ${post.job}</div>
          <div class="status-meta">${post.time} • ${post.tag}</div>
          <div class="status-text" style="margin-top: 4px; line-height: 1.4;">${post.text}</div>
          <div class="status-actions" style="margin-top: 6px;">
            <span class="like-btn" style="cursor: pointer; user-select: none;">
              ${post.hasLiked ? '❤️' : '🤍'} ${post.likes}
            </span>
            <span class="reply-btn" style="cursor: pointer; margin-left: 12px;">💬 Balas</span>
          </div>
        </div>
      `;

      // Aksi Like
      const likeBtn = postRow.querySelector(".like-btn");
      likeBtn.addEventListener("click", () => {
        post.hasLiked = !post.hasLiked;
        post.likes = post.hasLiked ? post.likes + 1 : post.likes - 1;
        localStorage.setItem("sheconnect_posts", JSON.stringify(posts));
        renderPosts(posts); // Re-render
      });

      // Aksi Balas (hanya alert simulasi)
      const replyBtn = postRow.querySelector(".reply-btn");
      replyBtn.addEventListener("click", () => {
        const replyText = prompt(`Kirim balasan untuk ${post.name}:`);
        if (replyText && replyText.trim()) {
          showToast(`Balasan berhasil dikirim ke ${post.name}!`, "success");
        }
      });

      postsContainer.appendChild(postRow);
    });
  }

  // Render postingan curhat pertama kali
  renderPosts(state.posts);
}

// LOGIKA HALAMAN LEMBAGA (KOLABORASI LOKAL)
function setupColabPage(state) {
  // Pendaftaran workshop di halaman Lembaga
  const cardContainer = document.querySelector(".screen > .card");
  
  // Ambil workshop 1 (Dinas UMKM)
  const umkmWorkshop = state.workshops.find(w => w.id === "workshop-1");
  if (cardContainer && umkmWorkshop) {
    const primaryBtn = cardContainer.querySelector(".btn-primary");
    if (primaryBtn) {
      primaryBtn.removeAttribute("href");
      
      const updateButtonUI = () => {
        if (umkmWorkshop.registered) {
          primaryBtn.innerHTML = `<span class="icon">✓</span><span>Sudah Terdaftar</span>`;
          primaryBtn.style.background = "#ffe0ec";
          primaryBtn.style.color = "#ff4f8b";
          primaryBtn.style.pointerEvents = "none";
        } else {
          primaryBtn.innerHTML = `<span class="icon">📅</span><span>Daftar Pelatihan Sekarang</span>`;
          primaryBtn.style.background = "var(--primary)";
          primaryBtn.style.color = "#fff";
          primaryBtn.style.pointerEvents = "auto";
        }
      };

      updateButtonUI();

      primaryBtn.addEventListener("click", (e) => {
        e.preventDefault();
        umkmWorkshop.registered = true;
        localStorage.setItem("sheconnect_workshops", JSON.stringify(state.workshops));
        showToast("Berhasil mendaftar pelatihan Dinas UMKM!", "success");
        updateButtonUI();
      });
    }

    // WhatsApp Click Simulation
    const whatsappBtn = cardContainer.querySelector(".btn-ghost");
    if (whatsappBtn) {
      whatsappBtn.addEventListener("click", (e) => {
        e.preventDefault();
        showToast("Membuka WhatsApp untuk terhubung dengan Dinas UMKM...", "success");
      });
    }
  }

  // Render daftar workshop lainnya
  const listContainer = document.querySelector(".screen > .mt-12");
  if (listContainer) {
    listContainer.innerHTML = ""; // Bersihkan
    
    // Tampilkan workshop selain workshop-1
    const extraWorkshops = state.workshops.filter(w => w.id !== "workshop-1");
    extraWorkshops.forEach(workshop => {
      const item = document.createElement("div");
      item.className = "list-item";
      
      let btnText = "Daftar";
      let btnStyle = "cursor: pointer; background: var(--primary-soft); color: var(--primary);";
      if (workshop.registered) {
        btnText = "Terdaftar ✓";
        btnStyle = "background: #ffe0ec; color: #ff4f8b; font-weight: bold;";
      }

      item.innerHTML = `
        <div style="flex: 1;">
          <div class="list-title">${workshop.title}</div>
          <div class="list-subtitle">${workshop.organizer} • ${workshop.date}</div>
        </div>
        <span class="pill-sm select-btn" style="${btnStyle}">${btnText}</span>
      `;

      const selectBtn = item.querySelector(".select-btn");
      selectBtn.addEventListener("click", () => {
        workshop.registered = !workshop.registered;
        localStorage.setItem("sheconnect_workshops", JSON.stringify(state.workshops));
        showToast(workshop.registered ? `Berhasil mendaftar ${workshop.title}!` : `Pendaftaran dibatalkan`, "success");
        setupColabPage(getAppState()); // Re-render
      });

      listContainer.appendChild(item);
    });
  }
}

// INJEKSI TOMBOL RESET SIMULASI DI HALAMAN PROFIL (LOGIN) ATAU FOOTER APP
function injectResetButton(pageName) {
  const container = document.querySelector(".screen");
  if (!container) return;

  const resetWrapper = document.createElement("div");
  resetWrapper.style.textAlign = "center";
  resetWrapper.style.marginTop = "16px";
  resetWrapper.style.marginBottom = "4px";

  const resetBtn = document.createElement("button");
  resetBtn.textContent = "Reset Data Simulasi 🔄";
  resetBtn.style.background = "#f8f9fa";
  resetBtn.style.color = "#888";
  resetBtn.style.border = "1px solid #ddd";
  resetBtn.style.padding = "4px 12px";
  resetBtn.style.borderRadius = "999px";
  resetBtn.style.fontSize = "10px";
  resetBtn.style.cursor = "pointer";
  resetBtn.style.transition = "all 0.2s";

  resetBtn.addEventListener("mouseover", () => {
    resetBtn.style.background = "#fff0f5";
    resetBtn.style.color = "var(--primary)";
    resetBtn.style.borderColor = "var(--accent)";
  });

  resetBtn.addEventListener("mouseout", () => {
    resetBtn.style.background = "#f8f9fa";
    resetBtn.style.color = "#888";
    resetBtn.style.borderColor = "#ddd";
  });

  resetBtn.addEventListener("click", resetSimulation);

  resetWrapper.appendChild(resetBtn);

  // Cari bottom-nav-preview, masukkan tombol reset tepat di atasnya
  const bottomNav = document.querySelector(".bottom-nav-preview");
  if (bottomNav) {
    container.insertBefore(resetWrapper, bottomNav);
  } else {
    container.appendChild(resetWrapper);
  }
}

// --- FUNGSI CUSTOM TOAST ALERTS (PENGGANTI WINDOW.ALERT BIASA AGAR WOW) ---
function showToast(message, type = "success") {
  // Hapus toast lama jika ada
  const oldToast = document.querySelector(".sim-toast");
  if (oldToast) oldToast.remove();

  const toast = document.createElement("div");
  toast.className = "sim-toast";
  toast.textContent = message;

  // Styling Toast agar premium
  toast.style.position = "fixed";
  toast.style.bottom = "80px";
  toast.style.left = "50%";
  toast.style.transform = "translateX(-50%) translateY(20px)";
  toast.style.padding = "10px 16px";
  toast.style.borderRadius = "12px";
  toast.style.color = "#fff";
  toast.style.fontSize = "12px";
  toast.style.fontWeight = "600";
  toast.style.zIndex = "9999";
  toast.style.boxShadow = "0 8px 24px rgba(0,0,0,0.15)";
  toast.style.transition = "all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
  toast.style.opacity = "0";

  if (type === "success") {
    toast.style.background = "linear-gradient(135deg, #28a745, #20c997)";
  } else {
    toast.style.background = "linear-gradient(135deg, #dc3545, #ffc107)";
  }

  document.body.appendChild(toast);

  // Animasikan masuk
  setTimeout(() => {
    toast.style.opacity = "1";
    toast.style.transform = "translateX(-50%) translateY(0)";
  }, 50);

  // Animasikan keluar
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(-50%) translateY(-20px)";
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 2500);
}
