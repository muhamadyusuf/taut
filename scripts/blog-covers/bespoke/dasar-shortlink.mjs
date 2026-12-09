import {
  INK, MUTED, BAD, THEMES, card, at, label, browser, sticky, badge, arrow, line, ICON, fmt,
} from "../kit.mjs";
import { SCENES } from "../scenes.mjs";

const theme = THEMES["Dasar Shortlink"];

const scenes = {
  // Uji klik A/B: link panjang vs shortlink, dengan catatan bahwa konteks menentukan.
  "shortlink-vs-link-panjang": () => {
    const side = (x, rot, tag, link, clicks, ctr, win) => card({ x, y: 120, w: 560, h: 470, rot, pad: "34px 38px" }, `
      ${label(tag)}
      <div style="height:132px;margin-top:16px;">${link}</div>
      <div style="border-top:3px dashed ${INK};margin:10px 0 22px;"></div>
      <div style="display:flex;align-items:baseline;gap:14px;">
        <span style="font-size:72px;font-weight:800;letter-spacing:-2px;">${fmt(clicks)}</span>
        <span style="font-size:22px;font-weight:600;color:${MUTED};">klik</span>
      </div>
      <div style="font-size:20px;color:${MUTED};margin-top:2px;">CTR ${ctr}</div>
      <div style="height:22px;margin-top:20px;border:3px solid ${INK};border-radius:12px;overflow:hidden;background:#fff;">
        <div style="width:${Math.round((clicks / 560) * 100)}%;height:100%;background:${win ? "var(--accent)" : "var(--accent-soft)"};border-right:3px solid ${INK};"></div>
      </div>`);
    return {
      theme,
      body: `
        ${side(150, -2, "VERSI A · LINK PANJANG",
          `<div class="mono" style="font-size:20px;line-height:1.55;color:${MUTED};word-break:break-all;">https://www.tokobunda.co.id/katalog/kue-kering/nastar-premium?utm_source=ig&amp;utm_medium=story</div>`,
          412, "3,1%", false)}
        ${side(830, 2, "VERSI B · SHORTLINK",
          `<div style="font-size:46px;font-weight:700;letter-spacing:-1px;margin-top:22px;">singkat.in/<span style="color:var(--accent)">nastar</span></div>`,
          538, "4,0%", true)}
        ${badge({ x: 694, y: 270 }, "VS", "", { bg: INK, size: 130 })}
        ${sticky({ x: 200, y: 640, w: 470, rot: -3, pad: "24px 28px" }, `
          <div style="font-size:16px;font-weight:700;letter-spacing:2px;">CATATAN</div>
          <div style="font-size:21px;line-height:1.4;margin-top:6px;">Di email resmi, link panjang yang terbaca jelas kadang justru lebih dipercaya.</div>`)}`,
    };
  },

  // Enam pertanyaan sebelum memilih layanan, di papan klip.
  "memilih-layanan-shortlink-aman": () => {
    const qs = [
      ["Semua tautan memakai HTTPS?", true], ["Ada halaman pratinjau tujuan?", true],
      ["Tujuan bisa diganti tanpa ganti URL?", true], ["Data klik bisa diekspor?", true],
      ["Ada jalur lapor penyalahgunaan?", true], ["Mendukung domain sendiri?", false],
    ];
    return {
      theme,
      body: `
        ${card({ x: 300, y: 110, w: 680, h: 640, rot: -2, pad: "70px 50px 40px", bg: "#fff" }, `
          <div style="font-size:36px;font-weight:700;">Sebelum memilih layanan</div>
          <div style="font-size:19px;color:${MUTED};margin-top:2px;">6 pertanyaan untuk tim Anda</div>
          ${qs.map(([q, ok]) => `
            <div style="display:flex;align-items:center;gap:18px;margin-top:24px;">
              ${ICON.box(ok)}<span style="font-size:24px;font-weight:500;${ok ? "" : `color:${MUTED};`}">${q}</span>
            </div>`).join("")}`)}
        <div class="abs" style="left:520px;top:80px;width:240px;height:70px;border-radius:18px;background:#cbd5e1;border:3px solid ${INK};transform:rotate(-2deg);"></div>
        <div class="abs" style="left:590px;top:62px;width:100px;height:40px;border-radius:20px 20px 0 0;background:#fff;border:3px solid ${INK};border-bottom:none;transform:rotate(-2deg);"></div>
        ${badge({ x: 1080, y: 170, rot: 8 }, "5/6", "terpenuhi", { size: 240 })}
        ${card({ x: 1060, y: 470, w: 330, rot: -4, pad: "22px 26px" }, `
          ${label("BELUM ADA")}
          <div style="font-size:22px;font-weight:700;margin-top:4px;line-height:1.35;">Domain sendiri — tanyakan sebelum tanda tangan.</div>`)}`,
    };
  },

  // Masa hidup tautan: dicetak hari ini, masih diklik bertahun-tahun kemudian.
  "berapa-lama-shortlink-bertahan": () => {
    const years = [2025, 2026, 2027, 2028, 2029];
    const x0 = 180, step = 290, ty = 560;
    const clicks = [null, 214, 96, 37, null];
    return {
      theme,
      body: `
        ${at({ x: 420, y: 110 }, `${label("MASA HIDUP SEBUAH TAUTAN")}<div style="font-size:40px;font-weight:700;margin-top:4px;">Dicetak sekali, diklik bertahun-tahun</div>`)}
        <div class="abs" style="left:${x0}px;top:${ty}px;width:${step * 4}px;height:6px;background:${INK};border-radius:3px;"></div>
        ${years.map((yr, i) => `
          <div class="abs" style="left:${x0 + i * step - 14}px;top:${ty - 11}px;width:28px;height:28px;border-radius:50%;background:${i === 0 ? "var(--accent)" : "#fff"};border:3px solid ${INK};"></div>
          <div class="abs" style="left:${x0 + i * step - 40}px;top:${ty + 30}px;width:80px;text-align:center;font-size:22px;font-weight:700;">${yr}</div>
          ${clicks[i] ? card({ x: x0 + i * step - 95, y: ty - 150, w: 190, pad: "14px 16px", radius: 18, rot: i % 2 ? 3 : -3 }, `
            <div style="font-size:30px;font-weight:800;">${clicks[i]}×</div><div style="font-size:15px;color:${MUTED};">klik per bulan</div>`) : ""}`).join("")}
        ${line(180, 380, 180, 548, { dashed: true })}
        ${card({ x: 90, y: 190, w: 250, h: 190, rot: -6, pad: "20px 22px" }, `
          ${label("BROSUR", "font-size:13px;")}
          <div style="font-size:22px;font-weight:700;margin-top:4px;line-height:1.25;">Pameran UMKM Kota</div>
          <div class="mono" style="font-size:17px;margin-top:26px;color:var(--accent);font-weight:700;">singkat.in/pameran</div>`)}
        ${card({ x: x0 + 4 * step - 150, y: ty - 210, w: 300, pad: "18px 22px", rot: 4, shadow: BAD }, `
          ${label("2029")}
          <div style="font-size:22px;font-weight:700;margin-top:4px;line-height:1.3;">Tujuan lama sudah dihapus?</div>
          <div style="font-size:18px;color:${MUTED};margin-top:4px;">Arahkan ulang, jangan biarkan 404.</div>`)}`,
    };
  },

  // Halaman hasil pencarian: shortlink tidak mengganggu peringkat halaman tujuan.
  "apakah-shortlink-merusak-seo": () => {
    const result = (site, title, hi) => `
      <div style="margin-top:28px;${hi ? "padding:18px 22px;margin-left:-22px;margin-right:-22px;border:3px solid " + INK + ";border-radius:18px;background:var(--accent-soft);" : ""}">
        <div class="mono" style="font-size:16px;color:${MUTED};">${site}</div>
        <div style="font-size:26px;font-weight:700;color:${hi ? INK : "#1d4ed8"};margin-top:2px;">${title}</div>
        <div style="height:12px;width:92%;background:#e2e8f0;border-radius:6px;margin-top:12px;"></div>
        <div style="height:12px;width:70%;background:#e2e8f0;border-radius:6px;margin-top:9px;"></div>
      </div>`;
    return {
      theme,
      body: `
        ${browser({ x: 150, y: 90, w: 900, inPad: "30px 44px 40px" }, "cari?q=nastar+premium", `
          <div style="display:flex;align-items:center;gap:16px;height:72px;padding:0 26px;border:3px solid ${INK};border-radius:999px;">
            ${ICON.search()}<span style="font-size:26px;">nastar premium</span>
          </div>
          ${result("tokobunda.co.id › katalog", "Nastar Premium — Toko Kue Bunda", true)}
          ${result("resepnusantara.id › kue", "Resep Nastar Lembut Anti Gagal", false)}`)}
        ${badge({ x: 1120, y: 110, rot: 8 }, "#1", "tetap di posisi", { size: 220 })}
        ${card({ x: 1090, y: 410, w: 360, rot: -3, pad: "24px 28px" }, `
          ${label("KENAPA AMAN")}
          <div style="font-size:21px;font-weight:600;line-height:1.4;margin-top:6px;">Yang diindeks adalah halaman tujuan, bukan <span class="mono">singkat.in/nastar</span>.</div>`)}`,
    };
  },

  // Dua alur redirect dengan kode status masing-masing.
  "redirect-301-vs-302": () => {
    const node = (x, y, text, mono = false) => card({ x, y, w: 260, pad: "20px 18px", radius: 18 },
      `<div class="${mono ? "mono" : ""}" style="text-align:center;font-size:${mono ? 20 : 22}px;font-weight:700;">${text}</div>`);
    const row = (y, code, name, note, color) => `
      ${node(150, y, "Pengunjung")}
      ${node(600, y, "singkat.in/promo", true)}
      ${node(1050, y, "tokobunda.co.id", true)}
      ${line(410, y + 36, 600, y + 36, { width: 4 })}
      ${line(860, y + 36, 1050, y + 36, { width: 4 })}
      <div class="abs" style="left:870px;top:${y - 40}px;padding:6px 16px;border:3px solid ${INK};border-radius:999px;background:${color};color:#fff;font-weight:800;font-size:24px;">${code}</div>
      <div class="abs" style="left:600px;top:${y + 100}px;width:710px;font-size:21px;"><b>${name}.</b> <span style="color:${MUTED};">${note}</span></div>`;
    return {
      theme,
      body: `
        ${at({ x: 150, y: 70 }, label("DUA CARA MENGALIHKAN"))}
        ${row(150, "301", "Permanen", "Mesin pencari memindahkan nilai ke alamat tujuan.", "var(--accent)")}
        <div class="abs" style="left:150px;top:400px;width:1160px;border-top:3px dashed ${INK};"></div>
        ${row(470, "302", "Sementara", "Alamat lama tetap dianggap yang utama.", INK)}`,
    };
  },

  // URL dibedah menjadi protokol, domain, dan slug.
  "anatomi-shortlink": () => {
    const seg = (text, color, under) => `<span style="color:${color};border-bottom:10px solid ${under};padding-bottom:4px;">${text}</span>`;
    const tag = (x, y, title, sub, rot) => card({ x, y, w: 300, pad: "18px 22px", radius: 18, rot }, `
      <div style="font-size:24px;font-weight:800;">${title}</div><div style="font-size:18px;color:${MUTED};margin-top:2px;line-height:1.35;">${sub}</div>`);
    return {
      theme,
      body: `
        ${card({ x: 190, y: 330, w: 1220, h: 190, rot: -1, pad: "52px 56px" }, `
          <div style="font-size:72px;font-weight:700;letter-spacing:-1.5px;white-space:nowrap;">${seg("https://", MUTED, "#cbd5e1")}${seg("singkat.in", INK, "var(--accent-soft)")}<span style="color:${MUTED}">/</span>${seg("promo-mei", "var(--accent)", "var(--accent)")}</div>`)}
        ${tag(150, 90, "Protokol", "Jalur aman antara browser dan server.", -3)}
        ${line(300, 210, 300, 360, { dashed: true })}
        ${tag(560, 610, "Domain", "Milik siapa tautan ini — yang dilihat orang pertama kali.", 2)}
        ${line(720, 500, 720, 610, { dashed: true })}
        ${tag(1010, 90, "Slug", "Bagian yang Anda pilih sendiri. Buat terbaca.", 3)}
        ${line(1180, 215, 1180, 360, { dashed: true })}`,
    };
  },

  // Angka 7 besar dan kartu-kartu kesalahan.
  "kesalahan-umum-memakai-shortlink": () => {
    const items = ["Slug tidak konsisten", "Tidak diuji sebelum disebar", "Satu link untuk semua kanal", "Tujuan diganti tanpa catatan"];
    return {
      theme,
      body: `
        ${card({ x: 150, y: 120, w: 420, h: 600, rot: -3, bg: "var(--accent)" }, `
          <div style="position:absolute;left:0;right:0;top:40px;text-align:center;color:#fff;font-size:460px;font-weight:800;line-height:1;">7</div>
          <div style="position:absolute;left:0;right:0;bottom:44px;text-align:center;color:#fff;font-size:26px;font-weight:700;">kesalahan umum</div>`)}
        ${items.map((t, i) => card({ x: 660 + (i % 2) * 24, y: 110 + i * 150, w: 640, rot: i % 2 ? 1.5 : -1.5, pad: "26px 30px", radius: 20 }, `
          <div style="display:flex;align-items:center;gap:20px;">
            ${ICON.cross(BAD, 40)}
            <span style="font-size:30px;font-weight:700;">${t}</span>
          </div>`)).join("")}
        ${at({ x: 690, y: 718 }, `<span class="pill" style="font-size:20px;">+3 lainnya di artikel</span>`)}`,
    };
  },

  // Dua kartu harga sesuai katalog paket di convex/plans.ts.
  "link-pendek-gratis-vs-berbayar": () => {
    const feat = (ok, t) => `<div style="display:flex;align-items:center;gap:14px;margin-top:16px;font-size:22px;${ok ? "" : `color:${MUTED};`}">${ok ? ICON.check() : ICON.cross("#94a3b8")}<span>${t}</span></div>`;
    return {
      theme,
      body: `
        ${card({ x: 200, y: 150, w: 520, h: 600, rot: -2, pad: "40px 44px" }, `
          ${label("PAKET")}<div style="font-size:40px;font-weight:700;">Gratis</div>
          <div style="font-size:58px;font-weight:800;margin-top:10px;">Rp0</div>
          <div style="border-top:3px dashed ${INK};margin:20px 0 6px;"></div>
          ${feat(true, "Link pendek tanpa batas")}${feat(true, "1 halaman bio")}${feat(true, "QR code dasar")}
          ${feat(false, "Subdomain sendiri")}${feat(false, "Link berkata sandi")}`)}
        ${card({ x: 800, y: 90, w: 560, h: 680, rot: 2, pad: "0", style: "overflow:hidden;" }, `
          <div style="background:var(--accent);color:#fff;border-bottom:3px solid ${INK};padding:16px 44px;font-size:18px;font-weight:700;letter-spacing:2px;">PALING PAS UNTUK USAHA</div>
          <div style="padding:30px 44px;">
            ${label("PAKET")}<div style="font-size:40px;font-weight:700;">Pro</div>
            <div style="font-size:58px;font-weight:800;margin-top:10px;">Rp29.000<span style="font-size:22px;font-weight:600;color:${MUTED};"> /bulan</span></div>
            <div style="border-top:3px dashed ${INK};margin:20px 0 6px;"></div>
            ${feat(true, "Link pendek tanpa batas")}${feat(true, "5 halaman bio")}${feat(true, "QR code bermerek")}
            ${feat(true, "1 subdomain sendiri")}${feat(true, "Link berkata sandi")}
          </div>`)}`,
    };
  },

  // Tiga langkah dengan stopwatch 30 detik.
  "cara-memperpendek-link-gratis": () => {
    const step = (x, rot, n, title, inner) => card({ x, y: 320, w: 380, h: 250, rot, pad: "28px 30px" }, `
      <div style="display:flex;align-items:center;gap:14px;">
        <span style="width:48px;height:48px;border-radius:50%;background:var(--accent);color:#fff;border:3px solid ${INK};display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:800;">${n}</span>
        <span style="font-size:26px;font-weight:700;">${title}</span>
      </div><div style="margin-top:34px;">${inner}</div>`);
    return {
      theme,
      body: `
        ${at({ x: 150, y: 110 }, `${label("PANDUAN PEMULA")}<div style="font-size:44px;font-weight:700;margin-top:4px;">Tiga langkah, setengah menit</div>`)}
        ${step(130, -2, 1, "Tempel", `<div class="mono" style="height:70px;border:3px solid ${INK};border-radius:16px;padding:0 18px;display:flex;align-items:center;font-size:18px;color:${MUTED};overflow:hidden;white-space:nowrap;">https://docs.google.com/for…</div>`)}
        ${step(610, 1.5, 2, "Pendekkan", `<div style="height:76px;border:3px solid ${INK};border-radius:16px;background:var(--accent);color:#fff;display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:700;box-shadow:6px 6px 0 ${INK};">Pendekkan</div>`)}
        ${step(1090, -1.5, 3, "Salin", `<div style="height:70px;border:3px solid ${INK};border-radius:16px;padding:0 18px;display:flex;align-items:center;justify-content:space-between;"><span class="mono" style="font-size:22px;font-weight:700;">singkat.in/daftar</span>${ICON.copy()}</div>`)}
        ${arrow(515, 445, 605, 445, { bend: -0.4 })}
        ${arrow(995, 445, 1085, 445, { bend: 0.4 })}
        <div class="abs" style="left:1180px;top:50px;width:190px;height:190px;border-radius:50%;background:#fff;border:3px solid ${INK};box-shadow:10px 10px 0 ${INK};transform:rotate(6deg);">
          <div style="position:absolute;left:50%;top:-24px;width:40px;height:26px;margin-left:-20px;background:${INK};border-radius:6px;"></div>
          <svg width="184" height="184" viewBox="0 0 184 184" style="position:absolute;left:0;top:0;">
            <path d="M92 92 L92 22 A70 70 0 0 1 92 162 Z" fill="var(--accent-soft)" stroke="${INK}" stroke-width="3"/>
            <line x1="92" y1="92" x2="92" y2="162" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
          </svg>
        </div>
        <div class="abs" style="left:1360px;top:200px;width:140px;text-align:center;font-size:34px;font-weight:800;">0:30</div>`,
    };
  },

  // Sampul aslinya (sebelum/sesudah) tetap dipakai untuk artikel pengantar.
  "apa-itu-url-shortener": (a, h) => SCENES["Dasar Shortlink"](a, h),
};

export default scenes;
