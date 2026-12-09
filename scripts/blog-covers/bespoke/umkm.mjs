import {
  INK, MUTED, GOOD, BAD, THEMES, card, at, label, arrow, line, phone, ICON, fmt,
} from "../kit.mjs";
import { SCENES } from "../scenes.mjs";

const theme = THEMES.UMKM;
const AMBER = "#d97706";

const star = (fill = "#f59e0b", s = 30) =>
  `<svg width="${s}" height="${s}" viewBox="0 0 24 24"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z" fill="${fill}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/></svg>`;

/** Toples sederhana sebagai foto produk. */
const jar = (w = 160, color = "#f59e0b") => `
  <div style="position:relative;width:${w}px;height:${w * 1.15}px;margin:0 auto;">
    <div style="position:absolute;left:12%;right:12%;top:0;height:18%;background:${INK};border-radius:10px;"></div>
    <div style="position:absolute;left:0;right:0;top:15%;bottom:0;background:#fff;border:3px solid ${INK};border-radius:26px;"></div>
    <div style="position:absolute;left:14%;right:14%;top:42%;height:30%;background:${color};border:3px solid ${INK};border-radius:8px;"></div>
  </div>`;

const scenes = {
  // Sinyal kepercayaan di sekitar kartu produk toko baru.
  "membangun-kepercayaan-toko-online-baru": () => ({
    theme,
    body: `
      ${card({ x: 520, y: 140, w: 460, pad: "34px 36px", rot: -1 }, `
        <div style="height:250px;border:3px solid ${INK};border-radius:18px;background:var(--accent-soft);display:flex;align-items:center;justify-content:center;">${jar(150)}</div>
        <div style="font-size:28px;font-weight:700;margin-top:20px;">Madu Hutan 350 ml</div>
        <div style="font-size:34px;font-weight:800;color:${AMBER};">Rp85.000</div>
        <div style="margin-top:16px;height:62px;border:3px solid ${INK};border-radius:16px;background:${AMBER};color:#fff;font-weight:700;font-size:22px;display:flex;align-items:center;justify-content:center;">Beli sekarang</div>`)}
      ${card({ x: 130, y: 160, w: 330, pad: "22px 26px", rot: -4 }, `<div style="display:flex;gap:4px;">${[0, 1, 2, 3, 4].map(() => star()).join("")}</div><div style="font-size:24px;font-weight:800;margin-top:8px;">4,9 dari 212 ulasan</div>`)}
      ${card({ x: 150, y: 470, w: 310, pad: "22px 26px", rot: 3 }, `${label("ALAMAT TOKO")}<div style="font-size:22px;font-weight:700;margin-top:4px;line-height:1.3;">Jl. Kenanga 12, Bandung</div>`)}
      ${card({ x: 1050, y: 170, w: 360, pad: "22px 26px", rot: 4 }, `<div style="display:flex;align-items:center;gap:12px;font-size:22px;font-weight:700;">${ICON.check()}Garansi uang kembali</div>`)}
      ${card({ x: 1060, y: 420, w: 340, pad: "22px 26px", rot: -3 }, `${label("ADMIN MEMBALAS")}<div style="font-size:34px;font-weight:800;margin-top:4px;">&lt; 5 menit</div>`)}`,
  }),

  // Satu produk, empat reseller, empat tautan, komisi jadi angka.
  "link-pendek-reseller-dropshipper": () => {
    const rs = [["rina", 38, 190000], ["dedi", 21, 105000], ["sari", 54, 270000], ["yoga", 9, 45000]];
    return {
      theme,
      body: `
        ${card({ x: 140, y: 300, w: 330, pad: "26px 28px", rot: -2 }, `${jar(120, "#b45309")}<div style="font-size:24px;font-weight:700;margin-top:14px;text-align:center;">Kopi Robusta 200 g</div><div style="font-size:18px;color:${MUTED};text-align:center;">komisi Rp5.000/pcs</div>`)}
        ${rs.map(([n, q, c], i) => `
          ${arrow(490, 440, 640, 160 + i * 170, { bend: (i - 1.5) * 0.06 })}
          ${card({ x: 660, y: 110 + i * 170, w: 720, pad: "20px 26px", radius: 18, rot: i % 2 ? 1 : -1, shadow: i === 2 ? AMBER : INK }, `
            <div style="display:flex;align-items:center;gap:20px;">
              <span class="mono" style="flex:1;font-size:24px;font-weight:700;">singkat.in/kopi-${n}</span>
              <span style="font-size:22px;"><b>${q}</b> terjual</span>
              <span style="font-size:22px;font-weight:800;color:${AMBER};width:150px;text-align:right;">Rp${fmt(c)}</span>
            </div>`)}`).join("")}`,
    };
  },

  // Rumus konversi yang benar, dan pembagi yang keliru.
  "menghitung-konversi-dari-link": () => ({
    theme,
    body: `
      ${card({ x: 150, y: 130, w: 860, pad: "44px 50px", rot: -1.5 }, `
        ${label("RUMUS KONVERSI")}
        <div style="display:flex;align-items:center;gap:26px;margin-top:20px;font-weight:800;">
          <div style="text-align:center;"><div style="font-size:30px;padding-bottom:10px;border-bottom:5px solid ${INK};">Pesanan</div><div style="font-size:30px;padding-top:10px;">Klik</div></div>
          <span style="font-size:44px;">× 100%</span>
        </div>
        <div style="display:flex;align-items:center;gap:26px;margin-top:40px;font-weight:800;">
          <div style="text-align:center;"><div style="font-size:66px;padding-bottom:6px;border-bottom:5px solid ${INK};">36</div><div style="font-size:66px;padding-top:6px;">1.200</div></div>
          <span style="font-size:66px;">=</span>
          <span style="font-size:110px;color:${AMBER};-webkit-text-stroke:3px ${INK};">3%</span>
        </div>`)}
      ${card({ x: 1060, y: 200, w: 380, pad: "26px 30px", rot: 3, shadow: BAD }, `
        ${label("SERING KELIRU")}
        <div style="font-size:24px;font-weight:700;margin-top:8px;line-height:1.35;text-decoration:line-through;text-decoration-color:${BAD};text-decoration-thickness:3px;">Pesanan ÷ jumlah tayangan</div>
        <div style="font-size:19px;color:${MUTED};margin-top:8px;">Hasilnya terlihat kecil dan menyesatkan.</div>`)}`,
  }),

  // Halaman produk dengan bagian-bagian yang meyakinkan, diberi nomor.
  "halaman-produk-meyakinkan-pembeli": () => {
    const tag = (n, x, y, t) => `
      <div class="abs" style="left:${x}px;top:${y}px;display:flex;align-items:center;gap:12px;">
        <span style="width:46px;height:46px;border-radius:50%;background:${AMBER};color:#fff;border:3px solid ${INK};font-weight:800;font-size:22px;display:flex;align-items:center;justify-content:center;">${n}</span>
        <span class="pill" style="font-size:20px;box-shadow:5px 5px 0 ${INK};">${t}</span>
      </div>`;
    return {
      theme,
      body: `
        ${card({ x: 430, y: 90, w: 640, pad: "30px 34px", rot: -1 }, `
          <div style="display:flex;gap:26px;">
            <div style="width:250px;height:250px;border:3px solid ${INK};border-radius:18px;background:var(--accent-soft);display:flex;align-items:center;justify-content:center;flex:none;">${jar(130, "#16a34a")}</div>
            <div>
              <div style="font-size:28px;font-weight:700;line-height:1.2;">Sambal Bawang Pedas 150 g</div>
              <div style="font-size:34px;font-weight:800;color:${AMBER};margin-top:10px;">Rp28.000</div>
              <div style="display:flex;gap:2px;margin-top:10px;">${[0, 1, 2, 3, 4].map(() => star("#f59e0b", 24)).join("")}</div>
            </div>
          </div>
          <div style="font-size:19px;line-height:1.6;margin-top:24px;">Dibuat tiap pagi tanpa pengawet. Tahan 2 minggu di suhu ruang, 1 bulan di kulkas.</div>
          <div style="display:flex;align-items:center;gap:12px;margin-top:18px;font-size:19px;">${ICON.check()}Dikirim maksimal 1 hari kerja</div>
          <div style="margin-top:20px;padding:16px 18px;border:2.5px solid ${INK};border-radius:14px;background:#fffbeb;font-size:18px;line-height:1.5;">“Pedasnya pas, bawangnya renyah. Sudah pesan 3 kali.” — <b>Dian, Bekasi</b></div>
          <div style="margin-top:20px;height:62px;border:3px solid ${INK};border-radius:16px;background:${AMBER};color:#fff;font-weight:700;font-size:22px;display:flex;align-items:center;justify-content:center;">Pesan sekarang</div>`)}
        ${tag(1, 140, 170, "Foto jelas")}${tag(2, 1110, 180, "Harga terang")}
        ${tag(3, 120, 450, "Detail jujur")}${tag(4, 1110, 560, "Ulasan nyata")}`,
    };
  },

  // Produk digital tidak habis, tapi lisensi, akses, dan tautan unduh tetap perlu dibatasi.
  "mengelola-stok-produk-digital": () => {
    const rows = [
      ["Template undangan", "lisensi terjual", 48, 100], ["Kelas Canva rekaman", "akses aktif", 120, 150],
      ["E-book resep", "tautan unduh hidup", 7, 7, "hari"],
    ];
    return {
      theme,
      body: `
        ${card({ x: 140, y: 140, w: 900, pad: "34px 40px", rot: -1 }, `
          <div style="font-size:30px;font-weight:700;">Stok produk digital</div>
          ${rows.map(([n, t, v, max, unit]) => `
            <div style="margin-top:28px;">
              <div style="display:flex;justify-content:space-between;font-size:23px;"><b>${n}</b><span style="color:${MUTED};">${t}: <b style="color:${INK};">${unit ? `${v} ${unit}` : `${v} / ${max}`}</b></span></div>
              <div style="height:24px;margin-top:10px;border:3px solid ${INK};border-radius:12px;overflow:hidden;"><div style="width:${(v / max) * 100}%;height:100%;background:${v / max > 0.75 ? AMBER : "var(--accent-soft)"};border-right:3px solid ${INK};"></div></div>
            </div>`).join("")}`)}
        <div class="abs" style="left:1110px;top:150px;width:300px;height:300px;">
          <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:230px;font-weight:800;line-height:1;color:${AMBER};-webkit-text-stroke:4px ${INK};">∞</div>
          ${line(20, 280, 280, 20, { color: BAD, width: 10 })}
        </div>
        ${card({ x: 1100, y: 500, w: 320, rot: 3, pad: "20px 24px" }, `<div style="font-size:22px;font-weight:700;line-height:1.35;">Tidak habis, tapi tetap perlu batas.</div>`)}`,
    };
  },

  // Transfer manual penuh pesan konfirmasi vs pembayaran otomatis lunas.
  "menerima-pembayaran-online-usaha-kecil": () => {
    const bubble = (t, right, y) => `<div style="margin-top:${y}px;display:flex;justify-content:${right ? "flex-end" : "flex-start"};"><div style="max-width:78%;padding:12px 16px;border:2.5px solid ${INK};border-radius:18px;background:${right ? "#dcfce7" : "#fff"};font-size:17px;line-height:1.35;">${t}</div></div>`;
    return {
      theme,
      body: `
        ${card({ x: 140, y: 110, w: 560, h: 680, pad: "30px 32px", rot: -2 }, `
          ${label("SEBELUM · TRANSFER MANUAL")}
          ${bubble("Kak sudah transfer ya, cek dulu", false, 18)}
          ${bubble("Atas nama siapa kak?", true, 12)}
          ${bubble("Sari. Ini foto buktinya", false, 12)}
          ${bubble("Belum masuk kak, sebentar saya cek mutasi…", true, 12)}
          ${bubble("Kak??", false, 12)}
          ${bubble("Sudah masuk, maaf lama", true, 12)}
          <div style="position:absolute;left:32px;bottom:26px;font-size:20px;font-weight:700;color:${BAD};">± 25 menit per pesanan</div>`)}
        ${arrow(720, 440, 820, 440, { bend: -0.3 })}
        ${card({ x: 850, y: 170, w: 560, pad: "34px 38px", rot: 2, shadow: GOOD }, `
          ${label("SESUDAH · OTOMATIS")}
          <div style="width:96px;height:96px;border-radius:50%;background:${GOOD};border:3px solid ${INK};margin:20px auto 0;display:flex;align-items:center;justify-content:center;">
            <svg width="50" height="50" viewBox="0 0 26 26"><path d="M6 13.5l4.5 4.5L20 8" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
          <div style="font-size:36px;font-weight:800;text-align:center;margin-top:14px;">Lunas</div>
          <div style="font-size:19px;color:${MUTED};text-align:center;">Pesanan #1042 · Rp146.000</div>
          <div style="border-top:3px dashed ${INK};margin:22px 0 16px;"></div>
          <div style="display:flex;justify-content:space-between;font-size:20px;"><span>Terkonfirmasi</span><b>2 detik</b></div>
          <div style="display:flex;justify-content:space-between;font-size:20px;margin-top:8px;"><span>Metode</span><b>Virtual account</b></div>`)}`,
    };
  },

  "link-pendek-umkm-kuliner": (a, h) => SCENES.UMKM(a, h),

  // Katalog yang selalu terbaru di ponsel vs tumpukan gambar katalog usang.
  "katalog-produk-tanpa-website": () => {
    const prods = [["Kemeja batik", "189.000", "#b45309"], ["Hijab voal", "75.000", "#16a34a"], ["Tas anyaman", "120.000", "#d97706"], ["Dompet kulit", "95.000", "#7c3aed"]];
    return {
      theme,
      body: `
        ${["katalog-v1.jpg", "katalog-v2-revisi.jpg", "katalog-v3-final-FIX.jpg"].map((f, i) => card({ x: 150 + i * 30, y: 170 + i * 60, w: 440, h: 300, rot: -6 + i * 4, pad: "24px 26px", radius: 12 }, `
          <div style="height:180px;border:2.5px dashed #94a3b8;border-radius:10px;"></div>
          <div class="mono" style="font-size:18px;margin-top:16px;color:${MUTED};">${f}</div>`)).join("")}
        <div class="abs" style="left:170px;top:640px;font-size:21px;font-weight:700;color:${BAD};">harus dikirim ulang tiap ada perubahan</div>
        ${phone({ x: 900, y: 80, h: 730, rot: 3 }, `
          <div style="padding:58px 20px 0;">
            <div style="font-size:22px;font-weight:800;">Batik Sekar</div>
            <div class="mono" style="font-size:14px;color:${MUTED};">singkat.in/s/batiksekar</div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:16px;">
              ${prods.map(([n, p, c]) => `<div style="border:2.5px solid ${INK};border-radius:14px;overflow:hidden;">
                <div style="height:110px;background:${c};border-bottom:2.5px solid ${INK};"></div>
                <div style="padding:8px 10px;"><div style="font-size:14px;font-weight:600;">${n}</div><div style="font-size:15px;font-weight:800;">Rp${p}</div></div></div>`).join("")}
            </div>
            <div style="margin-top:12px;font-size:14px;color:${GOOD};font-weight:700;">● Diperbarui 2 jam lalu</div>
          </div>`)}`,
    };
  },

  // Jalur produk digital: postingan → tautan → bayar → unduh.
  "menjual-produk-digital-lewat-link": () => {
    const nodes = [["Postingan", "“E-book 40 resep, link di bio”"], ["singkat.in/ebook", "halaman produk"], ["Bayar", "Rp35.000"], ["Unduh", "otomatis terkirim"]];
    return {
      theme,
      body: `
        ${nodes.map(([t, s], i) => `
          ${card({ x: 120 + i * 350, y: 300 + (i % 2 ? 60 : 0), w: 290, h: 220, pad: "26px 26px", rot: i % 2 ? 2 : -2, bg: i === 3 ? AMBER : "#fff" }, `
            <div style="font-size:16px;font-weight:700;letter-spacing:2px;color:${i === 3 ? "#fff" : MUTED};">LANGKAH ${i + 1}</div>
            <div class="${i === 1 ? "mono" : ""}" style="font-size:${i === 1 ? 24 : 32}px;font-weight:800;margin-top:10px;${i === 3 ? "color:#fff;" : ""}">${t}</div>
            <div style="font-size:19px;margin-top:8px;line-height:1.35;color:${i === 3 ? "#fff" : MUTED};">${s}</div>`)}
          ${i < 3 ? arrow(415 + i * 350, 420 + (i % 2 ? 60 : 0), 465 + i * 350, 420 + (i % 2 ? 0 : 60), { bend: 0 }) : ""}`).join("")}
        ${at({ x: 130, y: 140 }, `<div style="font-size:42px;font-weight:800;">Tanpa gudang. Tanpa ongkir.</div><div style="font-size:22px;color:${MUTED};margin-top:4px;">Cukup jalur yang jelas dari perhatian ke pembayaran.</div>`)}`,
    };
  },

  // Satu tautan sebagai pusat semua kebutuhan toko.
  "digitalisasi-umkm-dari-satu-link": () => {
    const spokes = ["Katalog", "Pesan via WA", "Lokasi", "Pembayaran", "Ulasan", "Formulir pesanan"];
    const cx = 760, cy = 440, rx = 520, ry = 290;
    return {
      theme,
      body: `
        ${spokes.map((t, i) => {
          const ang = (-90 + i * 60) * Math.PI / 180;
          const x = cx + rx * Math.cos(ang), y = cy + ry * Math.sin(ang);
          return `${line(cx, cy, x, y, { width: 3, dashed: true })}
            ${card({ x: x - 130, y: y - 38, w: 260, pad: "18px 20px", radius: 18, rot: (i % 2 ? 2 : -2) }, `<div style="text-align:center;font-size:23px;font-weight:700;">${t}</div>`)}`;
        }).join("")}
        ${card({ x: cx - 230, y: cy - 70, w: 460, pad: "30px 30px", radius: 999, bg: AMBER }, `<div class="mono" style="text-align:center;font-size:32px;font-weight:800;color:#fff;">singkat.in/tokobunda</div>`)}`,
    };
  },
};

export default scenes;
