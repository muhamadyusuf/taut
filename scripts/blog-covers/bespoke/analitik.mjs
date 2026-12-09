import {
  INK, MUTED, THEMES, card, at, label, sticky, badge, arrow, fmt,
} from "../kit.mjs";
import { SCENES } from "../scenes.mjs";

const theme = THEMES.Analitik;
const VIOLET = "#7c3aed";

const scenes = {
  // Satu lembar kerja sederhana yang diisi tiap Senin.
  "dashboard-sederhana-data-klik": () => {
    const rows = [
      ["3 Nov", "katalog-kue", 412, "Story IG"], ["10 Nov", "katalog-kue", 538, "Repost reseller"],
      ["17 Nov", "katalog-kue", 377, "—"], ["24 Nov", "promo-akhir", 902, "Broadcast WA"],
      ["1 Des", "promo-akhir", 645, "—"],
    ];
    const cell = (t, w, opts = "") => `<div style="width:${w}px;padding:24px 20px;border-right:2px solid #cbd5e1;${opts}">${t}</div>`;
    return {
      theme,
      body: `
        ${card({ x: 120, y: 110, w: 1120, pad: "0", radius: 16, style: "overflow:hidden;" }, `
          <div style="display:flex;background:var(--accent-soft);border-bottom:3px solid ${INK};font-weight:700;font-size:22px;">
            ${cell("", 60, "text-align:center;")}${cell("Minggu", 160)}${cell("Link", 280)}${cell("Klik", 140)}${cell("Tren", 190)}${cell("Catatan", 290, "border-right:none;")}
          </div>
          ${rows.map((r, i) => `
            <div style="display:flex;border-bottom:2px solid #cbd5e1;font-size:23px;${r[2] > 800 ? "background:#f5f0ff;" : ""}">
              ${cell(i + 2, 60, `text-align:center;color:${MUTED};`)}${cell(r[0], 160)}
              ${cell(`<span class="mono" style="font-size:21px;">${r[1]}</span>`, 280)}
              ${cell(`<b>${fmt(r[2])}</b>`, 140)}
              ${cell(`<div style="height:24px;width:${Math.round((r[2] / 902) * 150)}px;background:${r[2] > 800 ? VIOLET : "var(--accent-soft)"};border:2px solid ${INK};border-radius:5px;"></div>`, 170)}
              ${cell(r[3], 290, `border-right:none;color:${MUTED};`)}
            </div>`).join("")}
          <div style="height:40px;"></div>`)}
        ${sticky({ x: 1170, y: 560, w: 290, rot: 5 }, `
          <div style="font-size:16px;font-weight:700;letter-spacing:2px;">KEBIASAAN</div>
          <div style="font-size:24px;font-weight:700;line-height:1.3;margin-top:6px;">Isi tiap Senin, 10 menit saja.</div>`)}`,
    };
  },

  // 100 klik sebagai titik, diwarnai per orang: 62 orang, sebagian mengeklik berulang.
  "klik-vs-pengunjung-unik": () => {
    // 62 orang: 40 sekali, 14 dua kali, 8 tiga kali → 40 + 28 + 24 = 92… disesuaikan jadi 100.
    const people = [...Array(36).fill(1), ...Array(16).fill(2), ...Array(10).fill(3)]; // 36 + 32 + 30 = 98
    people[0] = 3; // +2 → 100 klik dari 62 orang
    const dots = people.flatMap((n) => Array(n).fill(n));
    const color = (n) => (n === 1 ? "#fff" : n === 2 ? "var(--accent-soft)" : VIOLET);
    return {
      theme,
      body: `
        ${card({ x: 140, y: 120, w: 620, h: 620, pad: "40px", rot: -2 }, `
          <div style="display:grid;grid-template-columns:repeat(10,1fr);gap:14px;">
            ${dots.slice(0, 100).map((n) => `<span style="width:40px;height:40px;border-radius:50%;border:3px solid ${INK};background:${color(n)};"></span>`).join("")}
          </div>`)}
        ${at({ x: 860, y: 150 }, `
          <div style="font-size:120px;font-weight:800;line-height:1;letter-spacing:-3px;">100 <span style="font-size:40px;letter-spacing:0;color:${MUTED};">klik</span></div>
          <div style="font-size:64px;font-weight:800;color:${VIOLET};margin:6px 0 4px;">≠</div>
          <div style="font-size:120px;font-weight:800;line-height:1;letter-spacing:-3px;">62 <span style="font-size:40px;letter-spacing:0;color:${MUTED};">orang</span></div>`)}
        ${card({ x: 870, y: 580, w: 520, pad: "22px 26px", rot: 1.5 }, `
          ${[["#fff", "mengeklik sekali"], ["var(--accent-soft)", "mengeklik dua kali"], [VIOLET, "mengeklik tiga kali"]].map(([c, t]) => `
            <div style="display:flex;align-items:center;gap:14px;font-size:21px;margin-top:6px;"><span style="width:28px;height:28px;border-radius:50%;border:3px solid ${INK};background:${c};"></span>${t}</div>`).join("")}`)}`,
    };
  },

  // Laporan bulanan: sampul dokumen dengan tiga pertanyaan klien.
  "laporan-bulanan-performa-link": () => {
    const donut = (pcts, colors) => {
      let acc = 0;
      const r = 70, c = 2 * Math.PI * r;
      return `<svg width="200" height="200" viewBox="0 0 200 200">${pcts.map((p, i) => {
        const seg = `<circle cx="100" cy="100" r="${r}" fill="none" stroke="${colors[i]}" stroke-width="40" stroke-dasharray="${(p / 100) * c} ${c}" stroke-dashoffset="${-acc}" transform="rotate(-90 100 100)"/>`;
        acc += (p / 100) * c;
        return seg;
      }).join("")}<circle cx="100" cy="100" r="92" fill="none" stroke="${INK}" stroke-width="3"/><circle cx="100" cy="100" r="48" fill="#fff" stroke="${INK}" stroke-width="3"/></svg>`;
    };
    return {
      theme,
      body: `
        ${card({ x: 230, y: 90, w: 600, h: 720, rot: 3, pad: "0", radius: 8 }, "")}
        ${card({ x: 200, y: 80, w: 600, h: 720, rot: -2, pad: "54px 56px", radius: 8 }, `
          ${label("LAPORAN BULANAN · NOVEMBER")}
          <div style="font-size:42px;font-weight:800;line-height:1.15;margin-top:8px;">Performa Link<br>Toko Kue Bunda</div>
          <div style="display:flex;align-items:center;gap:26px;margin-top:34px;">
            ${donut([52, 31, 17], [VIOLET, "var(--accent-soft)", "#fff"])}
            <div style="font-size:19px;line-height:1.9;">
              <div><b>52%</b> Instagram</div><div><b>31%</b> WhatsApp</div><div><b>17%</b> lainnya</div>
            </div>
          </div>
          <div style="border-top:3px solid ${INK};margin-top:30px;padding-top:18px;font-size:19px;color:${MUTED};">Disiapkan oleh Agensi Lentera · 2 Desember</div>`)}
        ${["Berapa banyak yang datang?", "Dari mana mereka datang?", "Apa yang dilakukan bulan depan?"].map((q, i) =>
          card({ x: 920, y: 150 + i * 190, w: 500, pad: "24px 28px", rot: i % 2 ? 2 : -2 }, `
            <div style="display:flex;align-items:center;gap:16px;">
              <span style="width:46px;height:46px;border-radius:50%;background:${VIOLET};color:#fff;border:3px solid ${INK};display:flex;align-items:center;justify-content:center;font-weight:800;font-size:22px;flex:none;">${i + 1}</span>
              <span style="font-size:25px;font-weight:700;">${q}</span>
            </div>`)).join("")}`,
    };
  },

  // Peta panas hari × jam; sel terbaik disorot.
  "waktu-terbaik-membagikan-link": (a, { rand }) => {
    const days = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];
    const hours = ["06", "08", "10", "12", "14", "16", "18", "20", "22"];
    const v = days.map((_, d) => hours.map((h, i) => {
      const evening = i === 7 ? 0.55 : i === 6 ? 0.35 : i === 3 ? 0.3 : 0;
      return Math.min(1, 0.08 + rand() * 0.3 + evening + (d === 3 ? 0.12 : 0));
    }));
    v[3][7] = 1;
    const shade = (x) => `color-mix(in srgb, ${VIOLET} ${Math.round(x * 100)}%, #fff)`;
    return {
      theme,
      body: `
        ${card({ x: 130, y: 100, w: 1000, pad: "34px 40px", rot: -1 }, `
          <div style="font-size:30px;font-weight:700;">Kapan audiens Anda mengeklik?</div>
          <div style="font-size:18px;color:${MUTED};margin-bottom:20px;">Klik per jam, 4 minggu terakhir</div>
          <div style="display:grid;grid-template-columns:70px repeat(${hours.length},1fr);gap:8px;align-items:center;">
            <span></span>${hours.map((h) => `<span style="text-align:center;font-size:15px;color:${MUTED};">${h}.00</span>`).join("")}
            ${days.map((d, di) => `<span style="font-size:18px;font-weight:600;">${d}</span>${v[di].map((x, hi) => `
              <span style="height:52px;border-radius:10px;border:${di === 3 && hi === 7 ? `4px solid ${INK}` : `2px solid #cbd5e1`};background:${shade(x)};"></span>`).join("")}`).join("")}
          </div>`)}
        ${card({ x: 1150, y: 300, w: 300, rot: 4, pad: "24px 28px", shadow: VIOLET }, `
          ${label("PUNCAK ANDA")}<div style="font-size:40px;font-weight:800;margin-top:4px;">Kamis</div><div style="font-size:40px;font-weight:800;">19.00</div>
          <div style="font-size:18px;color:${MUTED};margin-top:6px;">bukan jam 9 pagi seperti kata riset global</div>`)}`,
    };
  },

  // Satu audiens dibagi ke dua versi tautan.
  "ab-testing-dengan-shortlink": () => ({
    theme,
    body: `
      ${card({ x: 140, y: 340, w: 300, pad: "26px 28px", radius: 20 }, `${label("AUDIENS")}<div style="font-size:34px;font-weight:800;">2.000 orang</div>`)}
      ${arrow(450, 380, 640, 220, { bend: -0.15 })}
      ${arrow(450, 420, 640, 600, { bend: 0.15 })}
      ${[["a", "Diskon 20%", 74, false, 140], ["b", "Gratis ongkir", 118, true, 520]].map(([v, t, n, win, y]) => card({ x: 660, y, w: 520, pad: "26px 30px", rot: win ? 1.5 : -1.5, shadow: win ? VIOLET : INK }, `
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="mono" style="font-size:26px;font-weight:700;">singkat.in/promo-${v}</span>
          ${win ? `<span class="pill" style="background:${VIOLET};color:#fff;">menang</span>` : ""}
        </div>
        <div style="font-size:20px;color:${MUTED};margin-top:4px;">Pesan: ${t}</div>
        <div style="display:flex;align-items:center;gap:16px;margin-top:16px;">
          <div style="flex:1;height:24px;border:3px solid ${INK};border-radius:12px;overflow:hidden;"><div style="width:${Math.round((n / 118) * 100)}%;height:100%;background:${win ? VIOLET : "var(--accent-soft)"};border-right:3px solid ${INK};"></div></div>
          <b style="font-size:26px;">${n} pembelian</b>
        </div>`)).join("")}
      ${sticky({ x: 1230, y: 330, w: 230, rot: 5, pad: "24px 22px" }, `<div style="font-size:21px;font-weight:700;line-height:1.35;">Jalankan minimal 7 hari, ubah satu hal saja.</div>`)}`,
  }),

  // Corong tayangan → klik, dikelilingi sembilan penyebab CTR rendah.
  "penyebab-ctr-rendah": () => {
    const causes = ["Ajakan tidak jelas", "Tautan tenggelam di teks", "Salah audiens", "Pratinjau tidak menarik",
      "Terlalu banyak pilihan", "Jam unggah keliru", "Domain tak dikenal", "Janji tak sesuai isi", "Tampilan rusak di HP"];
    const stage = (w, t, n, y, fill) => `
      <div class="abs" style="left:${440 - w / 2}px;top:${y}px;width:${w}px;height:120px;background:${fill};border:3px solid ${INK};
        clip-path:polygon(0 0,100% 0,${100 - 60 / w * 100}% 100%,${60 / w * 100}% 100%);"></div>
      <div class="abs" style="left:${440 - w / 2}px;top:${y + 26}px;width:${w}px;text-align:center;color:${fill === VIOLET ? "#fff" : INK};">
        <div style="font-size:18px;font-weight:600;">${t}</div><div style="font-size:34px;font-weight:800;">${n}</div></div>`;
    return {
      theme,
      body: `
        ${stage(620, "Tayangan", "10.000", 160, "#fff")}
        ${stage(500, "Dilihat sampai akhir", "3.400", 290, "var(--accent-soft)")}
        ${stage(380, "Klik", "120", 420, VIOLET)}
        ${badge({ x: 340, y: 600, rot: -6 }, "1,2%", "CTR", { size: 190 })}
        <div class="abs" style="left:800px;top:130px;width:680px;display:flex;flex-wrap:wrap;gap:16px;">
          ${causes.map((c, i) => `<span class="pill" style="height:58px;font-size:22px;padding:0 24px;transform:rotate(${(i % 3) - 1}deg);box-shadow:5px 5px 0 ${INK};">
            <span style="width:30px;height:30px;border-radius:50%;background:${VIOLET};color:#fff;font-size:16px;display:inline-flex;align-items:center;justify-content:center;margin-right:12px;">${i + 1}</span>${c}</span>`).join("")}
        </div>`,
    };
  },

  // Dua lingkaran yang saling mengisi titik buta.
  "shortlink-dengan-google-analytics": () => ({
    theme,
    body: `
      <div class="abs" style="left:200px;top:130px;width:560px;height:560px;border-radius:50%;background:var(--accent-soft);border:3px solid ${INK};"></div>
      <div class="abs" style="left:600px;top:130px;width:560px;height:560px;border-radius:50%;background:rgba(124,58,237,.18);border:3px solid ${INK};"></div>
      ${at({ x: 270, y: 300, w: 300 }, `<div style="font-size:32px;font-weight:800;">singkat.in</div><div style="font-size:21px;line-height:1.45;margin-top:8px;">Klik sebelum tiba: dari kanal mana, perangkat apa, termasuk yang batal.</div>`)}
      ${at({ x: 860, y: 300, w: 270 }, `<div style="font-size:32px;font-weight:800;">Google Analytics</div><div style="font-size:21px;line-height:1.45;margin-top:8px;">Perilaku setelah tiba: halaman dibaca, pembelian, durasi.</div>`)}
      <div class="abs" style="left:620px;top:350px;width:120px;text-align:center;">
        <div style="padding:10px 0;border:3px solid ${INK};border-radius:14px;background:#fff;font-weight:800;font-size:24px;box-shadow:6px 6px 0 ${INK};">UTM</div>
        <div style="font-size:16px;font-weight:600;margin-top:8px;">penyambung</div>
      </div>
      ${card({ x: 1200, y: 560, w: 260, rot: 4, pad: "20px 24px" }, `<div style="font-size:21px;font-weight:700;line-height:1.35;">Angkanya memang tidak akan sama persis.</div>`)}`,
  }),

  // Lima parameter UTM dibedah dari sebuah alamat.
  "panduan-utm-parameter": () => {
    const params = [
      ["utm_source", "instagram", "Dari mana?"], ["utm_medium", "story", "Lewat format apa?"],
      ["utm_campaign", "lebaran", "Kampanye yang mana?"], ["utm_content", "video-2", "Materi yang mana?"],
      ["utm_term", "nastar", "Kata kunci (iklan)"],
    ];
    return {
      theme,
      body: `
        ${card({ x: 120, y: 150, w: 1360, pad: "30px 34px", rot: -0.5 }, `
          <div class="mono" style="font-size:25px;white-space:nowrap;overflow:hidden;">tokobunda.co.id/nastar<span style="color:${MUTED}">?</span>${params.map(([k, v], i) =>
            `${i ? `<span style="color:${MUTED}">&amp;</span>` : ""}<span style="color:${VIOLET};font-weight:700;">${k}</span>=${v}`).join("")}</div>`)}
        ${params.map(([k, v, q], i) => card({ x: 130 + i * 272, y: 360 + (i % 2) * 70, w: 248, pad: "28px 24px", rot: (i % 2 ? 2 : -2), radius: 18 }, `
          <div style="font-size:15px;font-weight:700;letter-spacing:1px;color:${MUTED};">${i + 1} / 5</div>
          <div class="mono" style="font-size:21px;font-weight:700;color:${VIOLET};margin-top:8px;">${k}</div>
          <div class="mono" style="font-size:26px;font-weight:700;margin-top:4px;">${v}</div>
          <div style="border-top:2px dashed ${INK};margin:14px 0 10px;"></div>
          <div style="font-size:21px;font-weight:600;line-height:1.3;">${q}</div>`)).join("")}
        ${at({ x: 140, y: 740 }, `<div style="font-size:22px;color:${MUTED};">Tiga yang pertama wajib. Dua sisanya opsional.</div>`)}`,
    };
  },

  // Papan kampanye: tiap kanal punya tautan sendiri, hasil dan biaya per hasil.
  "mengukur-performa-kampanye-shortlink": () => {
    const rows = [
      ["Instagram", "lebaran-ig", 1840, 46, "Rp21.700"], ["WhatsApp", "lebaran-wa", 960, 58, "Rp8.600"],
      ["Poster", "lebaran-poster", 310, 12, "Rp41.600"], ["Email", "lebaran-mail", 520, 19, "Rp13.100"],
    ];
    const best = 1;
    return {
      theme,
      body: `
        ${card({ x: 130, y: 120, w: 1100, pad: "32px 40px", rot: -1 }, `
          <div style="display:flex;justify-content:space-between;align-items:baseline;">
            <div style="font-size:30px;font-weight:700;">Kampanye Lebaran</div><div style="font-size:18px;color:${MUTED};">1 kanal = 1 tautan</div>
          </div>
          <div style="display:flex;font-size:16px;font-weight:600;letter-spacing:1.5px;color:${MUTED};margin-top:22px;">
            <span style="width:180px;">KANAL</span><span style="flex:1;">TAUTAN</span><span style="width:120px;text-align:right;">KLIK</span><span style="width:130px;text-align:right;">PESANAN</span><span style="width:190px;text-align:right;">BIAYA/PESANAN</span>
          </div>
          ${rows.map((r, i) => `
            <div style="display:flex;align-items:center;font-size:22px;padding:18px 12px;margin:10px -12px 0;border-radius:14px;${i === best ? `background:var(--accent-soft);border:3px solid ${INK};` : "border-top:2px solid #e2e8f0;"}">
              <span style="width:180px;font-weight:700;">${r[0]}</span><span class="mono" style="flex:1;font-size:19px;">singkat.in/${r[1]}</span>
              <span style="width:120px;text-align:right;">${fmt(r[2])}</span><span style="width:130px;text-align:right;font-weight:700;">${r[3]}</span>
              <span style="width:190px;text-align:right;font-weight:700;">${r[4]}</span>
            </div>`).join("")}`)}
        ${badge({ x: 1220, y: 380, rot: 8 }, "WA", "termurah per pesanan", { size: 210 })}`,
    };
  },

  "membaca-statistik-klik": (a, h) => SCENES.Analitik(a, h),
};

export default scenes;
