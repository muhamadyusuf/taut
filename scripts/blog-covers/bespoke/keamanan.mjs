import {
  INK, MUTED, GOOD, BAD, THEMES, card, at, label, badge, arrow, line, phone, browser, ICON,
} from "../kit.mjs";
import { SCENES } from "../scenes.mjs";

const theme = THEMES.Keamanan;

const scenes = {
  // Dokumen kebijakan: yang boleh dan yang tidak.
  "kebijakan-konten-shortlink": () => {
    const ok = ["Katalog & toko online", "Formulir pendaftaran", "Materi kuliah & jurnal", "Undangan acara"];
    const no = ["Halaman login palsu", "Undian & hadiah bohong", "Unduhan berisi malware", "Judi & pinjaman ilegal"];
    const col = (title, items, good) => `
      <div style="flex:1;">
        <div style="font-size:22px;font-weight:800;color:${good ? GOOD : BAD};">${title}</div>
        ${items.map((t) => `<div style="display:flex;align-items:center;gap:12px;margin-top:16px;font-size:21px;">${good ? ICON.check() : ICON.cross()}${t}</div>`).join("")}
      </div>`;
    return {
      theme,
      body: `
        ${card({ x: 200, y: 90, w: 1000, pad: "44px 50px", radius: 10, rot: -1 }, `
          ${label("KEBIJAKAN KONTEN · VERSI 2025")}
          <div style="font-size:40px;font-weight:800;margin-top:6px;">Apa yang boleh dipendekkan</div>
          <div style="border-top:3px solid ${INK};margin:24px 0 10px;"></div>
          <div style="display:flex;gap:40px;">${col("Boleh", ok, true)}${col("Dinonaktifkan", no, false)}</div>`)}
        ${badge({ x: 1220, y: 520, rot: 10 }, "!", "dicek otomatis<br>tiap tautan", { size: 200, bg: BAD })}`,
    };
  },

  // Login dengan kode dua langkah + daftar sesi aktif.
  "keamanan-akun-dashboard-link": () => ({
    theme,
    body: `
      ${card({ x: 170, y: 130, w: 560, pad: "40px 44px", rot: -2 }, `
        ${label("VERIFIKASI DUA LANGKAH")}
        <div style="font-size:30px;font-weight:700;margin-top:8px;">Masukkan kode dari aplikasi autentikator</div>
        <div style="display:flex;gap:12px;margin-top:28px;">${"482913".split("").map((d, i) => `<span style="width:64px;height:84px;border:3px solid ${INK};border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:40px;font-weight:800;${i === 3 ? "margin-left:16px;" : ""}">${d}</span>`).join("")}</div>
        <div style="margin-top:30px;height:66px;border:3px solid ${INK};border-radius:16px;background:${INK};color:#fff;font-weight:700;font-size:22px;display:flex;align-items:center;justify-content:center;">Masuk</div>`)}
      ${card({ x: 820, y: 220, w: 560, pad: "30px 34px", rot: 2 }, `
        ${label("SESI AKTIF")}
        ${[["MacBook · Bandung", "sesi ini", true], ["Android · Bandung", "2 jam lalu", true], ["Windows · lokasi tak dikenal", "kemarin 02.14", false]].map(([d, t, ok]) => `
          <div style="display:flex;align-items:center;gap:14px;margin-top:18px;padding:14px 16px;border:2.5px solid ${ok ? "#cbd5e1" : BAD};border-radius:14px;${ok ? "" : "background:#fff1f2;"}">
            ${ok ? ICON.check() : ICON.cross()}<div style="flex:1;"><div style="font-size:20px;font-weight:700;">${d}</div><div style="font-size:16px;color:${MUTED};">${t}</div></div>
            ${ok ? "" : `<span class="pill" style="height:40px;font-size:16px;background:${BAD};color:#fff;">Keluarkan</span>`}
          </div>`).join("")}`)}`,
  }),

  // Brosur lama → tujuan sudah 404, atau diarahkan ulang ke halaman terbaru.
  "menghindari-link-kedaluwarsa-cetak": () => ({
    theme,
    body: `
      ${card({ x: 140, y: 230, w: 330, h: 420, rot: -6, pad: "30px 28px", radius: 8 }, `
        ${label("BROSUR · 2022")}
        <div style="font-size:30px;font-weight:800;margin-top:8px;line-height:1.15;">Kursus Menjahit Ibu Ani</div>
        <div style="height:110px;border:2.5px dashed #94a3b8;border-radius:10px;margin-top:20px;"></div>
        <div class="mono" style="font-size:19px;font-weight:700;margin-top:20px;">singkat.in/kursus-ani</div>`)}
      ${arrow(500, 380, 660, 230, { bend: -0.2 })}
      ${arrow(500, 470, 660, 590, { bend: 0.2 })}
      ${browser({ x: 690, y: 90, w: 640, rot: 2, tint: "#f7cfcf" }, "", `
        <div style="display:flex;align-items:center;gap:18px;">${ICON.cross(BAD, 46)}<div><div style="font-size:44px;font-weight:800;">404</div><div style="font-size:20px;color:${MUTED};">Halaman tidak ditemukan</div></div></div>`)}
      ${browser({ x: 700, y: 470, w: 640, rot: -1.5, tint: "#c6eed5", shadow: GOOD }, "", `
        <div style="display:flex;align-items:center;gap:18px;">${ICON.check(GOOD, 46)}<div><div style="font-size:30px;font-weight:800;">Jadwal kursus 2025</div><div style="font-size:20px;color:${MUTED};">tujuan diperbarui, brosur tetap berlaku</div></div></div>`)}
      ${at({ x: 140, y: 720 }, `<div style="font-size:22px;color:${MUTED};max-width:480px;">3 tahun kemudian, seseorang memindai brosur ini…</div>`)}`,
  }),

  // Garis antara yang wajar diukur dan yang sebaiknya tidak.
  "etika-melacak-klik": () => {
    const col = (x, title, items, good, rot) => card({ x, y: 160, w: 520, pad: "34px 38px", rot, shadow: good ? INK : BAD }, `
      <div style="font-size:30px;font-weight:800;">${title}</div>
      ${items.map((t) => `<div style="display:flex;align-items:center;gap:14px;margin-top:18px;font-size:23px;">${good ? ICON.check() : ICON.cross()}${t}</div>`).join("")}`);
    return {
      theme,
      body: `
        ${col(140, "Wajar diukur", ["Jumlah klik", "Negara & kota", "Jenis perangkat", "Sumber rujukan"], true, -2)}
        <div class="abs" style="left:768px;top:90px;width:0;height:700px;border-left:6px dashed ${BAD};"></div>
        <div class="abs" style="left:700px;top:60px;padding:6px 16px;background:${BAD};color:#fff;border:3px solid ${INK};border-radius:999px;font-weight:800;font-size:18px;transform:rotate(-3deg);">GARIS</div>
        ${col(850, "Jangan dilewati", ["Identitas pribadi", "Lokasi persis", "Riwayat lintas situs", "Data tanpa izin"], false, 2)}`,
    };
  },

  // Pesan sudah terkirim dengan tautan keliru; tujuannya diganti dari dasbor.
  "menonaktifkan-link-salah-sebar": () => ({
    theme,
    body: `
      ${card({ x: 140, y: 150, w: 560, pad: "28px 30px", rot: -2, bg: "#f1f5f9" }, `
        ${label("TERKIRIM KE 248 PELANGGAN")}
        <div style="margin-top:14px;background:#dcfce7;border:3px solid ${INK};border-radius:18px 18px 6px 18px;padding:16px 18px;font-size:20px;line-height:1.45;">
          Harga spesial reseller bulan ini ada di sini ya: <span class="mono" style="font-weight:700;color:#1d4ed8;">singkat.in/harga-grosir</span>
          <div style="text-align:right;font-size:14px;color:${MUTED};margin-top:4px;">10.03 ✓✓</div>
        </div>
        <div style="display:flex;align-items:center;gap:12px;margin-top:18px;font-size:20px;font-weight:700;color:${BAD};">${ICON.cross()}Seharusnya hanya untuk reseller</div>`)}
      ${arrow(720, 380, 820, 380, { bend: -0.3 })}
      ${card({ x: 840, y: 130, w: 560, pad: "30px 34px", rot: 2 }, `
        <div class="mono" style="font-size:24px;font-weight:700;">singkat.in/harga-grosir</div>
        ${label("TUJUAN", "margin-top:22px;")}
        <div class="mono" style="font-size:19px;margin-top:8px;padding:12px 14px;border:2.5px solid ${INK};border-radius:12px;text-decoration:line-through;color:${MUTED};">drive…/harga-grosir-reseller.pdf</div>
        <div class="mono" style="font-size:19px;margin-top:10px;padding:12px 14px;border:3px solid ${INK};border-radius:12px;background:#dcfce7;font-weight:700;">tokobunda.co.id/katalog</div>
        <div style="margin-top:22px;height:62px;border:3px solid ${INK};border-radius:16px;background:${INK};color:#fff;font-weight:700;font-size:21px;display:flex;align-items:center;justify-content:center;">Simpan tujuan baru</div>`)}
      ${at({ x: 860, y: 640 }, `<div style="font-size:21px;color:${MUTED};max-width:520px;">Pesan tidak bisa ditarik. Tujuannya bisa.</div>`)}`,
  }),

  // Linimasa: laporan masuk → ditinjau → dinonaktifkan → dipulihkan.
  "link-dilaporkan-spam": () => {
    const steps = [["14 laporan masuk", "Senin 08.10", BAD], ["Ditinjau tim", "Senin 09.30", "#f59e0b"], ["Dinonaktifkan sementara", "Senin 09.45", BAD], ["Banding diterima", "Selasa 14.00", GOOD]];
    return {
      theme,
      body: `
        ${at({ x: 150, y: 110 }, `${label("STATUS TAUTAN")}<div class="mono" style="font-size:38px;font-weight:800;margin-top:6px;">singkat.in/promo-mei</div>`)}
        <div class="abs" style="left:200px;top:470px;width:1100px;height:6px;background:${INK};border-radius:3px;"></div>
        ${steps.map(([t, d, c], i) => `
          <div class="abs" style="left:${200 + i * 366 - 26}px;top:${470 - 23}px;width:52px;height:52px;border-radius:50%;background:${c};border:3px solid ${INK};"></div>
          ${card({ x: 200 + i * 366 - 150, y: i % 2 ? 540 : 250, w: 300, pad: "20px 22px", radius: 18, rot: i % 2 ? 2 : -2 }, `<div style="font-size:23px;font-weight:800;line-height:1.25;">${t}</div><div style="font-size:17px;color:${MUTED};margin-top:4px;">${d}</div>`)}`).join("")}`,
    };
  },

  // Data yang disimpan vs tidak disimpan tentang pengunjung.
  "melindungi-data-pengunjung-shortlink": () => ({
    theme,
    body: `
      ${card({ x: 170, y: 140, w: 600, pad: "34px 40px", rot: -2 }, `
        ${label("YANG KAMI CATAT DARI SETIAP KLIK")}
        ${[["Waktu klik", true], ["Negara & kota", true], ["Jenis perangkat", true], ["Alamat IP utuh", false], ["Nama atau email", false]].map(([t, ok]) => `
          <div style="display:flex;align-items:center;justify-content:space-between;margin-top:18px;padding:14px 18px;border:2.5px solid ${ok ? "#cbd5e1" : INK};border-radius:14px;font-size:22px;${ok ? "" : "background:#f1f5f9;"}">
            <span style="${ok ? "" : `color:${MUTED};text-decoration:line-through;`}">${t}</span>${ok ? ICON.check() : `<span style="font-size:17px;font-weight:700;color:${MUTED};">tidak disimpan</span>`}
          </div>`).join("")}`)}
      <div class="abs" style="left:900px;top:170px;width:400px;height:360px;background:#fff;border:3px solid ${INK};border-radius:30px;box-shadow:12px 12px 0 ${INK};transform:rotate(3deg);">
        <div style="position:absolute;left:50%;top:-110px;width:200px;height:170px;margin-left:-100px;border:22px solid ${INK};border-bottom:none;border-radius:100px 100px 0 0;"></div>
        <div style="position:absolute;left:50%;top:110px;width:70px;height:70px;margin-left:-35px;border-radius:50%;background:${BAD};border:3px solid ${INK};"></div>
        <div style="position:absolute;left:50%;top:160px;width:26px;height:80px;margin-left:-13px;background:${BAD};border:3px solid ${INK};border-top:none;border-radius:0 0 10px 10px;"></div>
      </div>
      ${card({ x: 940, y: 590, w: 380, pad: "18px 22px", rot: -2 }, `<div style="font-size:20px;font-weight:700;line-height:1.35;">Sampaikan di kebijakan privasi Anda.</div>`)}`,
  }),

  "pentingnya-halaman-pratinjau-redirect": (a, h) => SCENES.Keamanan(a, h),

  // SMS penipuan dengan tanda bahaya yang dilingkari.
  "modus-penipuan-link-pendek": () => ({
    theme,
    body: `
      ${phone({ x: 260, y: 80, h: 740, rot: -3, screen: "#f8fafc" }, `
        <div style="padding:60px 20px 0;">
          <div style="text-align:center;font-size:16px;color:${MUTED};">+62 812-xxxx-0917</div>
          <div style="margin-top:22px;background:#e2e8f0;border:3px solid ${INK};border-radius:20px 20px 20px 6px;padding:16px 18px;font-size:19px;line-height:1.45;">
            SELAMAT! Nomor Anda terpilih memenangkan hadiah Rp25.000.000. Klaim sebelum pukul 23.59 hari ini:
            <div class="mono" style="font-weight:700;color:${BAD};margin-top:8px;word-break:break-all;">hadiah-undian-resmi.xyz/klaim</div>
          </div>
        </div>`)}
      ${[["Hadiah yang tak pernah Anda ikuti", 150], ["Tenggat yang mendesak", 330], ["Domain aneh, bukan milik lembaga resmi", 510]].map(([t, y], i) =>
        `${line(650, y + 40, 760, y + 40, { color: BAD, width: 4, dashed: true })}
         ${card({ x: 770, y, w: 560, pad: "20px 24px", radius: 18, rot: i % 2 ? 2 : -2, shadow: BAD }, `<div style="display:flex;align-items:center;gap:14px;font-size:23px;font-weight:700;">${ICON.cross(BAD, 32)}${t}</div>`)}`).join("")}`,
  }),

  // Kaca pembesar: domain asli vs domain tiruan.
  "mengecek-keamanan-shortlink": () => ({
    theme,
    body: `
      ${card({ x: 150, y: 150, w: 760, pad: "30px 36px", rot: -1 }, `
        ${label("TUJUAN SEBENARNYA")}
        <div style="display:flex;align-items:center;gap:14px;margin-top:16px;padding:16px 18px;border:3px solid ${INK};border-radius:14px;">${ICON.check()}<span class="mono" style="font-size:26px;font-weight:700;">tokobunda.co.id/katalog</span></div>
        <div style="display:flex;align-items:center;gap:14px;margin-top:14px;padding:16px 18px;border:3px solid ${BAD};border-radius:14px;background:#fff1f2;">${ICON.cross()}<span class="mono" style="font-size:26px;font-weight:700;">tokobunda.co.id.<span style="color:${BAD};">hadiah.xyz</span>/katalog</span></div>`)}
      <div class="abs" style="left:470px;top:440px;width:300px;height:300px;border-radius:50%;border:16px solid ${INK};background:#fff;box-shadow:10px 10px 0 ${INK};
        display:flex;align-items:center;justify-content:center;"><span class="mono" style="font-size:34px;font-weight:800;color:${BAD};">.hadiah.xyz</span></div>
      <div class="abs" style="left:715px;top:700px;width:150px;height:38px;background:${INK};border-radius:19px;transform:rotate(40deg);transform-origin:left center;"></div>
      ${line(615, 385, 610, 440, { color: BAD, width: 4, dashed: true })}
      ${card({ x: 1040, y: 160, w: 400, pad: "26px 30px", rot: 3 }, `
        ${label("SEBELUM MENGEKLIK")}
        ${["Buka halaman pratinjau", "Baca domain dari kanan", "Curigai yang mendesak"].map((t, i) => `<div style="display:flex;align-items:center;gap:12px;margin-top:14px;font-size:20px;"><span style="width:32px;height:32px;border-radius:50%;background:${BAD};color:#fff;font-weight:800;font-size:16px;display:flex;align-items:center;justify-content:center;flex:none;">${i + 1}</span>${t}</div>`).join("")}`)}`,
  }),
};

export default scenes;
