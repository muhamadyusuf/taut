import {
  INK, MUTED, BRAND, GOOD, BAD, THEMES, card, at, label, badge, arrow, line, ICON, fmt,
} from "../kit.mjs";
import { SCENES } from "../scenes.mjs";

const theme = THEMES["QR Code"];
const url = (slug) => `https://singkat.in/blog/${slug}`;

const scenes = {
  // Lembar proof cetak dengan tanda potong + daftar periksa.
  "checklist-qr-code-media-cetak": (a, { qrSvg }) => {
    const crop = (x, y, dx, dy) => `${line(x, y, x + dx * 40, y, { width: 3 })}${line(x, y, x, y + dy * 40, { width: 3 })}`;
    const checks = ["Uji pindai di 3 ponsel", "Kontras tinta cukup", "Lebar minimal 2 cm", "Tepi kosong di sekeliling", "Tautan sudah aktif"];
    return {
      theme,
      body: `
        ${crop(160, 90, 1, 1)}${crop(760, 90, -1, 1)}${crop(160, 800, 1, -1)}${crop(760, 800, -1, -1)}
        ${card({ x: 200, y: 130, w: 520, h: 630, pad: "38px 40px", radius: 6 }, `
          ${label("PROOF CETAK · BROSUR A5")}
          <div style="font-size:34px;font-weight:700;margin-top:6px;">Bazar Ramadan</div>
          <div style="font-size:19px;color:${MUTED};">Lapangan Merdeka · 12–14 April</div>
          <div style="display:flex;justify-content:center;margin-top:40px;"><div style="padding:22px;border:3px dashed ${INK};">${qrSvg(url(a.slug), 260)}</div></div>`)}
        ${card({ x: 850, y: 150, w: 560, rot: 2, pad: "34px 38px" }, `
          <div style="font-size:30px;font-weight:700;">Sebelum naik cetak</div>
          ${checks.map((c) => `<div style="display:flex;align-items:center;gap:16px;margin-top:20px;font-size:23px;">${ICON.box(true)}<span>${c}</span></div>`).join("")}`)}
        ${badge({ x: 1250, y: 560, rot: -8 }, "15", "menit cek", { size: 180 })}`,
    };
  },

  // Logo di tengah QR: batas area yang boleh tertutup.
  "menambahkan-logo-ke-qr-code": (a, { qrSvg }) => ({
    theme,
    body: `
      ${card({ x: 190, y: 110, w: 640, h: 640, pad: "50px", rot: -2 }, `
        <div style="position:relative;width:540px;height:540px;">
          ${qrSvg(url(a.slug), 540, INK, "#fff", "H")}
          <div style="position:absolute;left:50%;top:50%;width:150px;height:150px;margin:-75px 0 0 -75px;background:#fff;border-radius:28px;border:3px solid ${INK};
            display:flex;align-items:center;justify-content:center;">
            <div style="width:96px;height:96px;border-radius:24px;background:${BRAND};border:3px solid ${INK};color:#fff;font-size:44px;font-weight:800;display:flex;align-items:center;justify-content:center;">K</div>
          </div>
          <div style="position:absolute;left:50%;top:50%;width:250px;height:250px;margin:-125px 0 0 -125px;border:4px dashed ${BAD};border-radius:20px;"></div>
        </div>`)}
      ${card({ x: 930, y: 130, w: 480, rot: 2, pad: "30px 34px" }, `
        ${label("KOREKSI GALAT LEVEL H")}
        <div style="font-size:30px;font-weight:700;margin-top:6px;line-height:1.25;">Sampai ±30% modul boleh rusak</div>
        <div style="font-size:19px;color:${MUTED};margin-top:8px;">Garis merah: batas aman area logo.</div>`)}
      ${card({ x: 960, y: 430, w: 440, rot: -2, pad: "26px 30px" }, `
        <div style="display:flex;align-items:center;gap:16px;font-size:24px;">${ICON.check()}<span><b>18%</b> lebar QR — terbaca</span></div>
        <div style="display:flex;align-items:center;gap:16px;font-size:24px;margin-top:16px;">${ICON.cross()}<span><b>35%</b> lebar QR — gagal</span></div>`)}`,
  }),

  // Kartu peserta bertali + tablet petugas yang mencatat kehadiran.
  "qr-code-presensi-acara": (a, { qrSvg }) => ({
    theme,
    body: `
      <div class="abs" style="left:395px;top:0;width:34px;height:190px;background:${BRAND};border:3px solid ${INK};border-top:none;"></div>
      <div class="abs" style="left:385px;top:170px;width:54px;height:40px;border-radius:10px;background:#cbd5e1;border:3px solid ${INK};"></div>
      ${card({ x: 220, y: 200, w: 380, h: 600, rot: -4, pad: "0", style: "overflow:hidden;" }, `
        <div style="height:120px;background:${BRAND};border-bottom:3px solid ${INK};color:#fff;padding:24px 30px;">
          <div style="font-size:15px;font-weight:700;letter-spacing:2px;opacity:.9;">SEMINAR NASIONAL</div>
          <div style="font-size:24px;font-weight:700;margin-top:4px;line-height:1.2;">Literasi Digital 2025</div>
        </div>
        <div style="padding:26px 30px;text-align:center;">
          <div style="font-size:30px;font-weight:700;">Peserta</div>
          <div style="font-size:18px;color:${MUTED};">No. 0148 · Sesi pagi</div>
          <div style="display:flex;justify-content:center;margin-top:24px;">${qrSvg(url(a.slug), 220)}</div>
        </div>`)}
      ${card({ x: 760, y: 170, w: 600, h: 430, rot: 3, pad: "0", radius: 34, bg: INK, style: "padding:18px;" }, `
        <div style="width:100%;height:100%;border-radius:20px;background:#fff;padding:28px 32px;">
          ${label("MEJA PRESENSI · PINTU A")}
          <div style="display:flex;align-items:baseline;gap:12px;margin-top:10px;"><span style="font-size:76px;font-weight:800;">248</span><span style="font-size:26px;color:${MUTED};font-weight:600;">/ 300 hadir</span></div>
          <div style="height:22px;border:3px solid ${INK};border-radius:12px;overflow:hidden;margin-top:12px;"><div style="width:83%;height:100%;background:${GOOD};border-right:3px solid ${INK};"></div></div>
          <div style="display:flex;align-items:center;gap:14px;margin-top:26px;font-size:22px;">${ICON.check()}<span>Terakhir: No. 0148 — 08.42</span></div>
        </div>`)}
      ${card({ x: 820, y: 660, w: 380, rot: -2, pad: "18px 24px", radius: 18 }, `<div style="font-size:22px;font-weight:700;">Antrean rata-rata: 40 detik</div>`)}`,
  }),

  // Kotak produk isometrik dengan QR di sisi samping.
  "qr-code-kemasan-produk": (a, { qrSvg }) => ({
    theme,
    body: `
      <div class="abs" style="left:250px;top:180px;width:380px;height:520px;background:#b45309;border:3px solid ${INK};padding:40px 34px;color:#fff;">
        <div style="font-size:16px;font-weight:700;letter-spacing:3px;opacity:.85;">KOPI BUBUK</div>
        <div style="font-size:46px;font-weight:800;line-height:1.08;margin-top:10px;">Robusta Temanggung</div>
        <div style="position:absolute;left:34px;bottom:40px;font-size:24px;font-weight:700;">200 g</div>
      </div>
      <div class="abs" style="left:630px;top:180px;width:240px;height:520px;background:#d97706;border:3px solid ${INK};border-left:none;
        transform-origin:left top;transform:skewY(-30deg);display:flex;align-items:center;justify-content:center;">
        <div style="background:#fff;padding:14px;border:3px solid ${INK};border-radius:10px;">${qrSvg(url(a.slug), 150)}</div>
      </div>
      <div class="abs" style="left:250px;top:180px;width:380px;height:140px;background:#f59e0b;border:3px solid ${INK};
        transform-origin:left bottom;transform:translateY(-140px) skewX(-60deg) scaleY(1);"></div>
      ${card({ x: 1000, y: 150, w: 400, rot: 3, pad: "28px 32px" }, `
        ${label("UMUR KEMASAN")}<div style="font-size:44px;font-weight:800;margin-top:4px;">±2 tahun</div>
        <div style="font-size:20px;color:${MUTED};margin-top:4px;">di rak toko & dapur pembeli</div>`)}
      ${card({ x: 1020, y: 420, w: 380, rot: -2, pad: "28px 32px" }, `
        ${label("PROMO")}<div style="font-size:44px;font-weight:800;margin-top:4px;">tiap bulan</div>
        <div style="font-size:20px;color:${MUTED};margin-top:4px;">tujuan QR ikut diganti, cetakan tetap</div>`)}`,
  }),

  // Tenda meja restoran + ponsel berisi menu yang terbuka.
  "qr-code-menu-restoran": (a, { qrSvg, escapeHtml }) => {
    const menu = [["Nasi goreng kampung", "25.000"], ["Mie ayam bakso", "22.000"], ["Es teh manis", "6.000"], ["Pisang goreng", "12.000"]];
    return {
      theme,
      body: `
        <div class="abs" style="left:170px;top:120px;width:520px;height:620px;background:#fff;border:3px solid ${INK};box-shadow:10px 10px 0 ${INK};
          clip-path:polygon(8% 0,92% 0,100% 100%,0 100%);"></div>
        <div class="abs" style="left:170px;top:120px;width:520px;height:620px;padding:60px 80px;text-align:center;">
          <div style="font-size:18px;font-weight:700;letter-spacing:3px;color:${MUTED};">MEJA 07</div>
          <div style="font-size:52px;font-weight:800;margin-top:4px;">Menu</div>
          <div style="display:flex;justify-content:center;margin-top:26px;">${qrSvg(url(a.slug), 250)}</div>
          <div style="font-size:21px;margin-top:22px;font-weight:600;">Pindai, pesan, bayar di kasir</div>
        </div>
        <div class="abs" style="left:150px;top:740px;width:560px;height:14px;background:${INK};border-radius:7px;"></div>
        <div class="abs" style="left:880px;top:90px;width:380px;height:700px;border-radius:56px;background:${INK};border:3px solid ${INK};box-shadow:12px 12px 0 ${BRAND};transform:rotate(5deg);padding:15px;">
          <div style="width:100%;height:100%;border-radius:42px;background:#fff;padding:60px 28px 0;">
            <div style="font-size:28px;font-weight:800;">Warung Bu Sri</div>
            <div style="font-size:17px;color:${MUTED};">Meja 07 · buka sampai 21.00</div>
            ${menu.map(([n, p], i) => `
              <div style="display:flex;justify-content:space-between;align-items:center;margin-top:${i ? 12 : 26}px;padding:16px 18px;border:2.5px solid ${INK};border-radius:16px;${i === 0 ? "background:var(--accent-soft);" : ""}">
                <span style="font-size:19px;font-weight:600;">${escapeHtml(n)}</span><span class="mono" style="font-size:17px;font-weight:700;">${p}</span>
              </div>`).join("")}
            <div style="margin-top:22px;height:58px;border-radius:16px;background:${BRAND};color:#fff;border:3px solid ${INK};display:flex;align-items:center;justify-content:center;font-weight:700;font-size:20px;">Pesan 2 item</div>
          </div>
        </div>`,
    };
  },

  // Peta sederhana: poster di tiga lokasi, jumlah pindai per lokasi.
  "melacak-pemindaian-qr-code": () => {
    const spots = [
      { x: 260, y: 300, name: "Stasiun", n: 412, slug: "poster-stasiun" },
      { x: 640, y: 520, name: "Kampus", n: 1086, slug: "poster-kampus" },
      { x: 980, y: 250, name: "Mal", n: 233, slug: "poster-mal" },
    ];
    const max = Math.max(...spots.map((s) => s.n));
    return {
      theme,
      body: `
        <svg class="abs" style="left:120px;top:110px" width="1060" height="640" fill="none">
          <path d="M40 520 C 260 420, 380 600, 620 470 S 900 220, 1040 120" stroke="#d6cfbd" stroke-width="44" stroke-linecap="round"/>
          <path d="M120 40 C 220 260, 420 300, 560 640" stroke="#d6cfbd" stroke-width="30" stroke-linecap="round"/>
        </svg>
        ${spots.map((s) => `
          <div class="abs" style="left:${s.x}px;top:${s.y}px;">
            <svg width="70" height="90" viewBox="0 0 70 90" fill="none"><path d="M35 86C35 86 6 52 6 33a29 29 0 0 1 58 0c0 19-29 53-29 53z" fill="${s.n === max ? BRAND : "#fff"}" stroke="${INK}" stroke-width="4"/><circle cx="35" cy="33" r="11" fill="#fff" stroke="${INK}" stroke-width="4"/></svg>
          </div>
          ${card({ x: s.x + 80, y: s.y - 10, w: 250, pad: "16px 20px", radius: 18 }, `
            <div style="font-size:22px;font-weight:700;">${s.name}</div>
            <div class="mono" style="font-size:15px;color:${MUTED};">singkat.in/${s.slug}</div>
            <div style="font-size:30px;font-weight:800;margin-top:6px;">${fmt(s.n)} <span style="font-size:17px;font-weight:600;color:${MUTED};">pindai</span></div>`)}`).join("")}
        ${card({ x: 1170, y: 470, w: 280, rot: 4, pad: "22px 26px", shadow: BRAND }, `
          ${label("POSTER TERBAIK")}<div style="font-size:30px;font-weight:800;margin-top:4px;">Kampus</div>
          <div style="font-size:18px;color:${MUTED};">2,5× stasiun</div>`)}`,
    };
  },

  // Delapan kesalahan desain, masing-masing pada QR sungguhan.
  "kesalahan-desain-qr-code": (a, { qrSvg }) => {
    const v = url(a.slug);
    const tiles = [
      ["Kontras rendah", qrSvg(v, 150, "#cbd5e1", "#fff")],
      ["Warna terbalik", qrSvg(v, 150, "#fff", INK)],
      ["Terlalu kecil", `<div style="display:flex;align-items:center;justify-content:center;width:150px;height:150px;">${qrSvg(v, 44)}</div>`],
      ["Ditarik/gepeng", `<div style="transform:scaleX(1.35) scaleY(.7);">${qrSvg(v, 150)}</div>`],
      ["Tanpa tepi kosong", `<div style="background:repeating-linear-gradient(45deg,${INK} 0 6px,#fff 6px 12px);padding:0;">${qrSvg(v, 150)}</div>`],
      ["Latar ramai", `<div style="background:repeating-linear-gradient(45deg,#fde68a 0 10px,#fca5a5 10px 20px);padding:10px;">${qrSvg(v, 130, INK, "transparent")}</div>`],
      ["Logo kebesaran", `<div style="position:relative;">${qrSvg(v, 150)}<div style="position:absolute;inset:38px;background:${BRAND};border:3px solid ${INK};border-radius:14px;"></div></div>`],
      ["Buram", `<div style="filter:blur(3px);">${qrSvg(v, 150)}</div>`],
    ];
    return {
      theme,
      body: `
        ${tiles.map(([t, q], i) => card({ x: 130 + (i % 4) * 340, y: 90 + Math.floor(i / 4) * 360, w: 300, h: 320, rot: (i % 3) - 1, pad: "22px", radius: 20 }, `
          <div style="height:210px;display:flex;align-items:center;justify-content:center;overflow:hidden;">${q}</div>
          <div style="display:flex;align-items:center;gap:10px;margin-top:16px;font-size:20px;font-weight:700;">${ICON.cross(BAD, 26)}<span>${t}</span></div>`)).join("")}`,
    };
  },

  // Penggaris: ukuran cetak mengikuti jarak pindai.
  "ukuran-qr-code-ideal": (a, { qrSvg }) => {
    const items = [
      { x: 170, size: 70, name: "Kartu nama", cm: "2 cm", dist: "±20 cm" },
      { x: 470, size: 170, name: "Poster A3", cm: "10 cm", dist: "±1 m" },
      { x: 880, size: 340, name: "Spanduk", cm: "50 cm", dist: "±5 m" },
    ];
    const base = 600;
    return {
      theme,
      body: `
        ${items.map((it) => `
          ${card({ x: it.x, y: base - it.size - 70, w: it.size + 44, pad: "22px", radius: 14 }, qrSvg(url(a.slug), it.size))}
          ${at({ x: it.x, y: base + 70 }, `<div style="font-size:24px;font-weight:700;">${it.name}</div><div style="font-size:19px;color:${MUTED};">dipindai dari ${it.dist}</div>`)}
          <div class="abs" style="left:${it.x}px;top:${base - 34}px;padding:4px 12px;border:2.5px solid ${INK};border-radius:999px;background:${BRAND};color:#fff;font-weight:800;font-size:18px;">${it.cm}</div>`).join("")}
        <div class="abs" style="left:150px;top:${base + 8}px;width:1150px;height:44px;background:#fde68a;border:3px solid ${INK};border-radius:8px;
          background-image:repeating-linear-gradient(90deg,${INK} 0 3px,transparent 3px 23px);background-size:100% 16px;background-repeat:repeat-x;"></div>
        ${card({ x: 1290, y: 110, w: 220, rot: 5, pad: "20px 22px" }, `
          ${label("RUMUS KASAR")}<div style="font-size:26px;font-weight:800;line-height:1.25;margin-top:6px;">jarak ÷ 10 = lebar QR</div>`)}`,
    };
  },

  // QR statis (URL panjang, padat) vs dinamis (shortlink, renggang, tujuan bisa diganti).
  "qr-code-statis-vs-dinamis": (a, { qrSvg }) => {
    const longUrl = "https://www.tokobunda.co.id/katalog/kue-kering/nastar-premium?utm_source=brosur&utm_medium=cetak&utm_campaign=lebaran-2025";
    return {
      theme,
      body: `
        ${card({ x: 150, y: 110, w: 520, pad: "32px 36px", rot: -2 }, `
          ${label("STATIS")}<div style="font-size:30px;font-weight:700;margin-top:4px;">URL ditanam langsung</div>
          <div style="display:flex;justify-content:center;margin-top:22px;">${qrSvg(longUrl, 300)}</div>
          <div style="display:flex;align-items:center;gap:12px;margin-top:20px;font-size:20px;">${ICON.cross()}<span>Tujuan tidak bisa diubah</span></div>`)}
        ${card({ x: 760, y: 110, w: 520, pad: "32px 36px", rot: 2 }, `
          ${label("DINAMIS")}<div style="font-size:30px;font-weight:700;margin-top:4px;">Lewat singkat.in/nastar</div>
          <div style="display:flex;justify-content:center;margin-top:22px;">${qrSvg("https://singkat.in/nastar", 300)}</div>
          <div style="display:flex;align-items:center;gap:12px;margin-top:20px;font-size:20px;">${ICON.check()}<span>Tujuan bisa diganti kapan saja</span></div>`)}
        ${arrow(1290, 300, 1390, 220, { bend: -0.2 })}
        ${arrow(1290, 420, 1390, 500, { bend: 0.2 })}
        ${card({ x: 1330, y: 130, w: 190, pad: "12px 14px", radius: 14, rot: 4 }, `<div style="font-size:17px;font-weight:700;">Katalog lebaran</div>`)}
        ${card({ x: 1330, y: 520, w: 190, pad: "12px 14px", radius: 14, rot: -3 }, `<div style="font-size:17px;font-weight:700;">Promo 17-an</div>`)}`,
    };
  },

  // Sampul kategori aslinya untuk artikel pengantar QR.
  "cara-membuat-qr-code-gratis": (a, h) => SCENES["QR Code"](a, h),
};

export default scenes;
