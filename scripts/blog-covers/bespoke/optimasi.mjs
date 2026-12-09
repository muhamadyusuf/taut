import {
  INK, MUTED, BAD, THEMES, card, at, label, sticky, badge, arrow, line, ICON,
} from "../kit.mjs";
import { SCENES } from "../scenes.mjs";

const theme = THEMES.Optimasi;
const INDIGO = "#4f46e5";

const scenes = {
  // Jalan berkelok dengan empat tonggak triwulan.
  "roadmap-strategi-link-12-bulan": () => {
    const q = [["Q1", "Satu link utama", 180, 560], ["Q2", "Link per kanal", 520, 300], ["Q3", "Laporan bulanan", 860, 560], ["Q4", "Berjalan sendiri", 1180, 260]];
    return {
      theme,
      body: `
        <svg class="abs" style="left:0;top:0" width="1600" height="900" fill="none">
          <path d="M120 720 C 300 720, 300 420, 560 420 S 820 700, 940 640 S 1180 380, 1300 380" stroke="${INK}" stroke-width="58" stroke-linecap="round"/>
          <path d="M120 720 C 300 720, 300 420, 560 420 S 820 700, 940 640 S 1180 380, 1300 380" stroke="#fff" stroke-width="5" stroke-dasharray="22 20" stroke-linecap="round"/>
        </svg>
        ${q.map(([k, t, x, y], i) => card({ x, y, w: 260, pad: "20px 22px", radius: 18, rot: i % 2 ? 2 : -2, bg: i === 3 ? INDIGO : "#fff" }, `
          <div style="font-size:18px;font-weight:800;color:${i === 3 ? "#fff" : INDIGO};">${k}</div>
          <div style="font-size:25px;font-weight:800;margin-top:2px;${i === 3 ? "color:#fff;" : ""}">${t}</div>`)).join("")}
        ${at({ x: 140, y: 100 }, `${label("ROADMAP 12 BULAN")}<div style="font-size:40px;font-weight:800;margin-top:4px;">Dari satu tautan ke sebuah sistem</div>`)}`,
    };
  },

  // Lembar data → mesin → tautan jadi, dengan peringatan aturan nama.
  "otomatisasi-pembuatan-link": () => ({
    theme,
    body: `
      ${card({ x: 120, y: 200, w: 430, pad: "0", radius: 14, rot: -2, style: "overflow:hidden;" }, `
        <div style="display:flex;background:var(--accent-soft);border-bottom:3px solid ${INK};font-weight:700;font-size:17px;"><div style="flex:1;padding:12px 16px;border-right:2px solid #cbd5e1;">produk</div><div style="flex:1;padding:12px 16px;">kanal</div></div>
        ${[["nastar", "ig"], ["kastengel", "ig"], ["nastar", "wa"], ["putri-salju", "wa"], ["lidah-kucing", "tt"]].map(([p, k]) => `<div style="display:flex;border-bottom:2px solid #e2e8f0;font-size:19px;"><div class="mono" style="flex:1;padding:12px 16px;border-right:2px solid #e2e8f0;">${p}</div><div class="mono" style="flex:1;padding:12px 16px;">${k}</div></div>`).join("")}`)}
      ${arrow(570, 400, 660, 400, { bend: -0.2 })}
      <div class="abs" style="left:680px;top:300px;width:200px;height:200px;">
        <svg width="200" height="200" viewBox="0 0 200 200"><g transform="translate(100 100)">${Array.from({ length: 8 }, (_, i) => `<rect x="-18" y="-96" width="36" height="40" rx="8" fill="${INDIGO}" stroke="${INK}" stroke-width="4" transform="rotate(${i * 45})"/>`).join("")}
          <circle r="66" fill="${INDIGO}" stroke="${INK}" stroke-width="4"/><circle r="26" fill="#fff" stroke="${INK}" stroke-width="4"/></g></svg>
      </div>
      ${arrow(900, 400, 990, 400, { bend: 0.2 })}
      ${card({ x: 1010, y: 190, w: 430, pad: "26px 28px", rot: 2 }, `
        ${["lebaran-ig-nastar", "lebaran-ig-kastengel", "lebaran-wa-nastar", "lebaran-wa-putri-salju", "lebaran-tt-lidah-kucing"].map((s) => `<div class="mono" style="font-size:18px;font-weight:700;margin-top:10px;">singkat.in/${s}</div>`).join("")}`)}
      ${sticky({ x: 600, y: 600, w: 380, rot: -3, pad: "22px 24px" }, `<div style="font-size:21px;font-weight:700;line-height:1.35;">Tetapkan aturan nama dulu — mesin hanya mempercepat kekacauan.</div>`)}`,
  }),

  // Arus pengunjung dipindahkan bertahap dari layanan lama.
  "migrasi-layanan-shortlink": () => {
    const weeks = [[100, 0], [70, 30], [35, 65], [8, 92]];
    return {
      theme,
      body: `
        ${at({ x: 140, y: 100 }, `${label("MIGRASI BERTAHAP")}<div style="font-size:40px;font-weight:800;margin-top:4px;">Tautan tidak pindah. Pengunjungnya yang dipindah.</div>`)}
        ${weeks.map(([o, n], i) => `
          <div class="abs" style="left:140px;top:${250 + i * 130}px;width:120px;font-size:22px;font-weight:700;padding-top:20px;">Minggu ${i * 2 + 1}</div>
          <div class="abs" style="left:280px;top:${250 + i * 130}px;width:1000px;height:76px;border:3px solid ${INK};border-radius:16px;overflow:hidden;display:flex;box-shadow:8px 8px 0 ${INK};">
            ${o ? `<div style="width:${o}%;background:#e2e8f0;border-right:${n ? `3px solid ${INK}` : "none"};display:flex;align-items:center;padding-left:18px;font-weight:700;font-size:20px;white-space:nowrap;">${o >= 30 ? `layanan lama ${o}%` : ""}</div>` : ""}
            ${n ? `<div style="flex:1;background:${INDIGO};color:#fff;display:flex;align-items:center;padding-left:18px;font-weight:700;font-size:20px;white-space:nowrap;">${n >= 30 ? `singkat.in ${n}%` : ""}</div>` : ""}
          </div>`).join("")}`,
    };
  },

  // Perhitungan ROI dengan asumsi yang dinyatakan terbuka.
  "mengukur-roi-kampanye-link": () => ({
    theme,
    body: `
      ${card({ x: 160, y: 90, w: 600, pad: "40px 44px", rot: -2, radius: 10 }, `
        ${label("HITUNGAN ROI · KAMPANYE LEBARAN")}
        ${[["Pesanan dari tautan", "56"], ["Nilai rata-rata pesanan", "Rp75.000"], ["Pendapatan", "Rp4.200.000"], ["Biaya iklan & produksi", "Rp1.500.000"]].map(([k, v], i) => `
          <div style="display:flex;justify-content:space-between;margin-top:${i ? 16 : 24}px;font-size:23px;"><span>${k}</span><b class="mono">${v}</b></div>`).join("")}
        <div style="border-top:3px dashed ${INK};margin:24px 0 18px;"></div>
        <div style="display:flex;justify-content:space-between;align-items:baseline;"><span style="font-size:28px;font-weight:800;">ROI</span><span style="font-size:72px;font-weight:800;color:${INDIGO};-webkit-text-stroke:2px ${INK};">180%</span></div>`)}
      ${card({ x: 860, y: 200, w: 520, pad: "30px 34px", rot: 2 }, `
        ${label("ASUMSI YANG DIPAKAI")}
        ${["Pesanan dihitung 7 hari setelah klik", "Pembeli lama tidak dipisahkan", "Ongkir tidak termasuk pendapatan"].map((t, i) => `<div style="display:flex;gap:12px;margin-top:16px;font-size:21px;line-height:1.35;"><span style="width:30px;height:30px;border-radius:50%;background:${INDIGO};color:#fff;font-weight:800;font-size:15px;display:flex;align-items:center;justify-content:center;flex:none;">${i + 1}</span>${t}</div>`).join("")}`)}`,
  }),

  // Satu tautan yang sengaja dipakai di semua platform.
  "satu-link-banyak-platform": () => {
    const p = [["Instagram", 260, 150], ["TikTok", 180, 420], ["YouTube", 280, 670], ["WhatsApp", 1120, 170], ["Email", 1200, 440], ["Kartu nama", 1100, 680]];
    return {
      theme,
      body: `
        ${p.map(([t, x, y]) => `${line(x + 110, y + 30, 800, 450, { dashed: true })}${card({ x, y, w: 220, pad: "16px 18px", radius: 999, rot: 0 }, `<div style="text-align:center;font-size:22px;font-weight:700;">${t}</div>`)}`).join("")}
        ${card({ x: 530, y: 360, w: 540, pad: "30px 32px", radius: 24, bg: INDIGO }, `<div class="mono" style="text-align:center;font-size:36px;font-weight:800;color:#fff;">singkat.in/kopisenja</div><div style="text-align:center;font-size:19px;color:#fff;opacity:.9;margin-top:6px;">cocok untuk identitas, bukan untuk mengukur kanal</div>`)}`,
    };
  },

  // Daftar periksa lima menit sebelum menyebar tautan.
  "checklist-sebelum-menyebar-link": () => ({
    theme,
    body: `
      ${card({ x: 170, y: 100, w: 700, pad: "40px 46px", rot: -1.5 }, `
        <div style="font-size:34px;font-weight:800;">Sebelum menekan “Kirim”</div>
        ${["Dibuka di ponsel, bukan cuma laptop", "Tujuan benar & halamannya aktif", "Slug terbaca dan tidak salah ketik", "Pratinjau tautan menampilkan judul", "Dicatat di lembar kampanye"].map((t, i) => `
          <div style="display:flex;align-items:center;gap:18px;margin-top:22px;font-size:24px;">${ICON.box(i < 4)}<span style="${i < 4 ? "" : `color:${MUTED};`}">${t}</span></div>`).join("")}`)}
      ${badge({ x: 1000, y: 150, rot: 8 }, "5", "menit", { size: 220, bg: INDIGO })}
      ${card({ x: 960, y: 450, w: 440, pad: "22px 26px", rot: 3 }, `${label("PRATINJAU")}<div style="font-size:22px;font-weight:700;margin-top:6px;">Katalog Lebaran — Toko Kue Bunda</div><div class="mono" style="font-size:17px;color:${MUTED};">singkat.in/lebaran-bunda</div>`)}`,
  }),

  // Roda tahunan: satu slug dipakai ulang setiap musim.
  "link-kampanye-musiman": () => {
    const seasons = [["Ramadan", -90], ["17 Agustus", 0], ["12.12", 90], ["Tahun baru", 180]];
    const cx = 560, cy = 450, r = 280;
    return {
      theme,
      body: `
        <div class="abs" style="left:${cx - r}px;top:${cy - r}px;width:${r * 2}px;height:${r * 2}px;border-radius:50%;border:6px dashed ${INK};"></div>
        ${seasons.map(([t, deg], i) => {
          const a = deg * Math.PI / 180;
          const x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
          return card({ x: x - 120, y: y - 36, w: 240, pad: "16px 18px", radius: 18, bg: i === 0 ? INDIGO : "#fff" }, `<div style="text-align:center;font-size:23px;font-weight:800;${i === 0 ? "color:#fff;" : ""}">${t}</div>`);
        }).join("")}
        ${card({ x: cx - 135, y: cy - 50, w: 270, pad: "16px 16px", radius: 18, rot: -2 }, `<div class="mono" style="text-align:center;font-size:22px;font-weight:800;">singkat.in/promo</div><div style="text-align:center;font-size:16px;color:${MUTED};">dipakai ulang tiap tahun</div>`)}
        ${card({ x: 1000, y: 260, w: 420, pad: "26px 30px", rot: 3 }, `${label("SEKARANG MENGARAH KE")}<div style="font-size:28px;font-weight:800;margin-top:6px;">Katalog Ramadan 2025</div><div style="font-size:19px;color:${MUTED};margin-top:6px;">ganti tujuan, jangan bikin tautan baru</div>`)}`,
    };
  },

  "merapikan-link-lama": (a, h) => SCENES.Optimasi(a, h),

  // Pohon kategori yang dibuat berdasarkan cara mencari.
  "mengatur-kategori-link": () => {
    const tree = [[0, "Kampanye", 48], [1, "Lebaran 2025", 14], [1, "12.12", 9], [0, "Reseller", 22], [1, "Komisi per orang", 22], [0, "Kampus", 31], [1, "Presensi", 18], [1, "Materi", 13]];
    return {
      theme,
      body: `
        ${card({ x: 160, y: 90, w: 720, pad: "34px 40px", rot: -1 }, `
          <div style="font-size:30px;font-weight:800;margin-bottom:10px;">Kategori</div>
          ${tree.map(([lvl, t, n], i) => `
            <div style="display:flex;align-items:center;gap:14px;margin-top:12px;margin-left:${lvl * 44}px;padding:12px 16px;border:2.5px solid ${lvl ? "#cbd5e1" : INK};border-radius:12px;${i === 1 ? "background:var(--accent-soft);" : ""}">
              <svg width="30" height="24" viewBox="0 0 30 24"><path d="M2 5a3 3 0 0 1 3-3h7l3 3h10a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3z" fill="${lvl ? "#fff" : INDIGO}" stroke="${INK}" stroke-width="2.5"/></svg>
              <span style="flex:1;font-size:${lvl ? 20 : 23}px;font-weight:${lvl ? 600 : 800};">${t}</span><span style="font-size:18px;color:${MUTED};font-weight:700;">${n}</span>
            </div>`).join("")}`)}
        ${card({ x: 980, y: 260, w: 420, pad: "26px 30px", rot: 3 }, `${label("PRINSIPNYA")}<div style="font-size:26px;font-weight:800;margin-top:6px;line-height:1.3;">Kelompokkan sesuai cara Anda mencari, bukan cara Anda membuat.</div>`)}`,
    };
  },

  // Waterfall waktu redirect: cepat vs lambat, dan pengunjung yang hilang.
  "kecepatan-redirect-konversi": () => {
    const row = (y, title, segs, total, good) => `
      <div class="abs" style="left:150px;top:${y}px;font-size:22px;font-weight:800;">${title}</div>
      <div class="abs" style="left:150px;top:${y + 40}px;width:1100px;height:60px;border:3px solid ${INK};border-radius:14px;background:#fff;box-shadow:8px 8px 0 ${good ? INDIGO : BAD};overflow:hidden;display:flex;">
        ${segs.map(([w, t, c]) => `<div style="width:${w}px;background:${c};border-right:3px solid ${INK};display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:700;white-space:nowrap;overflow:hidden;">${t}</div>`).join("")}
      </div>
      <div class="abs" style="left:1280px;top:${y + 46}px;font-size:34px;font-weight:800;color:${good ? INDIGO : BAD};">${total}</div>`;
    return {
      theme,
      body: `
        ${at({ x: 150, y: 100 }, `${label("DARI KLIK SAMPAI HALAMAN TUJUAN")}`)}
        ${row(160, "Redirect langsung", [[40, "", "#c7d2fe"], [70, "", INDIGO]], "0,1 dtk", true)}
        ${row(360, "Lewat beberapa pengalihan", [[90, "DNS", "#fecaca"], [260, "redirect 1", "#fca5a5"], [300, "redirect 2", "#f87171"], [330, "skrip pelacak", BAD]], "1,8 dtk", false)}
        ${card({ x: 150, y: 600, w: 640, pad: "24px 28px", rot: -1.5 }, `<div style="display:flex;align-items:baseline;gap:16px;"><span style="font-size:44px;font-weight:800;color:${BAD};">Tiap detik ekstra</span><span style="font-size:21px;color:${MUTED};">makin sedikit yang sampai ke tujuan</span></div>`)}`,
    };
  },
};

export default scenes;
