import {
  INK, MUTED, GOOD, BAD, THEMES, card, at, label, sticky, badge, arrow, phone, ICON, fmt,
} from "../kit.mjs";

const theme = THEMES["Media Sosial"];
const CYAN = "#0891b2";

const bubble = (t, { right = false, bg = "#fff", w = "80%" } = {}) =>
  `<div style="display:flex;justify-content:${right ? "flex-end" : "flex-start"};margin-top:14px;"><div style="max-width:${w};padding:14px 18px;border:3px solid ${INK};border-radius:20px ${right ? "6px" : "20px"} 20px ${right ? "20px" : "6px"};background:${bg};font-size:20px;line-height:1.4;">${t}</div></div>`;

const scenes = {
  // Ratusan tautan, satu kolom pencarian dan label kampanye.
  "mengelola-ratusan-link-kampanye": () => {
    const rows = [["lebaran-ig-story", "Lebaran"], ["lebaran-wa-broadcast", "Lebaran"], ["webinar-mei-daftar", "Webinar"],
      ["katalog-reseller-q2", "Reseller"], ["promo-1212-tiktok", "12.12"], ["survei-pelanggan-q3", "Riset"], ["lomba-foto-agustus", "Komunitas"]];
    return {
      theme,
      body: `
        ${card({ x: 160, y: 90, w: 1000, pad: "30px 36px", rot: -1 }, `
          <div style="display:flex;align-items:center;gap:16px;height:68px;padding:0 24px;border:3px solid ${INK};border-radius:999px;">${ICON.search()}<span style="font-size:24px;">lebaran</span>
            <span style="margin-left:auto;font-size:18px;color:${MUTED};">2 dari 347 link</span></div>
          ${rows.map(([s, t], i) => `
            <div style="display:flex;align-items:center;gap:16px;margin-top:14px;padding:12px 6px;border-top:2px solid #e2e8f0;${i > 1 ? "opacity:.35;" : ""}">
              <span class="mono" style="flex:1;font-size:21px;font-weight:700;">singkat.in/${s}</span>
              <span class="pill" style="height:36px;font-size:16px;${i < 2 ? `background:${CYAN};color:#fff;` : ""}">${t}</span>
            </div>`).join("")}`)}
        ${badge({ x: 1210, y: 130, rot: 8 }, "347", "link aktif", { size: 220 })}`,
    };
  },

  // Satu tautan untuk semua platform vs satu tautan per platform.
  "melacak-sumber-trafik-platform": () => {
    const per = [["Instagram", "promo-ig", 940], ["TikTok", "promo-tt", 610], ["WhatsApp", "promo-wa", 420], ["Facebook", "promo-fb", 170]];
    return {
      theme,
      body: `
        ${card({ x: 140, y: 250, w: 420, pad: "30px 34px", rot: -3 }, `
          ${label("SATU TAUTAN UNTUK SEMUA")}
          <div class="mono" style="font-size:26px;font-weight:700;margin-top:10px;">singkat.in/promo</div>
          <div style="font-size:72px;font-weight:800;margin-top:10px;">2.140</div>
          <div style="font-size:22px;color:${BAD};font-weight:700;">…tapi dari mana?</div>`)}
        ${arrow(580, 400, 690, 400, { bend: -0.3 })}
        ${card({ x: 720, y: 130, w: 700, pad: "30px 36px", rot: 2 }, `
          ${label("SATU TAUTAN PER PLATFORM")}
          ${per.map(([p, s, n]) => `
            <div style="margin-top:20px;">
              <div style="display:flex;justify-content:space-between;font-size:22px;"><b>${p}</b><span class="mono" style="font-size:19px;color:${MUTED};">singkat.in/${s}</span><b>${fmt(n)}</b></div>
              <div style="height:20px;margin-top:8px;border:3px solid ${INK};border-radius:10px;overflow:hidden;"><div style="width:${(n / 940) * 100}%;height:100%;background:${n === 940 ? CYAN : "var(--accent-soft)"};border-right:3px solid ${INK};"></div></div>
            </div>`).join("")}`)}`,
    };
  },

  // Tiga mitra, tiga tautan, satu yang layak diulang.
  "link-pendek-kolaborasi-influencer": () => {
    const inf = [["AN", "@anisa.masak", "84 rb", "anisa", 12, false], ["RB", "@rumahbudi", "210 rb", "budi", 9, false], ["DM", "@dapurmamaina", "36 rb", "mamaina", 41, true]];
    return {
      theme,
      body: `
        ${inf.map(([ini, h, f, s, sales, win], i) => card({ x: 140 + i * 450, y: 170 + (i === 1 ? 50 : 0), w: 400, pad: "30px 30px", rot: (i - 1) * 2.5, shadow: win ? CYAN : INK }, `
          <div style="display:flex;align-items:center;gap:16px;">
            <span style="width:76px;height:76px;border-radius:50%;background:${win ? CYAN : "var(--accent-soft)"};${win ? "color:#fff;" : ""}border:3px solid ${INK};font-weight:800;font-size:26px;display:flex;align-items:center;justify-content:center;">${ini}</span>
            <div><div style="font-size:22px;font-weight:700;">${h}</div><div style="font-size:17px;color:${MUTED};">${f} pengikut</div></div>
          </div>
          <div class="mono" style="font-size:21px;font-weight:700;margin-top:22px;padding:12px 14px;border:2.5px dashed ${INK};border-radius:12px;">singkat.in/kolab-${s}</div>
          <div style="display:flex;align-items:baseline;gap:10px;margin-top:20px;"><span style="font-size:60px;font-weight:800;">${sales}</span><span style="font-size:20px;color:${MUTED};font-weight:600;">pesanan</span></div>
          ${win ? `<span class="pill" style="background:${CYAN};color:#fff;margin-top:8px;">ulangi kolaborasi</span>` : ""}`)).join("")}
        ${at({ x: 150, y: 90 }, `<div style="font-size:20px;color:${MUTED};">Pengikut terbanyak belum tentu pesanan terbanyak.</div>`)}`,
    };
  },

  // Kalender bulanan dengan tautan yang sudah disiapkan.
  "kalender-konten-jadwal-link": () => {
    const chips = { 3: "promo-awal", 8: "live-jumat", 12: "giveaway", 17: "17an", 22: "testimoni", 26: "flash-sale", 29: "rekap" };
    return {
      theme,
      body: `
        ${card({ x: 140, y: 80, w: 1100, pad: "28px 34px", rot: -1 }, `
          <div style="display:flex;justify-content:space-between;align-items:baseline;"><div style="font-size:32px;font-weight:800;">Agustus</div><div style="font-size:18px;color:${MUTED};">7 tautan siap sebelum tanggal 1</div></div>
          <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:8px;margin-top:16px;">
            ${["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map((d) => `<div style="font-size:16px;font-weight:700;color:${MUTED};padding-left:6px;">${d}</div>`).join("")}
            ${Array.from({ length: 35 }, (_, i) => {
              const day = i - 3;
              const c = chips[day];
              return `<div style="height:104px;border:2px solid ${day >= 1 && day <= 31 ? "#cbd5e1" : "transparent"};border-radius:10px;padding:6px 8px;${c ? "background:#f0fbfd;" : ""}">
                ${day >= 1 && day <= 31 ? `<div style="font-size:16px;font-weight:600;">${day}</div>` : ""}
                ${c ? `<div class="mono" style="margin-top:8px;font-size:13px;font-weight:700;padding:5px 6px;border:2px solid ${INK};border-radius:8px;background:${CYAN};color:#fff;white-space:nowrap;overflow:hidden;">/${c}</div>` : ""}</div>`;
            }).join("")}
          </div>`)}
        ${sticky({ x: 1200, y: 500, w: 260, rot: 6, pad: "22px 22px" }, `<div style="font-size:21px;font-weight:700;line-height:1.35;">Bukan lagi kerja darurat tiap pagi.</div>`)}`,
    };
  },

  // Dua cara membagikan tautan di grup komunitas.
  "promosi-link-tanpa-spam": () => ({
    theme,
    body: `
      ${card({ x: 150, y: 130, w: 720, pad: "26px 30px 34px", rot: -1, bg: "#f1f5f9" }, `
        <div style="font-size:22px;font-weight:700;">Grup Ibu-Ibu Komplek Melati</div><div style="font-size:16px;color:${MUTED};">142 anggota</div>
        ${bubble("Ada yang tahu tempat beli kue lebaran yang bisa antar?", { w: "75%" })}
        ${bubble(`Saya biasa pesan di Toko Bunda, nastarnya enak dan bisa antar sekitar komplek. Daftar harganya: <span class="mono" style="font-weight:700;color:${CYAN};">singkat.in/kue-bunda</span>`, { right: true, bg: "#dcfce7", w: "82%" })}
        ${bubble(`<b>PROMO!!! KLIK SEKARANG!!!</b> singkat.in/x7Kp2 <b>BURUAN!!!</b>`, { bg: "#fee2e2", w: "75%" })}
        ${bubble(`<b>PROMO!!! KLIK SEKARANG!!!</b> singkat.in/x7Kp2`, { bg: "#fee2e2", w: "75%" })}`)}
      ${card({ x: 940, y: 220, w: 420, pad: "20px 24px", rot: 3, shadow: GOOD }, `<div style="display:flex;align-items:center;gap:12px;font-size:22px;font-weight:700;">${ICON.check()}Menjawab kebutuhan</div><div style="font-size:18px;color:${MUTED};margin-top:4px;">tautan jadi bagian dari bantuan</div>`)}
      ${card({ x: 940, y: 520, w: 420, pad: "20px 24px", rot: -2, shadow: BAD }, `<div style="display:flex;align-items:center;gap:12px;font-size:22px;font-weight:700;">${ICON.cross()}Diulang tanpa konteks</div><div style="font-size:18px;color:${MUTED};margin-top:4px;">dibisukan, lalu dilaporkan</div>`)}`,
  }),

  // Tombol ajakan yang mendesak vs yang jelas.
  "menulis-ajakan-klik": () => ({
    theme,
    body: `
      ${at({ x: 160, y: 120 }, `${label("DUA AJAKAN, SATU TOMBOL")}<div style="font-size:44px;font-weight:800;margin-top:6px;">Mana yang Anda klik?</div>`)}
      ${card({ x: 160, y: 290, w: 560, pad: "34px 36px", rot: -2, shadow: BAD }, `
        <div style="height:96px;border:3px solid ${INK};border-radius:20px;background:${BAD};color:#fff;font-weight:800;font-size:28px;display:flex;align-items:center;justify-content:center;letter-spacing:1px;">BURUAN KLIK!!! STOK HABIS</div>
        <div style="display:flex;align-items:center;gap:12px;font-size:21px;margin-top:22px;">${ICON.cross()}Mendesak, tapi tidak memberi tahu apa-apa</div>`)}
      ${card({ x: 800, y: 330, w: 600, pad: "34px 36px", rot: 2, shadow: CYAN }, `
        <div style="height:96px;border:3px solid ${INK};border-radius:20px;background:${CYAN};color:#fff;font-weight:700;font-size:28px;display:flex;align-items:center;justify-content:center;">Lihat ukuran & harga  →</div>
        <div style="display:flex;align-items:center;gap:12px;font-size:21px;margin-top:22px;">${ICON.check()}Pembaca tahu apa yang menunggunya</div>`)}`,
  }),

  // Pesan siaran WhatsApp: tautan yang terbaca vs kode acak.
  "link-pendek-broadcast-whatsapp": () => ({
    theme,
    body: `
      ${phone({ x: 250, y: 80, h: 740, rot: -3, screen: "#ece5dd" }, `
        <div style="height:112px;background:#128c4a;padding:54px 22px 0;color:#fff;"><div style="font-weight:700;font-size:19px;">Pelanggan Setia (248)</div><div style="font-size:13px;opacity:.85;">daftar siaran</div></div>
        <div style="padding:18px 18px;">
          <div style="background:#dcfce7;border:3px solid ${INK};border-radius:18px 18px 6px 18px;padding:14px 16px;margin-left:30px;">
            <div style="border:2.5px solid ${INK};border-radius:12px;background:#fff;overflow:hidden;">
              <div style="height:110px;background:var(--accent-soft);border-bottom:2.5px solid ${INK};"></div>
              <div style="padding:8px 10px;"><div style="font-size:15px;font-weight:700;">Katalog Lebaran — Toko Kue Bunda</div><div class="mono" style="font-size:13px;color:${MUTED};">singkat.in/lebaran-bunda</div></div>
            </div>
            <div style="font-size:17px;line-height:1.4;margin-top:10px;">Halo Kak, katalog lebaran sudah siap. Pesan sebelum 20 Maret ya: <span class="mono" style="color:#1d4ed8;">singkat.in/lebaran-bunda</span></div>
            <div style="text-align:right;font-size:13px;color:${MUTED};margin-top:4px;">09.12 ✓✓</div>
          </div>
        </div>`)}
      ${card({ x: 820, y: 180, w: 540, pad: "26px 30px", rot: 2, shadow: GOOD }, `
        <div class="mono" style="font-size:28px;font-weight:700;">singkat.in/lebaran-bunda</div>
        <div style="display:flex;align-items:center;gap:12px;font-size:21px;margin-top:12px;">${ICON.check()}Terbaca: penerima tahu isinya</div>`)}
      ${card({ x: 850, y: 460, w: 500, pad: "26px 30px", rot: -2, shadow: BAD }, `
        <div class="mono" style="font-size:28px;font-weight:700;color:${MUTED};text-decoration:line-through;">singkat.in/x7Kp2</div>
        <div style="display:flex;align-items:center;gap:12px;font-size:21px;margin-top:12px;">${ICON.cross()}Kode acak: terlihat seperti penipuan</div>`)}`,
  }),

  // Klien email: kotak masuk vs folder spam.
  "shortlink-di-email-marketing": () => ({
    theme,
    body: `
      ${card({ x: 130, y: 130, w: 1200, h: 560, pad: "0", rot: -1, style: "overflow:hidden;display:flex;" }, `
        <div style="width:260px;border-right:3px solid ${INK};background:#f8fafc;padding:30px 24px;">
          <div style="font-size:22px;font-weight:800;margin-bottom:20px;">Surel</div>
          ${[["Kotak masuk", "12", true], ["Promosi", "3", false], ["Spam", "47", false]].map(([f, n, a]) => `
            <div style="display:flex;justify-content:space-between;padding:14px 16px;border-radius:12px;margin-top:8px;font-size:19px;font-weight:600;${a ? `background:${CYAN};color:#fff;border:2.5px solid ${INK};` : ""}">${f}<span>${n}</span></div>`).join("")}
        </div>
        <div style="flex:1;padding:34px 40px;">
          <div style="font-size:16px;color:${MUTED};">Dari: Toko Kue Bunda · ke: kamu</div>
          <div style="font-size:32px;font-weight:800;margin-top:6px;">Pre-order kue lebaran dibuka</div>
          <div style="height:14px;width:90%;background:#e2e8f0;border-radius:7px;margin-top:22px;"></div>
          <div style="height:14px;width:82%;background:#e2e8f0;border-radius:7px;margin-top:10px;"></div>
          <div style="height:14px;width:60%;background:#e2e8f0;border-radius:7px;margin-top:10px;"></div>
          <div style="margin-top:30px;display:inline-flex;height:70px;padding:0 34px;border:3px solid ${INK};border-radius:16px;background:${CYAN};color:#fff;font-weight:700;font-size:24px;align-items:center;">Lihat katalog</div>
          <div style="margin-top:30px;padding:16px 20px;border:2.5px dashed ${INK};border-radius:14px;font-size:18px;line-height:1.5;">
            Tautan tombol: <span class="mono" style="font-weight:700;">singkat.in/po-lebaran</span> → domain yang sama di semua email, bukan kode acak.
          </div>
        </div>`)}`,
  }),

  // Menyusun posting dengan penghitung karakter.
  "strategi-link-twitter-x": () => {
    const used = 247, max = 280, r = 46, c = 2 * Math.PI * r;
    return {
      theme,
      body: `
        ${card({ x: 220, y: 130, w: 900, pad: "36px 42px", rot: -1 }, `
          <div style="display:flex;gap:18px;">
            <span style="width:64px;height:64px;border-radius:50%;background:${CYAN};border:3px solid ${INK};color:#fff;font-weight:800;font-size:22px;display:flex;align-items:center;justify-content:center;flex:none;">TK</span>
            <div style="font-size:27px;line-height:1.5;">Tiga hal yang kami pelajari setelah setahun jualan kue lewat media sosial. Utas lengkap dan data penjualannya di sini: <span class="mono" style="color:#1d4ed8;font-weight:700;">singkat.in/utas-kue</span></div>
          </div>
          <div style="border-top:3px solid #e2e8f0;margin:30px 0 18px;"></div>
          <div style="display:flex;align-items:center;justify-content:flex-end;gap:22px;">
            <svg width="110" height="110" viewBox="0 0 110 110"><circle cx="55" cy="55" r="${r}" fill="none" stroke="#e2e8f0" stroke-width="10"/>
              <circle cx="55" cy="55" r="${r}" fill="none" stroke="${CYAN}" stroke-width="10" stroke-linecap="round" stroke-dasharray="${(used / max) * c} ${c}" transform="rotate(-90 55 55)"/></svg>
            <span style="font-size:30px;font-weight:800;">${used} / ${max}</span>
            <span style="height:62px;padding:0 30px;border:3px solid ${INK};border-radius:999px;background:${INK};color:#fff;font-weight:700;font-size:22px;display:flex;align-items:center;">Posting</span>
          </div>`)}
        ${sticky({ x: 1150, y: 500, w: 290, rot: 5 }, `<div style="font-size:21px;font-weight:700;line-height:1.35;">Tautan di akhir, argumen di depan.</div>`)}`,
    };
  },

  // Bingkai Story dengan stiker tautan dan sisa waktu tayang.
  "membagikan-link-instagram-story": () => ({
    theme,
    body: `
      ${phone({ x: 300, y: 70, h: 760, w: 400, rot: -3, screen: "#0e7490" }, `
        <div style="position:absolute;left:16px;right:16px;top:46px;display:flex;gap:6px;">${[1, 1, 0.4, 0].map((f) => `<div style="flex:1;height:6px;border-radius:3px;background:rgba(255,255,255,.4);overflow:hidden;"><div style="width:${f * 100}%;height:100%;background:#fff;"></div></div>`).join("")}</div>
        <div style="position:absolute;left:20px;top:66px;color:#fff;font-weight:700;font-size:17px;">kopisenja.co · 3 jam</div>
        <div style="position:absolute;left:30px;right:30px;top:180px;color:#fff;font-size:40px;font-weight:800;line-height:1.15;text-align:center;">Menu baru: es kopi pandan</div>
        <div style="position:absolute;left:50%;top:430px;transform:translateX(-50%) rotate(-4deg);padding:16px 24px;background:#fff;border:3px solid ${INK};border-radius:16px;font-weight:800;font-size:22px;white-space:nowrap;box-shadow:6px 6px 0 ${INK};">singkat.in/kopi-pandan</div>`)}
      ${card({ x: 800, y: 170, w: 420, pad: "26px 30px", rot: 3 }, `${label("BERTAHAN")}<div style="font-size:64px;font-weight:800;">24 jam</div><div style="font-size:19px;color:${MUTED};">lalu hilang dari lini masa</div>`)}
      ${card({ x: 830, y: 460, w: 520, pad: "24px 28px", rot: -2 }, `
        ${["Stiker tautan di tengah, bukan di pojok", "Teks ajakan di atas stiker", "Slug yang terbaca"].map((t) => `<div style="display:flex;align-items:center;gap:12px;font-size:21px;margin-top:10px;">${ICON.check()}${t}</div>`).join("")}`)}`,
  }),
};

export default scenes;
