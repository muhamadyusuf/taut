/**
 * Perkakas gambar bersama untuk sampul per artikel (scripts/blog-covers/bespoke/).
 *
 * Semua elemen memakai bahasa visual yang sama — garis tinta 3px, bayangan
 * offset, warna datar — supaya 100 ilustrasi yang berbeda tetap terasa satu
 * keluarga. Koordinat selalu dalam piksel kanvas 1600×900.
 */

export const INK = "#1f2b3d";
export const MUTED = "#64748b";
export const BRAND = "#0193ff";
export const GOOD = "#16a34a";
export const BAD = "#dc2626";

/** Warna latar & aksen per kategori; adegan per artikel boleh menimpanya. */
export const THEMES = {
  "Dasar Shortlink": { bg: "#e8f4ff", accent: BRAND, accentSoft: "#cfe8ff" },
  "QR Code": { bg: "#f3efe6", accent: INK, accentSoft: "#e4ddcd" },
  Analitik: { bg: "#f2ecfe", accent: "#7c3aed", accentSoft: "#e2d6fc" },
  "Link in Bio": { bg: "#e7f8ee", accent: GOOD, accentSoft: "#c6eed5" },
  UMKM: { bg: "#fdf4e3", accent: "#d97706", accentSoft: "#fbe0b3" },
  "Media Sosial": { bg: "#e3f5fa", accent: "#0891b2", accentSoft: "#bfe8f3" },
  Keamanan: { bg: "#fdeded", accent: BAD, accentSoft: "#f7cfcf" },
  Akademik: { bg: "#eef3fc", accent: "#1d4ed8", accentSoft: "#d5e0fa" },
  Optimasi: { bg: "#eceafd", accent: "#4f46e5", accentSoft: "#d6d3fb" },
  "Branding Link": { bg: "#fff8db", accent: "#facc15", accentSoft: "#fdeaa0" },
};

export const fmt = (n) => n.toLocaleString("id-ID");
export const esc = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

const pos = ({ x, y, w, h, rot = 0 }) =>
  `left:${x}px;top:${y}px;${w ? `width:${w}px;` : ""}${h ? `height:${h}px;` : ""}transform:rotate(${rot}deg);`;

/** Kartu putih bergaris tinta dengan bayangan offset. */
export const card = (p, inner) =>
  `<div class="abs card" style="${pos(p)}${p.pad != null ? `padding:${p.pad};` : ""}${p.bg ? `background:${p.bg};` : ""}${p.radius != null ? `border-radius:${p.radius}px;` : ""}${p.shadow ? `box-shadow:10px 10px 0 ${p.shadow};` : ""}${p.style ?? ""}">${inner}</div>`;

/** Wadah tanpa gaya, hanya posisi. */
export const at = (p, inner) => `<div class="abs" style="${pos(p)}${p.style ?? ""}">${inner}</div>`;

/** Label kecil berhuruf kapital. */
export const label = (text, style = "") =>
  `<div style="font-size:16px;font-weight:600;letter-spacing:2px;color:${MUTED};${style}">${text}</div>`;

export const pill = (text, style = "") => `<span class="pill" style="${style}">${text}</span>`;

/** Jendela browser: bilah judul berwarna aksen + isi. */
export const browser = (p, url, inner) =>
  card({ ...p, style: `overflow:hidden;${p.style ?? ""}` }, `
    <div style="height:58px;border-bottom:3px solid ${INK};display:flex;align-items:center;gap:11px;padding:0 24px;background:${p.tint ?? "var(--accent-soft)"};">
      ${[0, 1, 2].map(() => `<span style="width:17px;height:17px;border-radius:50%;border:3px solid ${INK};background:#fff"></span>`).join("")}
      ${url ? `<span class="mono" style="margin-left:16px;font-size:18px;">${url}</span>` : ""}
    </div>
    <div style="padding:${p.inPad ?? "30px 36px"};">${inner}</div>`);

/** Ponsel berbingkai gelap; isi layar berposisi bebas. */
export const phone = (p, inner) => `
  <div class="abs" style="${pos({ w: 360, h: 690, ...p })}border-radius:56px;background:${INK};border:3px solid ${INK};
    box-shadow:12px 12px 0 ${p.shadow ?? INK};padding:15px;">
    <div style="position:relative;width:100%;height:100%;border-radius:42px;background:${p.screen ?? "#fbfdfb"};overflow:hidden;">
      <div style="position:absolute;left:50%;top:13px;width:92px;height:24px;margin-left:-46px;border-radius:14px;background:${INK};z-index:2;"></div>
      ${inner}
    </div>
  </div>`;

/** Catatan tempel kuning. */
export const sticky = (p, inner) => `
  <div class="abs" style="${pos(p)}background:${p.color ?? "#fde68a"};border:3px solid ${INK};box-shadow:10px 10px 0 ${INK};padding:${p.pad ?? "28px 28px"};">
    <div style="position:absolute;left:50%;top:-17px;width:110px;height:32px;margin-left:-55px;background:rgba(255,255,255,.7);border:2px solid ${INK};transform:rotate(-4deg);"></div>
    ${inner}
  </div>`;

/** Lingkaran stiker berisi angka besar. */
export const badge = (p, big, small, { bg = "var(--accent)", color = "#fff", size = 220 } = {}) => `
  <div class="abs" style="${pos({ ...p, w: size, h: size })}border-radius:50%;background:${bg};color:${color};border:3px solid ${INK};
    box-shadow:10px 10px 0 ${INK};display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;">
    <span style="font-size:${Math.round(size * 0.29)}px;font-weight:800;line-height:1;">${big}</span>
    ${small ? `<span style="font-size:${Math.round(size * 0.09)}px;font-weight:600;margin-top:6px;line-height:1.2;">${small}</span>` : ""}
  </div>`;

/** Panah tinta melengkung dari (x1,y1) ke (x2,y2) dalam kotak svg sendiri. */
export function arrow(x1, y1, x2, y2, { bend = 0.3, dashed = false, color = INK, width = 5 } = {}) {
  const left = Math.min(x1, x2) - 40, top = Math.min(y1, y2) - 40;
  const w = Math.abs(x2 - x1) + 80, h = Math.abs(y2 - y1) + 80;
  const ax = x1 - left, ay = y1 - top, bx = x2 - left, by = y2 - top;
  const mx = (ax + bx) / 2 - (by - ay) * bend, my = (ay + by) / 2 + (bx - ax) * bend;
  const ang = Math.atan2(by - my, bx - mx);
  const head = (da) => `${bx - 22 * Math.cos(ang + da)},${by - 22 * Math.sin(ang + da)}`;
  return `<svg class="abs" style="left:${left}px;top:${top}px;overflow:visible" width="${w}" height="${h}" fill="none">
    <path d="M${ax},${ay} Q${mx},${my} ${bx},${by}" stroke="${color}" stroke-width="${width}" stroke-linecap="round" ${dashed ? 'stroke-dasharray="2 14"' : ""}/>
    <path d="M${head(0.5)} L${bx},${by} L${head(-0.5)}" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;
}

/** Garis lurus sederhana (untuk penunjuk/keterangan). */
export function line(x1, y1, x2, y2, { color = INK, width = 3, dashed = false } = {}) {
  const left = Math.min(x1, x2) - 4, top = Math.min(y1, y2) - 4;
  return `<svg class="abs" style="left:${left}px;top:${top}px;overflow:visible" width="${Math.abs(x2 - x1) + 8}" height="${Math.abs(y2 - y1) + 8}">
    <path d="M${x1 - left},${y1 - top} L${x2 - left},${y2 - top}" stroke="${color}" stroke-width="${width}" stroke-linecap="round" ${dashed ? 'stroke-dasharray="6 9"' : ""}/>
  </svg>`;
}

export const ICON = {
  check: (c = GOOD, s = 28) => `<svg width="${s}" height="${s}" viewBox="0 0 26 26" fill="none"><circle cx="13" cy="13" r="11" stroke="${c}" stroke-width="3"/><path d="M8 13.5l3.2 3.2L18 9.8" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  cross: (c = BAD, s = 28) => `<svg width="${s}" height="${s}" viewBox="0 0 26 26" fill="none"><circle cx="13" cy="13" r="11" stroke="${c}" stroke-width="3"/><path d="M9 9l8 8M17 9l-8 8" stroke="${c}" stroke-width="3" stroke-linecap="round"/></svg>`,
  box: (checked, s = 34) => `<svg width="${s}" height="${s}" viewBox="0 0 34 34" fill="none"><rect x="2.5" y="2.5" width="29" height="29" rx="8" stroke="${INK}" stroke-width="3" fill="${checked ? "var(--accent)" : "#fff"}"/>${checked ? `<path d="M9 17.5l5 5L25 11" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` : ""}</svg>`,
  lock: (s = 34) => `<svg width="${s}" height="${s * 1.15}" viewBox="0 0 34 40" fill="none"><rect x="3" y="17" width="28" height="20" rx="5" stroke="${INK}" stroke-width="4"/><path d="M9 17v-5a8 8 0 0 1 16 0v5" stroke="${INK}" stroke-width="4"/></svg>`,
  search: (s = 30) => `<svg width="${s}" height="${s}" viewBox="0 0 30 30" fill="none"><circle cx="13" cy="13" r="9" stroke="${INK}" stroke-width="3.5"/><path d="M20 20l7 7" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/></svg>`,
  copy: (s = 28) => `<svg width="${s}" height="${s}" viewBox="0 0 28 28" fill="none"><rect x="9" y="9" width="16" height="16" rx="4" stroke="${INK}" stroke-width="3"/><path d="M19 9V6a3 3 0 0 0-3-3H6a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h3" stroke="${INK}" stroke-width="3"/></svg>`,
};

/** Grafik batang sederhana; values dinormalisasi ke tinggi height. */
export function bars(values, { height = 200, gap = 12, highlight = -1, labels = [], color = "var(--accent-soft)", hi = "var(--accent)" } = {}) {
  const max = Math.max(...values);
  return `<div style="display:flex;gap:${gap}px;height:${height + 30}px;align-items:flex-end;">${values.map((v, i) => `
    <div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;">
      <div style="width:100%;height:${Math.max(8, Math.round((v / max) * height))}px;border:2.5px solid ${INK};border-radius:9px 9px 3px 3px;background:${i === highlight ? hi : color};"></div>
      ${labels[i] != null ? `<div style="font-size:14px;color:${MUTED};margin-top:7px;">${labels[i]}</div>` : ""}
    </div>`).join("")}</div>`;
}
