(() => {
  "use strict";

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));

  let toastTimer;
  function showToast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 3200);
  }

  // Mobile nav
  const nav = $("#nav");
  $("#navToggle").addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    $("#navToggle").setAttribute("aria-expanded", String(open));
  });
  $$("#nav a").forEach((a) => a.addEventListener("click", () => {
    nav.classList.remove("open");
    $("#navToggle").setAttribute("aria-expanded", "false");
  }));

  // 01 Visi / Misi / Nilai Inti tabs
  const VM_CONTENT = {
    visi: `<p>Menjadi mitra pengelolaan fasilitas dan jasa teknis gedung yang paling tepercaya di Indonesia melalui ketepatan eksekusi, keselamatan kerja, dan pelaporan yang transparan.</p>`,
    misi: `<ul>
      <li>Menyediakan pemeliharaan preventif dan korektif yang menjaga kontinuitas operasional klien.</li>
      <li>Menjalankan setiap pekerjaan sesuai SOP keselamatan kerja (K3) dan kompetensi tim lapangan.</li>
      <li>Menghadirkan dokumentasi teknis, inventaris aset, dan laporan bulanan yang rapi serta mudah diaudit.</li>
    </ul>`,
    nilai: `<ul>
      <li><strong>Disiplin Teknis</strong> — Bekerja berdasarkan inspeksi dan standar mutu, bukan perkiraan.</li>
      <li><strong>Transparansi</strong> — Estimasi biaya, temuan lapangan, dan rekomendasi perbaikan disampaikan terbuka.</li>
      <li><strong>Responsif</strong> — Komunikasi cepat dan koordinasi proaktif bersama tim manajemen gedung.</li>
    </ul>`,
  };

  function renderVM(key) {
    $("#vmPanel").innerHTML = VM_CONTENT[key];
  }
  $$(".vm-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$(".vm-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderVM(btn.dataset.vm);
    });
  });
  renderVM("visi");

  // 02 Services Accordion
  const SERVICES = [
    {
      num: "01",
      title: "Pemeliharaan Mekanikal & Elektrikal",
      sub: "Panel listrik, penerangan, pompa, dan tata udara (HVAC)",
      desc: "Menjaga instalasi vital gedung beroperasi stabil melalui jadwal perawatan preventif, inspeksi beban, serta penanganan gangguan listrik dan mekanikal secara terstruktur.",
      scope: ["Inspeksi berkala panel LVMDP / SDP & grounding", "Perawatan AC split, VRV/VRF, dan exhaust fan", "Pengecekan pompa air bersih & hydrant", "Checklist harian serta respons gangguan darurat"],
    },
    {
      num: "02",
      title: "Facility Management & Kebersihan",
      sub: "Operasional harian gedung perkantoran, ritel, dan ruang publik",
      desc: "Pengelolaan tim kebersihan, petugas teknis on-site, dan kebutuhan operasional gedung harian agar lingkungan kerja selalu bersih, aman, dan nyaman bagi karyawan maupun tamu.",
      scope: ["Penempatan teknisi & staf operasional gedung", "General cleaning serta jadwal sanitasi berkala", "Pengawasan kualitas area lobby, toilet, dan koridor", "Laporan kehadiran dan inspeksi area bulanan"],
    },
    {
      num: "03",
      title: "Audit Teknis & As Built Drawing",
      sub: "Pemetaan ulang instalasi & dokumentasi gambar kerja 2D",
      desc: "Survei lapangan untuk menyusun dokumentasi teknis terbaru yang akurat — memudahkan manajemen saat renovasi, pemeriksaan keselamatan, atau pengalihan vendor pemeliharaan.",
      scope: ["Survei jalur kabel & titik perangkat eksisting", "Penyusunan gambar 2D As Built Drawing", "Arsip digital PDF & CAD terstruktur rapi", "Verifikasi kesesuaian instalasi terhadap standar"],
    },
    {
      num: "04",
      title: "Pengadaan & Manajemen Aset",
      sub: "Inventaris peralatan gedung, suku cadang & jadwal servis",
      desc: "Pendataan menyeluruh seluruh aset operasional beserta histori perawatan dan masa pakai guna membantu efisiensi anggaran tahunan perusahaan.",
      scope: ["Labelisasi dan pencatatan inventaris aset", "Monitoring jadwal servis & masa garansi unit", "Pengadaan suku cadang teknis terstandar", "Rekap laporan aset untuk manajemen bulanan"],
    },
  ];

  $("#serviceAccordion").innerHTML = SERVICES.map((s, idx) => `
    <article class="acc-item ${idx === 0 ? "open" : ""}">
      <button type="button" class="acc-trigger" aria-expanded="${idx === 0 ? "true" : "false"}">
        <span class="acc-num">${s.num}</span>
        <div class="acc-title"><strong>${s.title}</strong><span>${s.sub}</span></div>
        <span class="acc-plus">${idx === 0 ? "−" : "+"}</span>
      </button>
      <div class="acc-body">
        <div>
          <p>${s.desc}</p>
          <button type="button" class="acc-cta" data-select-service="${s.title}">Minta Penawaran Layanan Ini →</button>
        </div>
        <div class="acc-scope">
          <small>Cakupan Utama</small>
          <ul>${s.scope.map((li) => `<li>${li}</li>`).join("")}</ul>
        </div>
      </div>
    </article>
  `).join("");

  $("#serviceAccordion").addEventListener("click", (e) => {
    const cta = e.target.closest("[data-select-service]");
    if (cta) {
      const val = cta.dataset.selectService;
      const sel = $("#serviceSelect");
      const match = Array.from(sel.options).find((o) => val.includes(o.value.split(" ")[0]));
      if (match) sel.value = match.value;
      document.querySelector("#kontak").scrollIntoView({ behavior: "smooth" });
      showToast(`Layanan "${val}" dipilih pada formulir`);
      return;
    }

    const trig = e.target.closest(".acc-trigger");
    if (!trig) return;
    const item = trig.closest(".acc-item");
    const willOpen = !item.classList.contains("open");
    $$(".acc-item").forEach((it) => {
      it.classList.remove("open");
      it.querySelector(".acc-trigger").setAttribute("aria-expanded", "false");
      it.querySelector(".acc-plus").textContent = "+";
    });
    if (willOpen) {
      item.classList.add("open");
      trig.setAttribute("aria-expanded", "true");
      trig.querySelector(".acc-plus").textContent = "−";
    }
  });

  // 04 Case Studies (Illustrative SVG Blueprint Panels)
  const CASES = [
    {
      cat: "mep",
      tag: "MEP · Ilustrasi Proyek",
      title: "Perawatan Berkala Gedung Perkantoran 8 Lantai",
      desc: "Simulasi cakupan pemeliharaan preventif panel listrik, penerangan area umum, serta unit tata udara bulanan disertai laporan kondisi peralatan.",
      specs: [{ k: "Skala", v: "±4.200 m²" }, { k: "Fokus", v: "Panel & HVAC" }, { k: "Pelaporan", v: "Bulanan + Log Harian" }],
      svg: `<svg viewBox="0 0 420 260" fill="none">
        <rect x="20" y="20" width="380" height="220" stroke="rgba(212,180,131,.32)"/>
        <rect x="130" y="42" width="160" height="198" stroke="#d4b483" stroke-width="1.5"/>
        <line x1="130" y1="74" x2="290" y2="74" stroke="rgba(212,180,131,.45)"/>
        <line x1="130" y1="106" x2="290" y2="106" stroke="rgba(212,180,131,.45)"/>
        <line x1="130" y1="138" x2="290" y2="138" stroke="rgba(212,180,131,.45)"/>
        <line x1="130" y1="170" x2="290" y2="170" stroke="rgba(212,180,131,.45)"/>
        <line x1="130" y1="202" x2="290" y2="202" stroke="rgba(212,180,131,.45)"/>
        <line x1="184" y1="42" x2="184" y2="240" stroke="rgba(255,255,255,.2)"/>
        <line x1="236" y1="42" x2="236" y2="240" stroke="rgba(255,255,255,.2)"/>
        <line x1="70" y1="42" x2="120" y2="42" stroke="rgba(255,255,255,.3)" stroke-dasharray="4 4"/>
        <line x1="70" y1="240" x2="120" y2="240" stroke="rgba(255,255,255,.3)" stroke-dasharray="4 4"/>
        <line x1="88" y1="42" x2="88" y2="240" stroke="rgba(212,180,131,.6)"/>
        <text x="42" y="144" fill="#d4b483" font-size="11" font-family="Plus Jakarta Sans, sans-serif">8 LT</text>
      </svg>`,
    },
    {
      cat: "dokumentasi",
      tag: "Dokumentasi · Ilustrasi Proyek",
      title: "Survei & Pembaruan As Built Drawing Ruang Komersial",
      desc: "Pemetaan ulang jalur instalasi kelistrikan dan penempatan titik lampu untuk memudahkan tim teknis saat audit maupun renovasi ruang kerja.",
      specs: [{ k: "Output", v: "Gambar 2D & PDF" }, { k: "Tahap", v: "Survei — Finalisasi" }, { k: "Arsip", v: "Digital Terstruktur" }],
      svg: `<svg viewBox="0 0 420 260" fill="none">
        <rect x="34" y="34" width="352" height="192" stroke="#d4b483" stroke-width="1.5"/>
        <line x1="180" y1="34" x2="180" y2="152" stroke="rgba(255,255,255,.45)"/>
        <line x1="34" y1="152" x2="290" y2="152" stroke="rgba(255,255,255,.45)"/>
        <line x1="290" y1="34" x2="290" y2="226" stroke="rgba(255,255,255,.45)"/>
        <circle cx="106" cy="92" r="14" stroke="#d4b483" stroke-dasharray="3 3"/>
        <circle cx="235" cy="92" r="14" stroke="#d4b483" stroke-dasharray="3 3"/>
        <circle cx="106" cy="188" r="14" stroke="#d4b483" stroke-dasharray="3 3"/>
        <path d="M106 92H235V188H338" stroke="#d4b483" stroke-width="1.4"/>
        <rect x="322" y="172" width="32" height="32" stroke="#fff" stroke-width="1.4"/>
        <text x="50" y="56" fill="rgba(255,255,255,.7)" font-size="10" font-family="Plus Jakarta Sans, sans-serif">DENAH INSTALASI — ILUSTRASI</text>
      </svg>`,
    },
    {
      cat: "facility",
      tag: "Facility · Ilustrasi Proyek",
      title: "Pengelolaan Operasional & Inventaris Multi-Cabang",
      desc: "Standarisasi pemeliharaan area kerja, penjadwalan kebersihan, dan pencatatan inventaris peralatan kantor di beberapa lokasi cabang.",
      specs: [{ k: "Cakupan", v: "Multi-Lokasi" }, { k: "Fokus", v: "Aset & Kebersihan" }, { k: "Standar", v: "SOP & SLA" }],
      svg: `<svg viewBox="0 0 420 260" fill="none">
        <rect x="52" y="64" width="84" height="132" stroke="#d4b483" stroke-width="1.5"/>
        <rect x="168" y="42" width="84" height="154" stroke="#fff" stroke-width="1.5"/>
        <rect x="284" y="88" width="84" height="108" stroke="#d4b483" stroke-width="1.5"/>
        <path d="M94 64V36H326V88" stroke="rgba(212,180,131,.5)" stroke-dasharray="4 4"/>
        <line x1="34" y1="196" x2="386" y2="196" stroke="rgba(255,255,255,.35)"/>
        <text x="72" y="218" fill="rgba(255,255,255,.65)" font-size="10" font-family="Plus Jakarta Sans, sans-serif">CABANG A</text>
        <text x="188" y="218" fill="#d4b483" font-size="10" font-family="Plus Jakarta Sans, sans-serif">PUSAT</text>
        <text x="304" y="218" fill="rgba(255,255,255,.65)" font-size="10" font-family="Plus Jakarta Sans, sans-serif">CABANG B</text>
      </svg>`,
    },
  ];

  function renderCases(filter = "all") {
    const list = CASES.filter((c) => filter === "all" || c.cat === filter);
    $("#casesList").innerHTML = list.map((c, idx) => `
      <article class="case-row ${idx % 2 === 1 ? "reverse" : ""}">
        <div class="case-art" aria-hidden="true">${c.svg}</div>
        <div class="case-copy">
          <span class="case-meta">${c.tag}</span>
          <h3>${c.title}</h3>
          <p>${c.desc}</p>
          <div class="case-specs">
            ${c.specs.map((sp) => `<span><strong>${sp.k}</strong>${sp.v}</span>`).join("")}
          </div>
        </div>
      </article>
    `).join("");
  }

  $("#caseFilters").addEventListener("click", (e) => {
    const btn = e.target.closest(".cf-btn");
    if (!btn) return;
    $$(".cf-btn").forEach((b) => b.classList.toggle("active", b === btn));
    renderCases(btn.dataset.filter);
  });
  renderCases();

  // 05 Proposal Form (demo)
  $("#proposalForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const nama = String(fd.get("nama") || "").trim();
    const perusahaan = String(fd.get("perusahaan") || "").trim();
    const layanan = String(fd.get("layanan") || "");
    const skala = String(fd.get("skala") || "");
    if (!nama || !perusahaan) {
      showToast("Mohon lengkapi nama dan perusahaan");
      return;
    }
    $("#formFeedback").textContent = `Terima kasih, ${nama} (${perusahaan}). Draf permintaan untuk "${layanan}" skala ${skala} tercatat dalam mode demo.`;
    showToast("Permintaan proposal demo berhasil disimulasikan");
  });

  $("#resetFormBtn").addEventListener("click", () => {
    $("#proposalForm").reset();
    $("#formFeedback").textContent = "";
  });
})();
