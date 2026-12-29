const PROJECT_DETAILS = {
  "kostin": {
    "category": "Pemesanan dan pengelolaan kos",
    "title": "Kontrakanku",
    "description": "Pelanggan bisa memilih unit depan atau belakang, melihat ukuran dan menggeser foto dalam galeri layar penuh, lalu menyiapkan pesan WhatsApp tanpa membuat akun. Admin mengelola penghuni, masa sewa, dan pembayaran.",
    "solution": "Coba buka Demo admin, lalu tambahkan penghuni fiktif. Unit akan hilang dari katalog dan jadwal tagihan dibuat otomatis. Pembayaran yang dicatat muncul di laporan keuangan. Simulasi terpisah dari data asli dan tidak mengirim pesan atau menerima dokumen.",
    "tech": ["Laravel 12", "Blade", "SQLite", "JavaScript", "PWA", "Dompdf"],
    "liveUrl": "https://kostin-demo-bagas.vercel.app/"
  },
  "rt04": {
    "category": "Administrasi warga",
    "title": "Portal RT 04",
    "description": "Warga bisa mengurus surat pengantar, melihat iuran, dan melaporkan masalah lingkungan. Pengurus memeriksa data keluarga dan mengelola kas RT.",
    "solution": "Di aplikasi Laravel, warga hanya bisa mengakses data keluarga sendiri. Grafik penduduk dihitung dari anggota keluarga yang disetujui. Coba ajukan surat sebagai warga, lalu pilih Pengurus untuk menyetujuinya. Demo ini memakai data fiktif dan berjalan di browser tanpa terhubung ke database warga.",
    "tech": ["Laravel 12", "PostgreSQL", "Blade", "Tailwind CSS", "Alpine.js", "Dompdf"],
    "liveUrl": "/rt04/"
  },
  "manajer-mahasiswa": {
  "category": "Keuangan dan jadwal kuliah",
  "title": "Manajer Mahasiswa",
  "description": "Mahasiswa bisa menyisihkan uang tagihan dan tabungan dari kiriman, memantau batas belanja harian, serta mengurutkan tugas berdasarkan tenggat.",
  "solution": "Saya membuat layanan Laravel yang menghitung ulang saldo setiap kali transaksi berubah. Policy membatasi akses per akun, sedangkan Sanctum mengamankan API. Siklus berjalan 7 atau 30 hari. Live Demo memakai data contoh di tab pengunjung. Perubahan tidak dikirim ke server.",
  "tech": [
    "Laravel 12",
    "PHP 8.2",
    "MySQL",
    "Sanctum",
    "Blade",
    "Tailwind CSS",
    "Alpine.js"
  ],

  "liveUrl": "https://manajer-mahasiswa-bagas.vercel.app/demo.html"
},
  "amikom-event": {
    "category": "Tiket acara kampus",
    "title": "AmikomEvent — Tiket acara kampus",
    "description": "Mahasiswa menelusuri acara dan mencoba alur pemesanan tiket. Panitia mengelola acara, kategori, dan mitra dari panel admin.",
    "solution": "Dalam tugas basis data ini saya memisahkan halaman pengunjung dan panel panitia. Saya merancang relasi acara dengan kategori dan membuat simulasi checkout hingga tampilan tiket.",
    "tech": [
      "PHP 8.3",
      "Laravel 13",
      "Blade",
      "HTML/CSS",
      "SQL"
    ],

    "liveUrl": "https://amikom-event-hub-inky.vercel.app"
  },
  "sembakoku": {
    "category": "Kasir dan inventaris",
    "title": "SembakoKu — Kasir dan inventaris",
    "description": "Kasir toko sembako keluarga di Siak dapat mencatat beberapa barang dalam satu transaksi, menghitung kembalian, dan mencetak struk.",
    "solution": "Saya menggabungkan pencatatan penjualan dan pengurangan stok dalam satu transaksi database. Server mengunci baris produk saat memeriksa persediaan. Demo publik menyimpan transaksi contoh di tab pengunjung.",
    "tech": [
      "PHP 8.3",
      "Laravel 13",
      "Blade",
      "JavaScript",
      "CSS",
      "SQL"
    ],

    "liveUrl": "https://sembakoku.vercel.app/demo"
  },
  "sawitnusa": {
    "category": "Desain UI/UX",
    "title": "SawitNusa — Desain UI/UX",
    "description": "Dashboard desktop menampilkan tren produksi. Di ponsel, mandor dapat membuka detail blok dan mencatat panen.",
    "solution": "Saya membuat komponen tombol, kartu indikator, dan penanda status di Figma. Enam layar mobile menghubungkan beranda, input panen, blok, tiket, armada, dan profil. Prototipe web memakai data contoh.",
    "tech": [
      "Figma",
      "Design System",
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "figmaUrl": "https://www.figma.com/design/2NRzlAMEbGJSdR7y1bDzP0",

    "liveUrl": "sawitnusa.html"
  },
  "nadisehat": {
    "category": "Pencatatan pola hidup",
    "title": "NadiSehat — Pencatatan pola hidup",
    "description": "Pengguna mencatat makanan, aktivitas, tidur, dan konsumsi air. Grafik membantu mereka membandingkan kebiasaan dari waktu ke waktu.",
    "solution": "Saya membuat kalkulator dan grafik SVG dengan JavaScript. Riwayat disimpan di browser berdasarkan ID pengguna. Untuk mencoba aplikasi, buat akun lokal di halaman masuk.",
    "tech": [
      "HTML5",
      "CSS3",
      "JavaScript",
      "SVG Charts",
      "LocalStorage"
    ],

    "liveUrl": "https://nadisehat.vercel.app"
  },
  "kalis-donuts": {
    "category": "Katalog menu",
    "title": "Kalis Donuts — Katalog menu",
    "description": "Pelanggan memilih varian donat dan paket berdasarkan kategori, mencari gerai, lalu membuka layanan pemesanan.",
    "solution": "Saya menghubungkan katalog dengan panel admin untuk memperbarui produk dan tautan pesanan. Blade menampilkan data menu yang sama di halaman pelanggan.",
    "tech": [
      "Laravel 12",
      "Blade",
      "SQLite",
      "JavaScript"
    ],

    "liveUrl": "https://kalis-donuts.vercel.app"
  },
  "wfh-auto-group": {
    "category": "Katalog mobil bekas",
    "title": "WFH Auto Group — Katalog mobil bekas",
    "description": "Pembeli bisa menyaring mobil berdasarkan merek, mengurutkan harga, dan membandingkan spesifikasi sebelum menghubungi penjual.",
    "solution": "Saya menerapkan pencarian dan filter pada kueri inventaris. Admin bisa mengatur urutan tampil, foto, dan status mobil. Pengunjung hanya melihat kendaraan yang dipublikasikan.",
    "tech": [
      "Laravel 12",
      "Blade",
      "SQLite",
      "JavaScript"
    ],

    "liveUrl": "https://wfh-auto-group.vercel.app"
  },
  "sawitnusa-laravel": {
    "category": "Manajemen kebun",
    "title": "SawitNusa — Manajemen kebun",
    "description": "Pemilik mengundang anggota dengan kode kebun. Satu tim bisa mencatat panen, mencetak tiket, dan memantau tugas bersama.",
    "solution": "Saya membatasi akses berdasarkan ID kebun di server. Saya menguji tiga akun untuk memastikan anggota satu tim bisa berbagi tiket dan pengguna kebun lain hanya melihat datanya sendiri. Demo publik menggunakan data simulasi.",
    "tech": [
      "Laravel 12",
      "Blade",
      "JavaScript",
      "PostgreSQL"
    ],
    "liveUrl": "https://sawitnusa-bagas.vercel.app/demo",

  }
};

document.addEventListener("DOMContentLoaded", () => {
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".work-card");
  const modal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  const modalContactBtn = document.getElementById("modalContactBtn");
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const emailText = document.getElementById("emailText");
  const toast = document.getElementById("toast");
  const yearEl = document.getElementById("currentYear");

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  let toastTimer;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 3000);
  }

  // Default to editorial light theme unless user switches
  const savedTheme = localStorage.getItem("bagas_portfolio_theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    htmlEl.setAttribute("data-theme", savedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = htmlEl.getAttribute("data-theme") || "light";
      const next = current === "light" ? "dark" : "light";
      htmlEl.setAttribute("data-theme", next);
      localStorage.setItem("bagas_portfolio_theme", next);
      showToast(next === "light" ? "Tema terang aktif" : "Tema gelap aktif");
    });
  }

  // Mobile menu drawer
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Active nav link on scroll
  const sections = document.querySelectorAll("main section[id]");
  const navItems = document.querySelectorAll(".nav-link");

  function updateActiveNav() {
    const scrollPos = window.scrollY + 120;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute("id");
      if (scrollPos >= top && scrollPos < top + height) {
        navItems.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  }

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  // Project filtering
  filterBtns.forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.classList.contains("active")));
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-pressed", String(b === btn));
      });
      btn.classList.add("active");

      projectCards.forEach((card) => {
        const categories = (card.dataset.category || "").split(" ");
        const shouldShow = filter === "all" || categories.includes(filter);
        card.classList.toggle("hidden", !shouldShow);
      });
    });
  });

  document.querySelectorAll('.cap-row a[href^="#project-"]').forEach(link => {
    link.addEventListener("click", () => {
      if (document.querySelector(link.hash).classList.contains("hidden")) {
        document.querySelector('[data-filter="all"]').click();
      }
    });
  });

  let previousFocus;
  function openProjectModal(projectKey) {
    const data = PROJECT_DETAILS[projectKey];
    if (!data || !modal) return;

    document.getElementById("modalCategory").textContent = data.category;
    document.getElementById("modalTitle").textContent = data.title;
    document.getElementById("modalDescription").textContent = data.description;
    document.getElementById("modalSolution").textContent = data.solution;

    const techContainer = document.getElementById("modalTech");
    techContainer.innerHTML = "";
    data.tech.forEach((item) => {
      const span = document.createElement("span");
      span.className = "tag";
      span.textContent = item;
      techContainer.appendChild(span);
    });

    const modalLiveBtn = document.getElementById("modalLiveBtn");
    if (modalLiveBtn) {
      if (data.liveUrl) {
        modalLiveBtn.href = data.liveUrl;
        modalLiveBtn.textContent = "Live Demo";
        modalLiveBtn.hidden = false;
      } else {
        modalLiveBtn.hidden = true;
      }
    }

    const figmaBtn = document.getElementById("modalFigmaBtn");
    if (figmaBtn) {
      figmaBtn.hidden = !data.figmaUrl;
      if (data.figmaUrl) figmaBtn.href = data.figmaUrl;
      else figmaBtn.removeAttribute("href");
    }

    if (modalContactBtn) {
      modalContactBtn.className = data.liveUrl ? "btn btn-outline" : "btn btn-primary";
    }

    previousFocus = document.activeElement;
    modal.classList.add("open");
    document.querySelector("main").inert = true;
    document.querySelector("header").inert = true;
    document.querySelector("footer").inert = true;
    modalClose.focus();
    modal.setAttribute("aria-hidden", "false");
  }

  function closeProjectModal() {
    if (!modal) return;
    modal.classList.remove("open");
    document.querySelectorAll("main, header, footer").forEach(el => el.inert = false);
    previousFocus?.focus({ preventScroll: true });
    modal.setAttribute("aria-hidden", "true");
  }

  document.querySelectorAll(".open-modal").forEach((btn) => {
    btn.addEventListener("click", () => {
      openProjectModal(btn.dataset.project);
    });
  });

  if (modalClose) {
    modalClose.addEventListener("click", closeProjectModal);
  }
  if (modalContactBtn) {
    modalContactBtn.addEventListener("click", closeProjectModal);
  }
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeProjectModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && modal.classList.contains("open")) {
      closeProjectModal();
    }
  });

  // Copy email
  if (copyEmailBtn && emailText) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = emailText.textContent.trim();
      try {
        await navigator.clipboard.writeText(email);
        showToast("Alamat email disalin");
      } catch {
        showToast(`Email: ${email}`);
      }
    });
  }

});
