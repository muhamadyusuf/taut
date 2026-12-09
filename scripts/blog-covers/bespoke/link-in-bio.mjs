import {
  INK, MUTED, GOOD, BAD, THEMES, card, at, label, sticky, badge, arrow, line, phone, ICON,
} from "../kit.mjs";
import { SCENES } from "../scenes.mjs";

const theme = THEMES["Link in Bio"];

/** Isi layar halaman bio: profil + daftar tombol. */
const bioScreen = ({ initials, name, role, buttons, color = GOOD, pad = "58px 26px 0" }) => `
  <div style="padding:${pad};text-align:center;">
    <div style="width:86px;height:86px;margin:0 auto;border-radius:50%;background:${color};border:3px solid ${INK};color:#fff;font-weight:700;font-size:32px;display:flex;align-items:center;justify-content:center;">${initials}</div>
    <div style="font-size:23px;font-weight:700;margin-top:10px;">${name}</div>
    <div style="font-size:15px;color:${MUTED};">${role}</div>
    ${buttons.map((b, i) => `<div style="margin-top:${i ? 11 : 20}px;height:54px;border:3px solid ${INK};border-radius:15px;display:flex;align-items:center;justify-content:center;font-weight:600;font-size:17px;${b.style ?? ""}">${b.t ?? b}</div>`).join("")}
  </div>`;

const scenes = {
  // Audit: tombol mati dan promo kedaluwarsa ditandai merah.
  "audit-halaman-link-in-bio": () => ({
    theme,
    body: `
      ${phone({ x: 300, y: 90, h: 720, rot: -3 }, bioScreen({
        initials: "BS", name: "Batik Sekar", role: "Batik tulis Pekalongan",
        buttons: ["Koleksi terbaru", { t: "Promo Agustus", style: "color:#94a3b8;" }, { t: "Katalog 2023 (PDF)", style: "color:#94a3b8;" }, "Pesan via WhatsApp", { t: "Toko di marketplace", style: "color:#94a3b8;" }],
      }))}
      <svg class="abs" style="left:300px;top:90px;overflow:visible" width="400" height="720" fill="none">
        <ellipse cx="190" cy="335" rx="175" ry="44" stroke="${BAD}" stroke-width="5" transform="rotate(-4 190 335)"/>
        <ellipse cx="192" cy="400" rx="178" ry="44" stroke="${BAD}" stroke-width="5" transform="rotate(-3 192 400)"/>
        <ellipse cx="200" cy="530" rx="178" ry="44" stroke="${BAD}" stroke-width="5" transform="rotate(-2 200 530)"/>
      </svg>
      ${[["Kedaluwarsa", 390], ["404 — tautan mati", 460], ["Toko sudah tutup", 590]].map(([t, y], i) =>
        card({ x: 760, y, w: 320, pad: "12px 18px", radius: 14, rot: i % 2 ? 2 : -2, shadow: BAD }, `<div style="display:flex;align-items:center;gap:10px;font-size:20px;font-weight:700;">${ICON.cross(BAD, 24)}${t}</div>`)).join("")}
      ${badge({ x: 1140, y: 140, rot: 8 }, "3", "tombol perlu<br>dibereskan", { size: 220, bg: BAD })}`,
  }),

  // Tombol WhatsApp membuka percakapan dengan pesan terisi otomatis.
  "whatsapp-di-link-in-bio": () => ({
    theme,
    body: `
      ${card({ x: 140, y: 170, w: 400, pad: "30px 32px", rot: -3 }, `
        ${label("HALAMAN BIO")}
        <div style="margin-top:16px;height:66px;border:3px solid ${INK};border-radius:16px;background:${GOOD};color:#fff;font-weight:700;font-size:22px;display:flex;align-items:center;justify-content:center;">Pesan lewat WhatsApp</div>
        <div class="mono" style="font-size:15px;color:${MUTED};margin-top:16px;line-height:1.5;word-break:break-all;">wa.me/6281234567890?text=Halo%2C%20saya%20mau%20pesan%20nastar</div>`)}
      ${arrow(560, 300, 720, 330, { bend: -0.3 })}
      ${phone({ x: 760, y: 90, h: 720, rot: 4, screen: "#ece5dd" }, `
        <div style="height:118px;background:#128c4a;padding:56px 22px 0;color:#fff;display:flex;align-items:center;gap:12px;">
          <span style="width:44px;height:44px;border-radius:50%;background:#fff;color:#128c4a;font-weight:800;display:flex;align-items:center;justify-content:center;">TK</span>
          <div><div style="font-weight:700;font-size:19px;">Toko Kue Bunda</div><div style="font-size:13px;opacity:.85;">biasanya membalas dalam 5 menit</div></div>
        </div>
        <div style="position:absolute;left:18px;right:18px;bottom:22px;display:flex;gap:10px;align-items:flex-end;">
          <div style="flex:1;background:#fff;border:3px solid ${INK};border-radius:22px;padding:14px 16px;font-size:18px;line-height:1.4;">Halo, saya mau pesan nastar 1 toples untuk diambil Sabtu.</div>
          <span style="width:56px;height:56px;border-radius:50%;background:#128c4a;border:3px solid ${INK};flex:none;"></span>
        </div>`)}
      ${sticky({ x: 1180, y: 520, w: 280, rot: 5 }, `<div style="font-size:16px;font-weight:700;letter-spacing:2px;">SUDAH TERISI</div><div style="font-size:21px;font-weight:600;line-height:1.35;margin-top:6px;">Pembeli tinggal tekan kirim.</div>`)}`,
  }),

  "link-in-bio-untuk-freelancer": (a, h) => SCENES["Link in Bio"](a, h),

  // Dua ponsel: dua belas tombol vs empat tombol.
  "jumlah-tombol-ideal-link-in-bio": () => {
    const many = ["Toko", "Katalog", "Promo", "Diskon", "Blog", "YouTube", "TikTok", "Spotify", "Donasi", "Kontak", "Lokasi", "FAQ"];
    return {
      theme,
      body: `
        ${phone({ x: 230, y: 90, h: 720, rot: -4 }, `<div style="padding:56px 22px 0;">
          ${many.map((b) => `<div style="margin-top:9px;height:38px;border:2.5px solid ${INK};border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:600;color:${MUTED};">${b}</div>`).join("")}</div>`)}
        ${phone({ x: 820, y: 90, h: 720, rot: 3 }, bioScreen({
          initials: "RJ", name: "Rumah Jahit Ayu", role: "Jahit & permak",
          buttons: [{ t: "Pesan jahitan", style: `background:${GOOD};color:#fff;` }, "Daftar harga", "Contoh hasil", "Lokasi"],
        }))}
        ${card({ x: 140, y: 690, w: 300, pad: "14px 20px", radius: 16, rot: -3, shadow: BAD }, `<div style="display:flex;align-items:center;gap:10px;font-size:21px;font-weight:700;">${ICON.cross(BAD, 26)}12 pilihan, 0 keputusan</div>`)}
        ${badge({ x: 1220, y: 220, rot: 8 }, "3–5", "tombol saja", { size: 210 })}`,
    };
  },

  // Tiga tema dengan rasio kontras masing-masing.
  "memilih-tema-warna-link-in-bio": () => {
    const theme3 = (x, rot, bg, fg, btnBg, btnFg, ratio, ok) => `
      ${phone({ x, y: 110, w: 320, h: 600, rot, screen: bg }, `
        <div style="padding:60px 24px 0;text-align:center;color:${fg};">
          <div style="width:74px;height:74px;margin:0 auto;border-radius:50%;background:${btnBg};border:3px solid ${INK};"></div>
          <div style="font-size:22px;font-weight:700;margin-top:12px;">Studio Lentera</div>
          ${["Paket foto", "Contoh hasil", "Booking"].map((t) => `<div style="margin-top:12px;height:52px;border:3px solid ${INK};border-radius:14px;background:${btnBg};color:${btnFg};display:flex;align-items:center;justify-content:center;font-weight:600;font-size:17px;">${t}</div>`).join("")}
        </div>`)}
      ${card({ x: x + 50, y: 735, w: 220, pad: "12px 16px", radius: 14 }, `<div style="display:flex;align-items:center;justify-content:center;gap:10px;font-size:22px;font-weight:800;">${ok ? ICON.check() : ICON.cross()}${ratio}</div>`)}`;
    return {
      theme,
      body: `
        ${theme3(170, -3, "#ffffff", INK, "#ffffff", INK, "14 : 1", true)}
        ${theme3(620, 0, "#ffffff", "#facc15", "#fef08a", "#facc15", "1,5 : 1", false)}
        ${theme3(1070, 3, "#0a0f18", "#e6edf7", "#1b2634", "#e6edf7", "16 : 1", true)}`,
    };
  },

  // Video vertikal TikTok → halaman bio yang tombol pertamanya cocok dengan video.
  "link-in-bio-untuk-tiktok": () => ({
    theme,
    body: `
      ${phone({ x: 220, y: 90, h: 720, rot: -4, screen: "#111827" }, `
        <div style="position:absolute;inset:0;background:linear-gradient(#334155,#111827);"></div>
        <div style="position:absolute;right:16px;bottom:170px;display:flex;flex-direction:column;gap:18px;">
          ${["", "", ""].map(() => `<span style="width:52px;height:52px;border-radius:50%;background:rgba(255,255,255,.9);border:3px solid ${INK};"></span>`).join("")}
        </div>
        <div style="position:absolute;left:20px;right:90px;bottom:40px;color:#fff;">
          <div style="font-weight:700;font-size:19px;">@dapurmamaina</div>
          <div style="font-size:17px;line-height:1.4;margin-top:4px;">Sambal bawang 5 menit! Resep & bahannya ada di link bio ya</div>
        </div>
        <div style="position:absolute;left:50%;top:40%;width:90px;height:90px;margin-left:-45px;border-radius:50%;background:rgba(255,255,255,.85);border:3px solid ${INK};"></div>`)}
      ${arrow(620, 420, 800, 420, { bend: -0.2 })}
      ${phone({ x: 840, y: 90, h: 720, rot: 3 }, bioScreen({
        initials: "DM", name: "Dapur Mama Ina", role: "Resep rumahan",
        buttons: [{ t: "Resep dari video terbaru", style: `background:${GOOD};color:#fff;` }, "Belanja bahan", "Kelas masak online"],
      }))}
      ${sticky({ x: 1240, y: 520, w: 240, rot: 6, pad: "22px 20px" }, `<div style="font-size:20px;font-weight:700;line-height:1.35;">Tombol pertama = isi video terakhir.</div>`)}`,
  }),

  // Urutan blok halaman bio yang menghasilkan tindakan.
  "struktur-link-in-bio-konversi": () => {
    const blocks = [["Siapa Anda", 150, "#fff"], ["Satu tindakan utama", 90, GOOD], ["Bukti: ulasan pembeli", 120, "var(--accent-soft)"], ["Tautan lainnya", 150, "#fff"]];
    let y = 70;
    const rows = blocks.map(([t, h, bg], i) => { const r = { t, h, bg, y, i }; y += h + 14; return r; });
    return {
      theme,
      body: `
        ${phone({ x: 300, y: 80, h: 720, rot: -2 }, `<div style="padding:0 22px;">${rows.map((r) => `
          <div style="position:absolute;left:22px;right:22px;top:${r.y}px;height:${r.h}px;border:3px solid ${INK};border-radius:16px;background:${r.bg};"></div>`).join("")}</div>`)}
        ${rows.map((r) => `
          ${line(690, 108 + r.y + r.h / 2, 800, 108 + r.y + r.h / 2, { dashed: true })}
          ${card({ x: 810, y: 80 + r.y + r.h / 2, w: 470, pad: "14px 20px", radius: 16, rot: r.i % 2 ? 1.5 : -1.5 }, `
            <div style="display:flex;align-items:center;gap:14px;"><span style="width:40px;height:40px;border-radius:50%;background:${GOOD};color:#fff;border:3px solid ${INK};font-weight:800;display:flex;align-items:center;justify-content:center;">${r.i + 1}</span>
            <span style="font-size:24px;font-weight:700;">${r.t}</span></div>`)}`).join("")}`,
    };
  },

  // Dua belas ide konten sebagai kartu-kartu kecil.
  "ide-konten-link-in-bio": () => {
    const ideas = ["Katalog", "Testimoni", "Jadwal", "FAQ", "Video terbaru", "Kupon", "Formulir", "Lokasi", "Daftar tunggu", "Portofolio", "Donasi", "Kabar terbaru"];
    const colors = ["#fff", "var(--accent-soft)", "#fde68a", "#fff"];
    return {
      theme,
      body: `
        ${at({ x: 150, y: 110 }, `<div style="font-size:170px;font-weight:800;line-height:.9;color:${GOOD};-webkit-text-stroke:3px ${INK};">12</div><div style="font-size:32px;font-weight:700;margin-top:10px;">ide isi halaman bio</div>
          <div style="font-size:20px;color:${MUTED};margin-top:6px;max-width:330px;">selain tautan ke akun media sosial lain</div>`)}
        ${ideas.map((t, i) => card({ x: 560 + (i % 4) * 230, y: 110 + Math.floor(i / 4) * 200, w: 205, h: 160, rot: ((i * 7) % 5) - 2, pad: "18px 18px", radius: 18, bg: colors[i % 4] }, `
          <div style="font-size:16px;font-weight:700;color:${MUTED};">${String(i + 1).padStart(2, "0")}</div>
          <div style="font-size:23px;font-weight:700;margin-top:30px;line-height:1.2;">${t}</div>`)).join("")}`,
    };
  },

  // Editor: formulir di kiri, pratinjau langsung di kanan.
  "cara-membuat-link-in-bio": () => ({
    theme,
    body: `
      ${card({ x: 140, y: 120, w: 640, pad: "32px 36px" }, `
        ${label("ALAMAT HALAMAN")}
        <div style="display:flex;align-items:center;height:66px;border:3px solid ${INK};border-radius:16px;margin-top:10px;overflow:hidden;">
          <span class="mono" style="padding:0 16px;height:100%;display:flex;align-items:center;background:var(--accent-soft);border-right:3px solid ${INK};font-size:20px;">singkat.in/bio/</span>
          <span class="mono" style="padding:0 16px;font-size:22px;font-weight:700;">kopisenja</span>
        </div>
        ${label("TOMBOL", "margin-top:26px;")}
        ${["Menu & harga", "Pesan antar", "Lokasi kedai"].map((t) => `
          <div style="display:flex;align-items:center;gap:14px;margin-top:12px;height:58px;border:3px solid ${INK};border-radius:14px;padding:0 16px;font-size:20px;font-weight:600;">
            <span style="color:${MUTED};font-size:24px;">⋮⋮</span>${t}</div>`).join("")}
        <div style="margin-top:14px;height:58px;border:3px dashed ${INK};border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:700;color:${GOOD};">+ Tambah tombol</div>`)}
      ${arrow(800, 440, 900, 440, { bend: -0.3 })}
      ${phone({ x: 930, y: 90, h: 720, rot: 3 }, bioScreen({
        initials: "KS", name: "Kopi Senja", role: "Kopi susu & roti bakar",
        buttons: [{ t: "Menu & harga", style: `background:${GOOD};color:#fff;` }, "Pesan antar", "Lokasi kedai"],
      }))}`,
  }),

  // Satu slot tautan di profil menjadi banyak pintu.
  "apa-itu-link-in-bio": () => ({
    theme,
    body: `
      ${card({ x: 140, y: 230, w: 560, pad: "32px 36px", rot: -2 }, `
        <div style="display:flex;align-items:center;gap:22px;">
          <span style="width:100px;height:100px;border-radius:50%;background:${GOOD};border:3px solid ${INK};color:#fff;font-weight:800;font-size:34px;display:flex;align-items:center;justify-content:center;flex:none;">KS</span>
          <div style="display:flex;gap:26px;text-align:center;">${[["128", "unggahan"], ["4.210", "pengikut"], ["310", "mengikuti"]].map(([n, t]) => `<div><div style="font-size:26px;font-weight:800;">${n}</div><div style="font-size:15px;color:${MUTED};">${t}</div></div>`).join("")}</div>
        </div>
        <div style="font-size:22px;font-weight:700;margin-top:18px;">Kopi Senja</div>
        <div style="font-size:18px;color:${MUTED};">Kopi susu & roti bakar · Buka 16.00–23.00</div>
        <div class="mono" style="display:inline-block;margin-top:12px;padding:6px 12px;border:4px solid ${BAD};border-radius:12px;font-size:20px;font-weight:700;color:#1d4ed8;">singkat.in/bio/kopisenja</div>`)}
      ${at({ x: 160, y: 140 }, label("SATU SLOT TAUTAN DI PROFIL"))}
      ${["Menu & harga", "Pesan antar", "Promo minggu ini", "Lokasi kedai"].map((t, i) => `
        ${arrow(720, 470, 930, 180 + i * 150, { bend: (i - 1.5) * 0.08 })}
        ${card({ x: 950, y: 140 + i * 150, w: 400, pad: "20px 24px", radius: 18, rot: i % 2 ? 2 : -2, bg: i === 0 ? GOOD : "#fff" }, `<div style="font-size:24px;font-weight:700;${i === 0 ? "color:#fff;" : ""}">${t}</div>`)}`).join("")}`,
  }),
};

export default scenes;
