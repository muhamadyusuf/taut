import {
  INK, MUTED, GOOD, BAD, THEMES, card, at, label, arrow, line, phone, ICON,
} from "../kit.mjs";
import { SCENES } from "../scenes.mjs";

const theme = THEMES["Branding Link"];
const GOLD = "#facc15";
const DARK_GOLD = "#ca8a04";

const scenes = {
  // Lima orang, lima gaya penamaan, satu pola yang disepakati.
  "konvensi-penamaan-link-tim-marketing": () => {
    const people = [["AN", "Promo_Lebaran"], ["BD", "lbrn-ig-1"], ["CT", "LEBARAN2025!!"], ["DN", "promo-lebaran-final-v2"], ["EK", "ig.lebaran"]];
    return {
      theme,
      body: `
        ${people.map(([ini, s], i) => card({ x: 130 + (i % 2) * 60, y: 90 + i * 130, w: 580, pad: "16px 20px", radius: 18, rot: ((i * 5) % 5) - 2 }, `
          <div style="display:flex;align-items:center;gap:16px;"><span style="width:52px;height:52px;border-radius:50%;background:${GOLD};border:3px solid ${INK};font-weight:800;display:flex;align-items:center;justify-content:center;flex:none;">${ini}</span>
          <span class="mono" style="font-size:22px;font-weight:700;color:${MUTED};">singkat.in/${s}</span></div>`)).join("")}
        ${arrow(780, 440, 840, 440, { bend: -0.3 })}
        ${card({ x: 870, y: 230, w: 560, pad: "32px 36px", rot: 2, bg: INK }, `
          <div style="font-size:16px;font-weight:700;letter-spacing:2px;color:${GOLD};">POLA YANG DISEPAKATI</div>
          <div class="mono" style="font-size:30px;font-weight:800;color:#fff;margin-top:10px;">kanal-kampanye-tahun</div>
          <div style="border-top:2px solid rgba(255,255,255,.3);margin:20px 0 14px;"></div>
          ${["ig-lebaran-25", "wa-lebaran-25", "tt-lebaran-25"].map((s) => `<div class="mono" style="font-size:22px;color:${GOLD};margin-top:8px;">singkat.in/${s}</div>`).join("")}`)}`,
    };
  },

  // CV dengan tautan portofolio yang bisa diklik dan dibaca.
  "link-pendek-cv-portofolio": () => ({
    theme,
    body: `
      ${card({ x: 320, y: 60, w: 680, h: 800, pad: "50px 56px", radius: 6, rot: -1 }, `
        <div style="font-size:44px;font-weight:800;">Raka Pratama</div>
        <div style="font-size:21px;color:${MUTED};margin-top:2px;">Desainer Grafis · Bandung</div>
        <div style="display:inline-block;margin-top:16px;padding:8px 14px;background:${GOLD};border:3px solid ${INK};border-radius:10px;">
          <span class="mono" style="font-size:22px;font-weight:800;">singkat.in/rakapratama</span></div>
        ${["PENGALAMAN", "PENDIDIKAN", "KEAHLIAN"].map((h) => `<div style="font-size:17px;font-weight:800;letter-spacing:2px;margin-top:34px;">${h}</div>${[95, 88, 70].map((w) => `<div style="height:11px;width:${w}%;background:#e2e8f0;border-radius:5px;margin-top:11px;"></div>`).join("")}`).join("")}`)}
      <svg class="abs" style="left:690px;top:200px" width="70" height="80" viewBox="0 0 70 80"><path d="M6 4 L6 62 L22 48 L33 74 L44 69 L33 44 L54 44 Z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></svg>
      ${card({ x: 1080, y: 180, w: 340, pad: "24px 28px", rot: 3 }, `${label("PEREKRUT MELIHAT")}<div style="font-size:24px;font-weight:800;margin-top:6px;line-height:1.3;">Nama Anda di tautan, bukan kode acak.</div>`)}`,
  }),

  // Undangan pernikahan digital dengan tautan bernama.
  "link-pendek-undangan-digital": () => ({
    theme,
    body: `
      ${card({ x: 330, y: 80, w: 560, h: 740, pad: "60px 50px", radius: 14, rot: -2, bg: "#fffdf5", style: "text-align:center;" }, `
        <div style="position:absolute;inset:18px;border:2px solid ${DARK_GOLD};border-radius:8px;"></div>
        <div style="font-size:18px;letter-spacing:4px;color:${MUTED};font-weight:600;">UNDANGAN PERNIKAHAN</div>
        <div style="font-size:64px;font-weight:800;margin-top:40px;line-height:1.05;">Dita<br><span style="font-size:40px;color:${DARK_GOLD};">&amp;</span><br>Raka</div>
        <div style="font-size:22px;margin-top:36px;font-weight:600;">Sabtu, 14 Juni 2025</div>
        <div style="font-size:19px;color:${MUTED};">Gedung Serbaguna Melati, Bandung</div>
        <div class="mono" style="display:inline-block;margin-top:40px;padding:10px 16px;background:${GOLD};border:3px solid ${INK};border-radius:12px;font-size:22px;font-weight:800;">singkat.in/nikahan-dita-raka</div>`)}
      ${card({ x: 990, y: 230, w: 400, pad: "22px 26px", rot: 3, bg: "#f1f5f9" }, `
        <div style="font-size:16px;font-weight:700;color:${MUTED};font-style:italic;">↪ Diteruskan · Grup Keluarga Besar</div>
        <div style="font-size:20px;line-height:1.45;margin-top:8px;">Mohon doa restunya ya, detail acara di <span class="mono" style="font-weight:700;color:#1d4ed8;">singkat.in/nikahan-dita-raka</span></div>`)}`,
  }),

  // Label kemasan dengan URL tetap; tujuannya berganti lewat saklar.
  "mengganti-tujuan-link-tanpa-ubah-url": () => {
    const dests = [["Jan", "Katalog produk", false], ["Mar", "Promo Ramadan", true], ["Jun", "Resep pakai produk", false]];
    return {
      theme,
      body: `
        ${card({ x: 150, y: 210, w: 460, pad: "34px 36px", rot: -3, bg: "#fef3c7" }, `
          ${label("LABEL KEMASAN · DICETAK 10.000 PCS")}
          <div style="font-size:34px;font-weight:800;margin-top:10px;">Keripik Pisang Lumer</div>
          <div class="mono" style="margin-top:24px;padding:14px 18px;border:3px solid ${INK};border-radius:12px;background:#fff;font-size:26px;font-weight:800;">singkat.in/keripik</div>
          <div style="font-size:18px;color:${MUTED};margin-top:12px;">URL ini tidak pernah berubah.</div>`)}
        ${dests.map(([m, t, on], i) => `
          ${line(630, 400, 790, 210 + i * 170, { dashed: !on, width: on ? 5 : 3 })}
          ${card({ x: 800, y: 160 + i * 170, w: 560, pad: "20px 26px", radius: 18, rot: i % 2 ? 1.5 : -1.5, shadow: on ? DARK_GOLD : INK }, `
            <div style="display:flex;align-items:center;gap:18px;">
              <span style="font-size:18px;font-weight:800;color:${MUTED};width:44px;">${m}</span>
              <span style="flex:1;font-size:24px;font-weight:700;${on ? "" : `color:${MUTED};`}">${t}</span>
              <span style="width:74px;height:40px;border-radius:999px;border:2.5px solid ${INK};background:${on ? GOLD : "#fff"};position:relative;"><span style="position:absolute;top:4px;${on ? "right:5px" : "left:5px"};width:26px;height:26px;border-radius:50%;background:#fff;border:2.5px solid ${INK};"></span></span>
            </div>`)}`).join("")}`,
    };
  },

  // Slug pendek di kartu nama vs slug deskriptif di laporan.
  "slug-pendek-vs-deskriptif": () => ({
    theme,
    body: `
      ${card({ x: 150, y: 170, w: 520, h: 300, pad: "36px 40px", rot: -3, bg: INK }, `
        <div style="color:#fff;font-size:28px;font-weight:800;">Toko Kue Bunda</div>
        <div style="color:#fff;opacity:.75;font-size:18px;">Kue kering rumahan</div>
        <div class="mono" style="position:absolute;left:40px;bottom:40px;color:${GOLD};font-size:44px;font-weight:800;">singkat.in/bunda</div>`)}
      ${at({ x: 160, y: 520 }, `${label("PENDEK")}<div style="font-size:22px;font-weight:600;margin-top:4px;max-width:480px;">untuk kartu nama, kemasan, diucapkan</div>`)}
      ${card({ x: 760, y: 120, w: 660, pad: "34px 38px", rot: 2, radius: 8 }, `
        ${label("LAPORAN KAMPANYE · NOVEMBER")}
        ${["katalog-lebaran-2025-instagram", "katalog-lebaran-2025-whatsapp", "diskon-ongkir-akhir-tahun"].map((s) => `<div class="mono" style="font-size:22px;font-weight:700;margin-top:16px;">singkat.in/${s}</div>`).join("")}`)}
      ${at({ x: 780, y: 520 }, `${label("DESKRIPTIF")}<div style="font-size:22px;font-weight:600;margin-top:4px;max-width:520px;">untuk laporan, email, dan arsip tim</div>`)}`,
  }),

  // Kartu nama "Halo, nama saya" dengan tautan nama sendiri.
  "membuat-link-pendek-nama-sendiri": () => ({
    theme,
    body: `
      ${card({ x: 300, y: 160, w: 680, h: 480, pad: "0", radius: 22, rot: -3, style: "overflow:hidden;" }, `
        <div style="background:${BAD};color:#fff;text-align:center;padding:24px 0 18px;border-bottom:3px solid ${INK};">
          <div style="font-size:56px;font-weight:800;line-height:1;">HALO</div><div style="font-size:22px;font-weight:700;letter-spacing:3px;margin-top:4px;">nama saya</div>
        </div>
        <div style="text-align:center;padding-top:60px;">
          <div class="mono" style="font-size:54px;font-weight:800;">singkat.in/nadia</div>
          <div style="font-size:20px;color:${MUTED};margin-top:14px;">satu alamat, seumur karier</div>
        </div>`)}
      ${card({ x: 1060, y: 150, w: 360, pad: "24px 28px", rot: 3 }, `
        ${label("ISINYA BOLEH BERGANTI")}
        ${[["2023", "Portofolio kuliah"], ["2024", "Kelas bahasa Inggris"], ["2025", "Buku pertama"]].map(([y, t], i) => `<div style="display:flex;gap:14px;margin-top:14px;font-size:21px;${i === 2 ? "font-weight:800;" : `color:${MUTED};`}"><b style="width:56px;">${y}</b>${t}</div>`).join("")}`)}`,
  }),

  // Rumus penamaan sebagai balok-balok.
  "konvensi-penamaan-slug-kampanye": () => {
    const block = (t, sub, bg) => `<div style="padding:22px 28px;border:3px solid ${INK};border-radius:18px;background:${bg};box-shadow:8px 8px 0 ${INK};text-align:center;"><div class="mono" style="font-size:34px;font-weight:800;">${t}</div><div style="font-size:17px;color:${MUTED};margin-top:4px;">${sub}</div></div>`;
    const dash = `<span style="font-size:48px;font-weight:800;">-</span>`;
    return {
      theme,
      body: `
        ${at({ x: 150, y: 110 }, `${label("ATURAN NAMA SLUG")}<div style="font-size:40px;font-weight:800;margin-top:4px;">Disepakati sekali, dipakai semua orang</div>`)}
        ${at({ x: 150, y: 280, style: "display:flex;align-items:center;gap:22px;" }, `${block("kanal", "ig · wa · tt · email", "#fff")}${dash}${block("kampanye", "lebaran · 1212 · webinar", GOLD)}${dash}${block("tahun", "dua digit", "#fff")}`)}
        ${card({ x: 160, y: 520, w: 1000, pad: "24px 30px", rot: -1 }, `
          <div style="display:flex;gap:40px;flex-wrap:wrap;">${["ig-lebaran-25", "wa-lebaran-25", "email-1212-25", "tt-webinar-25"].map((s) => `<span class="mono" style="font-size:24px;font-weight:700;">singkat.in/${s}</span>`).join("")}</div>`)}`,
    };
  },

  "link-bermerek-meningkatkan-kepercayaan": (a, h) => SCENES["Branding Link"](a, h),

  // Sepuluh pola slug pribadi sebagai tiket.
  "ide-custom-slug-personal-branding": () => {
    const ideas = ["cv", "portofolio", "jadwal", "kolab", "kontak", "talk-2025", "kelas", "podcast", "buku", "tip"];
    return {
      theme,
      body: `
        ${at({ x: 150, y: 120 }, `<div style="font-size:150px;font-weight:800;line-height:.9;color:${GOLD};-webkit-text-stroke:3px ${INK};">10</div><div style="font-size:30px;font-weight:800;margin-top:12px;">pola slug pribadi</div><div class="mono" style="font-size:22px;color:${MUTED};margin-top:6px;">singkat.in/nadia-…</div>`)}
        ${ideas.map((s, i) => card({ x: 560 + (i % 2) * 440, y: 80 + Math.floor(i / 2) * 140, w: 400, pad: "18px 24px", radius: 16, rot: (i % 3) - 1, bg: i % 4 === 0 ? GOLD : "#fff" }, `
          <div style="display:flex;align-items:center;gap:14px;"><span style="font-size:16px;font-weight:800;color:${MUTED};">${String(i + 1).padStart(2, "0")}</span><span class="mono" style="font-size:24px;font-weight:800;">/nadia-${s}</span></div>`)).join("")}`,
    };
  },

  // Slug yang bisa diucapkan di telepon vs yang harus dieja.
  "custom-slug-link-mudah-diingat": () => ({
    theme,
    body: `
      ${phone({ x: 170, y: 120, h: 640, w: 330, rot: -5, screen: "#1f2b3d" }, `
        <div style="padding:90px 24px 0;text-align:center;color:#fff;">
          <div style="width:96px;height:96px;margin:0 auto;border-radius:50%;background:${GOLD};border:3px solid ${INK};color:${INK};font-weight:800;font-size:32px;display:flex;align-items:center;justify-content:center;">KS</div>
          <div style="font-size:24px;font-weight:700;margin-top:16px;">Kopi Senja</div><div style="font-size:17px;opacity:.7;">sedang menelepon · 01:12</div>
        </div>`)}
      ${card({ x: 600, y: 150, w: 780, pad: "26px 32px", radius: 30, rot: 1.5, shadow: GOOD }, `
        <div style="font-size:27px;font-weight:700;line-height:1.4;">“Buka singkat titik in, garis miring, <span style="color:${DARK_GOLD};">kopi-senja</span>.”</div>
        <div style="display:flex;align-items:center;gap:12px;font-size:20px;margin-top:12px;">${ICON.check()}Sekali dengar langsung bisa diketik</div>`)}
      ${card({ x: 640, y: 450, w: 740, pad: "26px 32px", radius: 30, rot: -1.5, shadow: BAD }, `
        <div style="font-size:27px;font-weight:700;line-height:1.4;color:${MUTED};">“…garis miring, x kecil, tujuh, K besar, p kecil, dua…”</div>
        <div style="display:flex;align-items:center;gap:12px;font-size:20px;margin-top:12px;">${ICON.cross()}Harus dieja huruf per huruf</div>`)}`,
  }),
};

export default scenes;
