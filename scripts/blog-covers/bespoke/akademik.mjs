import {
  INK, MUTED, GOOD, BAD, THEMES, card, at, label, badge, arrow, line, phone, ICON,
} from "../kit.mjs";
import { SCENES } from "../scenes.mjs";

const theme = THEMES.Akademik;
const BLUE = "#1d4ed8";
const url = (slug) => `https://singkat.in/blog/${slug}`;

const scenes = {
  // Belasan formulir yang tercecer vs satu pintu masuk.
  "digitalisasi-administrasi-kampus": () => {
    const forms = ["Form cuti", "Surat aktif", "Legalisir", "KRS susulan", "Beasiswa", "Wisuda", "Transkrip", "Bebas pustaka"];
    return {
      theme,
      body: `
        ${forms.map((f, i) => card({ x: 120 + (i % 3) * 140 + (i % 2) * 20, y: 140 + Math.floor(i / 3) * 170 + (i % 3) * 18, w: 210, pad: "16px 18px", radius: 10, rot: ((i * 13) % 17) - 8 }, `
          <div style="font-size:19px;font-weight:700;">${f}</div><div style="height:10px;width:80%;background:#e2e8f0;border-radius:5px;margin-top:12px;"></div>`)).join("")}
        ${at({ x: 140, y: 720 }, `<div style="font-size:21px;color:${MUTED};">12 tautan di 5 grup berbeda</div>`)}
        ${arrow(640, 440, 760, 440, { bend: -0.3 })}
        ${card({ x: 790, y: 120, w: 600, pad: "34px 38px", rot: 2, shadow: BLUE }, `
          ${label("SATU PINTU MASUK")}
          <div class="mono" style="font-size:32px;font-weight:800;margin-top:8px;">singkat.in/akademik</div>
          ${["Surat & legalisir", "Cuti & aktif kembali", "Beasiswa", "Wisuda"].map((t, i) => `
            <div style="display:flex;align-items:center;justify-content:space-between;margin-top:14px;padding:16px 18px;border:2.5px solid ${INK};border-radius:14px;font-size:21px;font-weight:600;${i === 0 ? "background:var(--accent-soft);" : ""}">${t}<span style="font-size:24px;">›</span></div>`).join("")}`)}`,
    };
  },

  // Rujukan jurnal panjang vs tautan pendek yang bisa diucapkan saat presentasi.
  "membagikan-jurnal-tanpa-link-panjang": () => ({
    theme,
    body: `
      ${card({ x: 140, y: 110, w: 760, pad: "34px 40px", rot: -1, radius: 8 }, `
        ${label("DAFTAR PUSTAKA")}
        <div style="font-size:21px;line-height:1.55;margin-top:14px;">Wulandari, S., &amp; Prakoso, A. (2024). Dampak perubahan iklim terhadap produktivitas padi di Jawa Tengah. <i>Jurnal Agroteknologi Tropika</i>, 12(3), 214–229.</div>
        <div class="mono" style="font-size:17px;line-height:1.5;margin-top:12px;color:${MUTED};word-break:break-all;">https://journal.univ-contoh.ac.id/index.php/agro/article/view/2187/1543?download=true&amp;ref=scholar</div>`)}
      ${card({ x: 220, y: 480, w: 640, h: 300, pad: "30px 36px", rot: 1.5, bg: BLUE }, `
        <div style="color:#fff;font-size:30px;font-weight:800;">Sesi 3 · Hasil Penelitian</div>
        <div style="color:#fff;opacity:.85;font-size:19px;margin-top:6px;">Bacaan lengkap untuk peserta:</div>
        <div class="mono" style="color:#fff;font-size:40px;font-weight:800;margin-top:30px;">singkat.in/jurnal-iklim</div>`)}
      ${card({ x: 960, y: 330, w: 450, pad: "24px 28px", rot: 3, radius: 28 }, `
        <div style="font-size:24px;font-weight:700;line-height:1.4;">“Silakan buka <span style="color:${BLUE};">singkat titik in, garis miring, jurnal-iklim</span>.”</div>`)}`,
  }),

  // Pesan beasiswa yang diteruskan berkali-kali; tautannya tetap bermakna.
  "link-pendek-beasiswa-lomba": () => ({
    theme,
    body: `
      ${[0, 1].map((i) => card({ x: 200 + i * 40, y: 160 + i * 25, w: 720, h: 330, pad: "0", rot: -4 + i * 2, bg: "#f1f5f9" }, "")).join("")}
      ${card({ x: 280, y: 210, w: 720, pad: "30px 36px", rot: 1 }, `
        <div style="font-size:16px;font-weight:700;color:${MUTED};font-style:italic;">↪ Diteruskan berkali-kali</div>
        <div style="font-size:23px;line-height:1.5;margin-top:12px;">Info beasiswa unggulan untuk mahasiswa S1 semester 3–6. Tunjangan Rp1.500.000/bulan, pendaftaran sampai 30 Mei.</div>
        <div class="mono" style="font-size:30px;font-weight:800;color:${BLUE};margin-top:18px;">singkat.in/beasiswa-unggulan-2025</div>
        <div style="display:flex;align-items:center;gap:12px;font-size:20px;margin-top:16px;">${ICON.check()}Masih jelas isinya walau konteks pesan hilang</div>`)}
      ${badge({ x: 1130, y: 150, rot: 8 }, "×37", "diteruskan", { size: 220, bg: BLUE })}
      ${card({ x: 1080, y: 470, w: 360, pad: "20px 24px", rot: -3, shadow: BAD }, `<div class="mono" style="font-size:24px;font-weight:700;color:${MUTED};text-decoration:line-through;">singkat.in/bsw1</div><div style="font-size:18px;color:${MUTED};margin-top:4px;">beasiswa apa? tahun berapa?</div>`)}`,
  }),

  // Serah terima kepengurusan: tautan tetap, pengurus berganti.
  "tautan-kegiatan-organisasi-mahasiswa": () => ({
    theme,
    body: `
      ${card({ x: 140, y: 170, w: 330, pad: "26px 28px", rot: -4 }, `${label("PENGURUS 2024")}<div style="font-size:28px;font-weight:800;margin-top:6px;">Ketua: Bima</div><div style="font-size:19px;color:${MUTED};">masa bakti selesai</div>`)}
      ${card({ x: 1080, y: 170, w: 330, pad: "26px 28px", rot: 4, shadow: BLUE }, `${label("PENGURUS 2025")}<div style="font-size:28px;font-weight:800;margin-top:6px;">Ketua: Laras</div><div style="font-size:19px;color:${MUTED};">mulai menjabat</div>`)}
      ${card({ x: 480, y: 330, w: 620, pad: "30px 36px", rot: -1, bg: "#fde68a" }, `
        <div style="font-size:16px;font-weight:700;letter-spacing:2px;">MAP SERAH TERIMA</div>
        ${[["hima-daftar", "Pendaftaran anggota"], ["hima-proposal", "Arsip proposal"], ["hima-notulen", "Notulen rapat"], ["hima-dok", "Dokumentasi acara"]].map(([s, t]) => `
          <div style="display:flex;justify-content:space-between;margin-top:14px;padding:14px 18px;background:#fff;border:2.5px solid ${INK};border-radius:12px;font-size:20px;">
            <span>${t}</span><span class="mono" style="font-weight:700;">singkat.in/${s}</span></div>`).join("")}`)}
      ${arrow(470, 260, 560, 330, { bend: -0.2 })}
      ${arrow(1020, 330, 1090, 270, { bend: -0.2 })}`,
  }),

  // Poster ilmiah A0 dengan QR di pojok, dibaca sambil berdiri.
  "link-pendek-poster-ilmiah": (a, { qrSvg }) => ({
    theme,
    body: `
      ${card({ x: 330, y: 50, w: 640, h: 800, pad: "34px 36px", radius: 6 }, `
        <div style="font-size:30px;font-weight:800;line-height:1.2;">Model Prediksi Curah Hujan Berbasis Data Satelit</div>
        <div style="font-size:17px;color:${MUTED};margin-top:6px;">S. Wulandari · Universitas Contoh</div>
        <div style="display:flex;gap:18px;margin-top:24px;">
          <div style="flex:1;">${["Abstrak", "Metode"].map((h) => `<div style="font-size:18px;font-weight:800;color:${BLUE};margin-top:12px;">${h}</div>${[92, 85, 88, 70].map((w) => `<div style="height:9px;width:${w}%;background:#e2e8f0;border-radius:4px;margin-top:8px;"></div>`).join("")}`).join("")}</div>
          <div style="flex:1;"><div style="font-size:18px;font-weight:800;color:${BLUE};margin-top:12px;">Hasil</div>
            <div style="display:flex;gap:8px;align-items:flex-end;height:170px;margin-top:10px;">${[40, 70, 55, 100, 85].map((h) => `<div style="flex:1;height:${h}%;background:var(--accent-soft);border:2.5px solid ${INK};border-radius:6px 6px 2px 2px;"></div>`).join("")}</div></div>
        </div>
        <div style="position:absolute;right:30px;bottom:30px;display:flex;align-items:center;gap:16px;padding:14px;border:3px solid ${INK};border-radius:14px;background:#fff;">
          ${qrSvg(url(a.slug), 140)}<div><div style="font-size:16px;font-weight:700;">Makalah & data</div><div class="mono" style="font-size:18px;font-weight:800;">singkat.in/poster-hujan</div></div>
        </div>`)}
      <div class="abs" style="left:1080px;top:90px;width:0;height:700px;border-left:4px dashed ${INK};"></div>
      ${at({ x: 1100, y: 400 }, `<div style="font-size:44px;font-weight:800;">±1,5 m</div><div style="font-size:20px;color:${MUTED};max-width:240px;">jarak pembaca berdiri di sesi poster</div>`)}`,
  }),

  "mengelola-link-tugas-mata-kuliah": (a, h) => SCENES.Akademik(a, h),

  // Formulir kuesioner + tingkat respons.
  "link-pendek-kuesioner-penelitian": () => {
    const pct = 78, r = 90, c = 2 * Math.PI * r;
    return {
      theme,
      body: `
        ${card({ x: 140, y: 110, w: 680, pad: "0", rot: -1.5, style: "overflow:hidden;" }, `
          <div style="height:22px;background:${BLUE};border-bottom:3px solid ${INK};"></div>
          <div style="padding:30px 36px;">
            <div style="font-size:30px;font-weight:800;">Survei Kepuasan Layanan Perpustakaan</div>
            <div style="font-size:18px;color:${MUTED};margin-top:4px;">±5 menit · anonim · untuk skripsi</div>
            ${["Seberapa sering Anda berkunjung?", "Seberapa mudah mencari buku?"].map((q) => `
              <div style="margin-top:22px;font-size:21px;font-weight:600;">${q}</div>
              <div style="display:flex;gap:12px;margin-top:10px;">${[1, 2, 3, 4, 5].map((n) => `<span style="width:46px;height:46px;border-radius:50%;border:2.5px solid ${INK};display:flex;align-items:center;justify-content:center;font-weight:700;${n === 4 ? `background:${BLUE};color:#fff;` : ""}">${n}</span>`).join("")}</div>`).join("")}
          </div>`)}
        <div class="abs" style="left:930px;top:130px;width:300px;height:300px;">
          <svg width="300" height="300" viewBox="0 0 300 300"><circle cx="150" cy="150" r="${r}" fill="#fff" stroke="${INK}" stroke-width="3"/>
            <circle cx="150" cy="150" r="${r}" fill="none" stroke="var(--accent-soft)" stroke-width="34"/>
            <circle cx="150" cy="150" r="${r}" fill="none" stroke="${BLUE}" stroke-width="34" stroke-dasharray="${(pct / 100) * c} ${c}" transform="rotate(-90 150 150)"/></svg>
          <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;"><span style="font-size:52px;font-weight:800;">${pct}%</span><span style="font-size:17px;color:${MUTED};">312 / 400</span></div>
        </div>
        ${card({ x: 900, y: 500, w: 450, pad: "22px 26px", rot: 2 }, `${label("DIBAGIKAN SEBAGAI")}<div class="mono" style="font-size:26px;font-weight:800;margin-top:6px;">singkat.in/survei-perpus</div>`)}`,
    };
  },

  // Ruang kuliah bertingkat dengan QR besar di layar proyektor.
  "qr-code-absensi-kelas-besar": (a, { qrSvg }) => ({
    theme,
    body: `
      <div class="abs" style="left:500px;top:60px;width:600px;height:400px;background:#fff;border:3px solid ${INK};border-radius:10px;box-shadow:10px 10px 0 ${INK};display:flex;align-items:center;gap:30px;padding:30px 40px;">
        ${qrSvg(url(a.slug), 300)}
        <div><div style="font-size:18px;font-weight:700;color:${MUTED};letter-spacing:2px;">PRESENSI</div><div style="font-size:30px;font-weight:800;line-height:1.2;margin-top:6px;">Pengantar Ekonomi</div><div style="font-size:20px;margin-top:8px;">Berlaku 10 menit</div></div>
      </div>
      ${[0, 1, 2, 3].map((row) => `
        <div class="abs" style="left:${250 - row * 60}px;top:${520 + row * 80}px;width:${1100 + row * 120}px;height:14px;background:#cbd5e1;border:2.5px solid ${INK};border-radius:7px;"></div>
        ${Array.from({ length: 14 + row * 2 }, (_, i) => `<span class="abs" style="left:${270 - row * 60 + i * 72}px;top:${486 + row * 80}px;width:34px;height:34px;border-radius:50%;border:2.5px solid ${INK};background:${(i * 7 + row) % 5 === 0 ? "#fff" : BLUE};"></span>`).join("")}`).join("")}
      ${card({ x: 1140, y: 100, w: 290, pad: "22px 24px", rot: 4 }, `<div style="font-size:44px;font-weight:800;">412</div><div style="font-size:19px;color:${MUTED};">mahasiswa tercatat dalam 3 menit</div>`)}`,
  }),

  // Alamat tetap per mata kuliah, isinya berganti tiap semester.
  "membagikan-materi-kuliah-satu-tautan": () => ({
    theme,
    body: `
      ${at({ x: 150, y: 100 }, `${label("SATU ALAMAT PER MATA KULIAH")}<div class="mono" style="font-size:52px;font-weight:800;margin-top:6px;">singkat.in/basis-data</div>`)}
      ${["Ganjil 2023/24", "Ganjil 2024/25", "Ganjil 2025/26"].map((s, i) => `
        ${line(390 + i * 410, 260, 390 + i * 410, 330, { dashed: true })}
        ${card({ x: 160 + i * 410, y: 340, w: 360, pad: "26px 28px", rot: (i - 1) * 2, bg: i === 2 ? "var(--accent-soft)" : "#fff" }, `
          <div style="font-size:16px;font-weight:700;letter-spacing:1.5px;color:${MUTED};">SEMESTER</div>
          <div style="font-size:26px;font-weight:800;margin-top:4px;">${s}</div>
          ${["Slide pertemuan 1–14", "Tugas & kuis", `Rekaman kuliah ${2023 + i}`].map((t) => `<div style="display:flex;align-items:center;gap:10px;margin-top:12px;font-size:19px;">${ICON.check(i === 2 ? BLUE : "#94a3b8", 24)}${t}</div>`).join("")}`)}`).join("")}
      ${at({ x: 160, y: 720 }, `<div style="font-size:21px;color:${MUTED};">Mahasiswa angkatan baru memakai alamat yang sama dengan kakak tingkatnya.</div>`)}`,
  }),

  // Papan tulis dengan tautan presensi + ponsel konfirmasi.
  "link-pendek-presensi-kuliah": () => ({
    theme,
    body: `
      <div class="abs" style="left:130px;top:110px;width:820px;height:520px;background:#14532d;border:14px solid #92400e;border-radius:10px;box-shadow:10px 10px 0 ${INK};padding:40px 50px;color:#f8fafc;">
        <div style="font-size:30px;opacity:.85;">Statistika Dasar — Kelas B</div>
        <div style="font-size:26px;margin-top:10px;opacity:.85;">Presensi dibuka 07.50–08.05</div>
        <div class="mono" style="font-size:50px;font-weight:700;margin-top:60px;white-space:nowrap;">singkat.in/hadir-stat-b</div>
        <div style="position:absolute;left:50px;bottom:34px;width:160px;height:20px;background:#f8fafc;border-radius:6px;opacity:.8;"></div>
      </div>
      ${phone({ x: 1030, y: 110, h: 600, w: 330, rot: 5 }, `
        <div style="padding:70px 24px 0;text-align:center;">
          <div style="width:110px;height:110px;margin:0 auto;border-radius:50%;background:${GOOD};border:3px solid ${INK};display:flex;align-items:center;justify-content:center;">
            <svg width="56" height="56" viewBox="0 0 26 26"><path d="M6 13.5l4.5 4.5L20 8" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
          <div style="font-size:28px;font-weight:800;margin-top:18px;">Presensi tercatat</div>
          <div style="font-size:18px;color:${MUTED};margin-top:4px;">Statistika Dasar · Kelas B</div>
          <div style="margin-top:22px;padding:14px;border:2.5px solid ${INK};border-radius:14px;font-size:22px;font-weight:700;">07.58 WIB</div>
        </div>`)}`,
  }),
};

export default scenes;
