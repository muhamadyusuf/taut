/**
 * Satu adegan per kategori. Setiap adegan mengembalikan { theme, body }:
 * theme mewarnai latar, body adalah HTML berposisi absolut di kanvas 1600×900.
 *
 * Aturan tata letak:
 * - Kanan bawah (x > 1280, y > 780) dikosongkan untuk logo.
 * - Konten penting berada dalam x 100–1500: daftar blog memotong sampul ke
 *   rasio 16:10, yang memangkas ±80px di kiri dan kanan.
 * - Semua teks adalah Bahasa Indonesia yang bermakna — tidak ada teks palsu.
 */

const BRAND = "#0193ff";

const DAYS = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];

/** Slug yang cukup pendek untuk ditampilkan besar di address bar. */
function shortSlug(slug, max = 14) {
  const parts = slug.split("-");
  let out = parts[0];
  for (const p of parts.slice(1)) {
    if ((out + "-" + p).length > max) break;
    out += "-" + p;
  }
  return out.slice(0, max);
}

const ACRONYMS = new Set(["umkm", "qr", "cv", "seo", "utm", "roi", "ctr", "x", "ab"]);

/** "umkm" → "UMKM", "kemasan produk" → "Kemasan Produk". */
const titleCase = (s) =>
  s.split(" ").map((w) => (ACRONYMS.has(w) ? w.toUpperCase() : w.charAt(0).toUpperCase() + w.slice(1))).join(" ");
const fmt = (n) => n.toLocaleString("id-ID");

// ---------------------------------------------------------------------------
// DASAR SHORTLINK — sebelum/sesudah: tautan panjang menjadi pendek
// ---------------------------------------------------------------------------
function dasarShortlink(a, { escapeHtml }) {
  const longUrl =
    `https://www.contoh-usaha.co.id/katalog/${a.slug}/detail?id=48213` +
    `&utm_source=instagram&utm_medium=bio&utm_campaign=promo-bulan-ini&ref=share`;
  const slug = shortSlug(a.slug);
  const shortUrl = `singkat.in/${slug}`;
  const saved = Math.round((1 - shortUrl.length / longUrl.length) * 100);

  const tags = (a.tags ?? []).slice(0, 3)
    .map((t) => `<span class="pill">${escapeHtml(t)}</span>`).join("");

  return {
    theme: { bg: "#e8f4ff", accent: BRAND, accentSoft: "#cfe8ff" },
    body: `
      <div class="abs card" style="left:150px;top:118px;width:1060px;padding:26px 34px;transform:rotate(-2.2deg);">
        <div style="display:flex;justify-content:space-between;font-size:17px;font-weight:600;letter-spacing:2px;color:var(--muted);">
          <span>SEBELUM</span><span>${longUrl.length} KARAKTER</span>
        </div>
        <div class="mono" style="margin-top:12px;font-size:25px;color:var(--muted);white-space:nowrap;overflow:hidden;
          -webkit-mask-image:linear-gradient(90deg,#000 70%,transparent);">${escapeHtml(longUrl)}</div>
      </div>

      <svg class="abs" style="left:520px;top:236px" width="160" height="150" viewBox="0 0 160 150" fill="none">
        <path d="M20 8 C 10 70, 60 110, 118 118" stroke="#1f2b3d" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 14"/>
        <path d="M100 98 L 124 119 L 98 136" stroke="#1f2b3d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>

      <div class="abs card" style="left:230px;top:372px;width:1000px;overflow:hidden;">
        <div style="height:62px;border-bottom:3px solid var(--line);display:flex;align-items:center;gap:12px;padding:0 26px;background:var(--accent-soft);">
          <span style="width:18px;height:18px;border-radius:50%;border:3px solid var(--line);background:#fff"></span>
          <span style="width:18px;height:18px;border-radius:50%;border:3px solid var(--line);background:#fff"></span>
          <span style="width:18px;height:18px;border-radius:50%;border:3px solid var(--line);background:#fff"></span>
          <span style="margin-left:auto;font-size:17px;font-weight:600;letter-spacing:2px;color:var(--ink)">SESUDAH · ${shortUrl.length} KARAKTER</span>
        </div>
        <div style="padding:34px 36px 36px;">
          <div style="display:flex;align-items:center;gap:20px;height:104px;padding:0 30px;border:3px solid var(--line);border-radius:999px;">
            <svg width="34" height="40" viewBox="0 0 34 40" fill="none">
              <rect x="3" y="17" width="28" height="20" rx="5" stroke="#1f2b3d" stroke-width="4"/>
              <path d="M9 17v-5a8 8 0 0 1 16 0v5" stroke="#1f2b3d" stroke-width="4"/>
            </svg>
            <span style="font-size:52px;font-weight:700;letter-spacing:-1px;white-space:nowrap;">singkat.in/<span style="color:var(--accent)">${escapeHtml(slug)}</span></span>
          </div>
          <div style="display:flex;gap:14px;margin-top:28px;">${tags}</div>
        </div>
      </div>

      <div class="abs" style="left:1262px;top:150px;width:230px;height:230px;border-radius:50%;background:var(--accent);
        border:3px solid var(--line);box-shadow:10px 10px 0 var(--line);transform:rotate(9deg);
        display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;">
        <span style="font-size:66px;font-weight:800;line-height:1;">−${saved}%</span>
        <span style="font-size:21px;font-weight:600;margin-top:6px;">lebih pendek</span>
      </div>`,
  };
}

// ---------------------------------------------------------------------------
// QR CODE — materi cetak dengan QR asli, dipindai ponsel
// ---------------------------------------------------------------------------
function qrCode(a, { qrSvg, escapeHtml }) {
  const target = `https://singkat.in/blog/${a.slug}`;
  const label = titleCase(a.tags?.find((t) => t !== "qr code") ?? "Pindai saya");

  return {
    theme: { bg: "#f3efe6", accent: "#1f2b3d", accentSoft: "#e4ddcd" },
    body: `
      <div class="abs card" style="left:200px;top:92px;width:540px;height:700px;overflow:hidden;transform:rotate(-3deg);">
        <div style="height:128px;background:${BRAND};border-bottom:3px solid var(--line);padding:26px 34px;color:#fff;">
          <div style="font-size:16px;font-weight:600;letter-spacing:3px;opacity:.9;">PINDAI UNTUK MEMBUKA</div>
          <div style="font-size:36px;font-weight:700;margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(label)}</div>
        </div>
        <div style="display:flex;justify-content:center;margin-top:52px;">
          <div style="padding:22px;border:3px solid var(--line);border-radius:22px;">${qrSvg(target, 330)}</div>
        </div>
        <div class="mono" style="text-align:center;margin-top:34px;font-size:22px;color:var(--muted);">singkat.in/blog/…</div>
      </div>

      <div class="abs" style="left:880px;top:118px;width:360px;height:664px;border-radius:56px;background:#1f2b3d;
        border:3px solid var(--line);box-shadow:12px 12px 0 ${BRAND};transform:rotate(7deg);padding:16px;">
        <div style="position:relative;width:100%;height:100%;border-radius:42px;background:#2b3a52;overflow:hidden;">
          <div style="position:absolute;left:50%;top:14px;width:96px;height:26px;margin-left:-48px;border-radius:14px;background:#1f2b3d;"></div>
          <div style="position:absolute;left:44px;top:110px;width:240px;height:240px;">
            ${["left:0;top:0;border-width:7px 0 0 7px;border-radius:18px 0 0 0",
               "right:0;top:0;border-width:7px 7px 0 0;border-radius:0 18px 0 0",
               "left:0;bottom:0;border-width:0 0 7px 7px;border-radius:0 0 0 18px",
               "right:0;bottom:0;border-width:0 7px 7px 0;border-radius:0 0 18px 0"]
              .map((s) => `<span style="position:absolute;width:58px;height:58px;border:solid #fff;${s}"></span>`).join("")}
            <div style="position:absolute;inset:34px;opacity:.55;">${qrSvg(target, 172, "#ffffff", "transparent")}</div>
            <div style="position:absolute;left:10px;right:10px;top:118px;height:4px;border-radius:2px;background:${BRAND};"></div>
          </div>
          <div style="position:absolute;left:22px;right:22px;top:420px;background:#fff;border-radius:22px;padding:18px 20px;
            border:3px solid var(--line);">
            <div style="font-size:15px;font-weight:600;letter-spacing:2px;color:var(--muted);">KODE QR TERDETEKSI</div>
            <div class="mono" style="font-size:19px;font-weight:700;margin-top:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">singkat.in/blog/${escapeHtml(shortSlug(a.slug, 10))}</div>
            <div style="margin-top:14px;height:46px;border-radius:999px;background:${BRAND};color:#fff;font-weight:700;font-size:19px;
              display:flex;align-items:center;justify-content:center;border:2.5px solid var(--line);">Buka tautan</div>
          </div>
        </div>
      </div>`,
  };
}

// ---------------------------------------------------------------------------
// ANALITIK — panel klik dengan angka yang konsisten satu sama lain
// ---------------------------------------------------------------------------
function analitik(a, { rand, escapeHtml }) {
  const n = 14;
  const base = 120 + Math.floor(rand() * 180);
  const values = Array.from({ length: n }, (_, i) =>
    Math.round(base * (0.55 + i * 0.05) * (0.75 + rand() * 0.5))
  );
  // Batang yang disorot dipilih dari tengah grafik: tooltip di ujung kanan
  // tertutup kartu sumber trafik.
  const middle = values.slice(4, 10);
  const peak = 4 + middle.indexOf(Math.max(...middle));
  values[peak] = Math.max(...values) + Math.round(base * 0.15);
  const max = values[peak];
  const total = values.reduce((s, v) => s + v, 0);
  const unique = Math.round(total * (0.58 + rand() * 0.2));
  const ctr = (2.4 + rand() * 5).toFixed(1).replace(".", ",");
  const delta = 8 + Math.floor(rand() * 30);
  const startDay = Math.floor(rand() * 7);

  // Sumber trafik: dibulatkan, lalu sisa pembulatan dibebankan ke baris pertama
  // supaya jumlahnya tepat 100%.
  const raw = [0.3 + rand() * 0.2, 0.18 + rand() * 0.12, 0.1 + rand() * 0.1, 0.06 + rand() * 0.08];
  const sum = raw.reduce((s, v) => s + v, 0);
  const pct = raw.map((v) => Math.round((v / sum) * 100));
  pct[0] += 100 - pct.reduce((s, v) => s + v, 0);
  const sources = ["Instagram", "WhatsApp", "Langsung", "TikTok"];

  const bars = values.map((v, i) => {
    const h = Math.round((v / max) * 230);
    const isPeak = i === peak;
    return `
      <div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;position:relative;">
        ${isPeak ? `<div style="position:absolute;bottom:${h + 46}px;white-space:nowrap;background:#1f2b3d;color:#fff;
            font-size:17px;font-weight:600;padding:7px 14px;border-radius:12px;">${DAYS[(startDay + i) % 7]} · ${fmt(v)} klik</div>` : ""}
        <div style="width:100%;height:${h}px;border:2.5px solid var(--line);border-radius:10px 10px 4px 4px;
          background:${isPeak ? "var(--accent)" : "var(--accent-soft)"};"></div>
        <div style="font-size:14px;color:var(--muted);margin-top:8px;">${DAYS[(startDay + i) % 7]}</div>
      </div>`;
  }).join("");

  const tile = (label, value, extra = "") => `
    <div style="flex:1;border:2.5px solid var(--line);border-radius:18px;padding:16px 22px;">
      <div style="font-size:16px;font-weight:600;color:var(--muted);">${label}</div>
      <div style="display:flex;align-items:baseline;gap:12px;margin-top:2px;">
        <span style="font-size:38px;font-weight:700;letter-spacing:-0.5px;">${value}</span>${extra}
      </div>
    </div>`;

  return {
    theme: { bg: "#f2ecfe", accent: "#7c3aed", accentSoft: "#e2d6fc" },
    body: `
      <div class="abs card" style="left:130px;top:104px;width:1050px;height:664px;padding:34px 40px;">
        <div style="display:flex;align-items:center;justify-content:space-between;">
          <div>
            <div style="font-size:30px;font-weight:700;">Klik per hari</div>
            <div style="font-size:17px;color:var(--muted);">14 hari terakhir</div>
          </div>
          <span class="pill mono" style="font-size:18px;">singkat.in/${escapeHtml(shortSlug(a.slug, 12))}</span>
        </div>
        <div style="display:flex;gap:18px;margin-top:24px;">
          ${tile("Total klik", fmt(total), `<span style="font-size:17px;font-weight:700;color:#16a34a;">+${delta}%</span>`)}
          ${tile("Pengunjung unik", fmt(unique))}
          ${tile("CTR", `${ctr}%`)}
        </div>
        <div style="display:flex;gap:12px;height:330px;margin-top:22px;align-items:flex-end;">${bars}</div>
      </div>

      <div class="abs card" style="left:1112px;top:360px;width:380px;padding:26px 28px;transform:rotate(4deg);">
        <div style="font-size:21px;font-weight:700;margin-bottom:12px;">Sumber trafik</div>
        ${sources.map((s, i) => `
          <div style="margin-top:12px;">
            <div style="display:flex;justify-content:space-between;font-size:16px;font-weight:600;"><span>${s}</span><span>${pct[i]}%</span></div>
            <div style="height:14px;margin-top:6px;border:2px solid var(--line);border-radius:8px;overflow:hidden;background:#fff;">
              <div style="width:${pct[i]}%;height:100%;background:${i === 0 ? "var(--accent)" : "var(--accent-soft)"};
                border-right:2px solid var(--line);"></div>
            </div>
          </div>`).join("")}
      </div>`,
  };
}

// ---------------------------------------------------------------------------
// Pembantu bersama untuk adegan berikutnya
// ---------------------------------------------------------------------------

/** Pilih isi berdasarkan kata kunci di slug; kunci pertama yang cocok menang. */
function pickByKeyword(slug, table, fallback) {
  for (const [keys, value] of table) {
    if (keys.some((k) => slug.includes(k))) return value;
  }
  return fallback;
}

/** Ambil n elemen berbeda dari daftar, urutannya ditentukan seed. */
function pickSome(list, n, rand) {
  const copy = [...list];
  const out = [];
  while (out.length < n && copy.length) out.push(copy.splice(Math.floor(rand() * copy.length), 1)[0]);
  return out;
}

const rupiah = (n) => "Rp" + fmt(n);

const ICON = {
  check: (c = "#1f2b3d") => `<svg width="26" height="26" viewBox="0 0 26 26" fill="none"><circle cx="13" cy="13" r="11" stroke="${c}" stroke-width="3"/><path d="M8 13.5l3.2 3.2L18 9.8" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  warn: (c = "#1f2b3d") => `<svg width="26" height="26" viewBox="0 0 26 26" fill="none"><path d="M13 3L24 22H2L13 3z" stroke="${c}" stroke-width="3" stroke-linejoin="round"/><path d="M13 10v5.5M13 18.6v.4" stroke="${c}" stroke-width="3" stroke-linecap="round"/></svg>`,
  heart: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 20s-7.5-4.6-7.5-10A4.2 4.2 0 0 1 12 7.6 4.2 4.2 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z" stroke="#1f2b3d" stroke-width="2.6" stroke-linejoin="round"/></svg>`,
  share: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M14 5l6 6-6 6M20 11H10a6 6 0 0 0-6 6v1" stroke="#1f2b3d" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  link: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M10 14a4 4 0 0 0 5.7 0l3.5-3.5a4 4 0 0 0-5.7-5.7L12 6.3M14 10a4 4 0 0 0-5.7 0l-3.5 3.5a4 4 0 0 0 5.7 5.7l1.5-1.5" stroke="#1f2b3d" stroke-width="2.6" stroke-linecap="round"/></svg>`,
  shield: (fill, risky) => `<svg width="170" height="195" viewBox="0 0 150 172" fill="none"><path d="M75 6l62 22v48c0 40-26 72-62 90C39 148 13 116 13 76V28L75 6z" fill="${fill}" stroke="#1f2b3d" stroke-width="5" stroke-linejoin="round"/>${risky
    ? `<path d="M75 50v42" stroke="#fff" stroke-width="13" stroke-linecap="round"/><circle cx="75" cy="118" r="8" fill="#fff"/>`
    : `<path d="M47 86l19 19 38-40" stroke="#fff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`}</svg>`,
};

// ---------------------------------------------------------------------------
// LINK IN BIO — ponsel berisi halaman bio + klik per tombol
// ---------------------------------------------------------------------------
function linkInBio(a, { rand }) {
  const profile = pickByKeyword(a.slug, [
    [["freelancer", "portofolio"], { name: "Raka Pratama", role: "Desainer lepas", buttons: ["Lihat portofolio", "Daftar harga jasa", "Jadwalkan konsultasi", "Unduh CV"] }],
    [["tiktok"], { name: "Dapur Mama Ina", role: "Resep rumahan tiap hari", buttons: ["Resep dari video terbaru", "Belanja bahan", "Kelas masak online", "Kolaborasi"] }],
    [["whatsapp"], { name: "Toko Kue Bunda", role: "Kue kering & bolu", buttons: ["Pesan lewat WhatsApp", "Katalog lebaran", "Lokasi toko", "Testimoni pembeli"] }],
    [["tema-warna"], { name: "Studio Lentera", role: "Fotografi produk", buttons: ["Paket foto produk", "Contoh hasil", "Booking jadwal", "Instagram"] }],
    [["audit"], { name: "Batik Sekar", role: "Batik tulis Pekalongan", buttons: ["Koleksi terbaru", "Cara merawat batik", "Pesan via WhatsApp", "Ulasan pembeli"] }],
    [["tombol"], { name: "Rumah Jahit Ayu", role: "Jahit & permak", buttons: ["Daftar harga", "Pesan jahitan", "Lokasi"] }],
    [["konversi"], { name: "Skincare Lokalku", role: "Perawatan kulit lokal", buttons: ["Paket hemat bulan ini", "Cek jenis kulit", "Belanja sekarang", "Tanya admin"] }],
    [["ide-konten"], { name: "Bimbel Cerdas", role: "Les privat SD–SMA", buttons: ["Jadwal kelas", "Soal latihan gratis", "Daftar uji coba", "Testimoni wali murid"] }],
  ], pickSome([
    { name: "Kopi Senja", role: "Kopi susu & roti bakar", buttons: ["Menu & harga", "Pesan antar", "Promo minggu ini", "Lokasi kedai"] },
    { name: "Toko Buku Pena", role: "Buku bekas & baru", buttons: ["Katalog buku", "Pre-order", "Jual buku Anda", "Lokasi toko"] },
    { name: "Nadia Putri", role: "Pengajar bahasa Inggris", buttons: ["Kelas percakapan", "Jadwal & biaya", "Materi gratis", "Hubungi saya"] },
  ], 1, rand)[0]);

  const initials = profile.name.split(" ").map((w) => w[0]).slice(0, 2).join("");
  const handle = profile.name.toLowerCase().replace(/[^a-z0-9]/g, "");
  const clicks = profile.buttons.map(() => 40 + Math.floor(rand() * 420)).sort((x, y) => y - x);
  const maxClick = clicks[0];

  return {
    theme: { bg: "#e7f8ee", accent: "#16a34a", accentSoft: "#c6eed5" },
    body: `
      <div class="abs" style="left:280px;top:64px;width:400px;height:770px;border-radius:58px;background:#1f2b3d;
        border:3px solid var(--line);box-shadow:12px 12px 0 var(--line);transform:rotate(-4deg);padding:16px;">
        <div style="width:100%;height:100%;border-radius:44px;background:#fbfdfb;overflow:hidden;padding:56px 30px 0;text-align:center;">
          <div class="mono" style="font-size:15px;color:var(--muted);">singkat.in/bio/${handle}</div>
          <div style="width:104px;height:104px;margin:22px auto 0;border-radius:50%;background:var(--accent);border:3px solid var(--line);
            display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:38px;">${initials}</div>
          <div style="font-size:26px;font-weight:700;margin-top:14px;">${profile.name}</div>
          <div style="font-size:17px;color:var(--muted);">${profile.role}</div>
          ${profile.buttons.map((b, i) => `
            <div style="margin-top:${i ? 14 : 26}px;height:64px;border:3px solid var(--line);border-radius:18px;
              background:${i === 0 ? "var(--accent)" : "#fff"};color:${i === 0 ? "#fff" : "var(--ink)"};
              display:flex;align-items:center;justify-content:center;font-weight:600;font-size:19px;">${b}</div>`).join("")}
        </div>
      </div>

      <div class="abs card" style="left:800px;top:190px;width:560px;padding:30px 34px;transform:rotate(3deg);">
        <div style="font-size:24px;font-weight:700;">Klik per tombol</div>
        <div style="font-size:16px;color:var(--muted);">7 hari terakhir</div>
        ${profile.buttons.map((b, i) => `
          <div style="margin-top:18px;">
            <div style="display:flex;justify-content:space-between;font-size:17px;font-weight:600;"><span>${b}</span><span>${fmt(clicks[i])}</span></div>
            <div style="height:16px;margin-top:6px;border:2.5px solid var(--line);border-radius:9px;background:#fff;overflow:hidden;">
              <div style="width:${Math.round((clicks[i] / maxClick) * 100)}%;height:100%;background:${i === 0 ? "var(--accent)" : "var(--accent-soft)"};border-right:2.5px solid var(--line);"></div>
            </div>
          </div>`).join("")}
      </div>`,
  };
}

// ---------------------------------------------------------------------------
// UMKM — struk pesanan dengan tautan pesan ulang + label harga
// ---------------------------------------------------------------------------
function umkm(a, { rand, qrSvg, escapeHtml }) {
  const catalog = pickByKeyword(a.slug, [
    [["digital"], ["E-book resep 40 menu", "Template undangan digital", "Preset foto produk", "Kelas Canva rekaman", "Lembar kerja anak"]],
    [["kuliner"], ["Nasi bakar ayam", "Es kopi gula aren", "Dimsum isi 6", "Sambal bawang 150 g", "Pisang goreng keju"]],
    [["reseller", "dropship"], ["Kemeja batik pria", "Hijab voal motif", "Tas anyaman pandan", "Dompet kulit kecil", "Sandal jepit custom"]],
  ], ["Keripik pisang 250 g", "Kopi bubuk 200 g", "Nastar toples kecil", "Madu hutan 350 ml", "Sabun sereh wangi"]);

  const items = pickSome(catalog, 4, rand).map((name) => ({
    name, qty: 1 + Math.floor(rand() * 3), price: (8 + Math.floor(rand() * 50)) * 1000,
  }));
  const total = items.reduce((s, it) => s + it.qty * it.price, 0);
  const orderNo = 1000 + Math.floor(rand() * 8999);
  const tagItem = items[0];
  const target = `https://singkat.in/blog/${a.slug}`;

  const zigzag = "linear-gradient(-45deg, transparent 12px, #fff 0) bottom left / 24px 24px repeat-x, linear-gradient(45deg, transparent 12px, #fff 0) bottom left / 24px 24px repeat-x";

  return {
    theme: { bg: "#fdf4e3", accent: "#d97706", accentSoft: "#fbe0b3" },
    body: `
      <div class="abs" style="left:250px;top:70px;width:470px;transform:rotate(-2.5deg);filter:drop-shadow(10px 10px 0 #1f2b3d);">
        <div style="background:#fff;border:3px solid var(--line);border-bottom:none;border-radius:22px 22px 0 0;padding:34px 36px 26px;">
          <div style="text-align:center;font-size:26px;font-weight:700;">Struk Pesanan</div>
          <div class="mono" style="text-align:center;font-size:16px;color:var(--muted);margin-top:2px;">No. ${orderNo}</div>
          <div style="border-top:3px dashed var(--line);margin:20px 0 14px;"></div>
          ${items.map((it) => `
            <div style="display:flex;justify-content:space-between;gap:12px;font-size:18px;margin-top:10px;">
              <span>${it.qty}× ${escapeHtml(it.name)}</span><span class="mono" style="white-space:nowrap;">${rupiah(it.qty * it.price)}</span>
            </div>`).join("")}
          <div style="border-top:3px dashed var(--line);margin:18px 0 12px;"></div>
          <div style="display:flex;justify-content:space-between;font-size:22px;font-weight:700;"><span>Total</span><span class="mono">${rupiah(total)}</span></div>
          <div style="display:flex;align-items:center;gap:18px;margin-top:22px;padding:16px;border:2.5px solid var(--line);border-radius:16px;background:var(--accent-soft);">
            <div style="background:#fff;padding:8px;border-radius:10px;border:2px solid var(--line);">${qrSvg(target, 92)}</div>
            <div>
              <div style="font-size:16px;font-weight:600;">Pesan lagi lewat</div>
              <div class="mono" style="font-size:18px;font-weight:700;white-space:nowrap;">singkat.in/tokobunda</div>
            </div>
          </div>
        </div>
        <div style="height:24px;border-left:3px solid var(--line);border-right:3px solid var(--line);background:${zigzag};"></div>
      </div>

      <svg class="abs" style="left:900px;top:40px" width="240" height="200" viewBox="0 0 240 200" fill="none">
        <path d="M10 8 C 70 30, 150 70, 196 186" stroke="#1f2b3d" stroke-width="4" stroke-linecap="round"/>
      </svg>
      <div class="abs" style="left:900px;top:210px;width:470px;padding:34px 40px 34px 96px;background:var(--accent);color:#fff;
        border:3px solid var(--line);border-radius:28px;box-shadow:10px 10px 0 var(--line);transform:rotate(10deg);">
        <span style="position:absolute;left:30px;top:50%;margin-top:-19px;width:38px;height:38px;border-radius:50%;
          background:var(--bg);border:3px solid var(--line);"></span>
        <div style="font-size:21px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(tagItem.name)}</div>
        <div style="font-size:62px;font-weight:800;line-height:1.1;letter-spacing:-1px;">${rupiah(tagItem.price)}</div>
        <div style="font-size:18px;font-weight:600;opacity:.95;">per item · bisa pesan online</div>
      </div>

      <div class="abs card" style="left:880px;top:520px;width:430px;padding:22px 26px;transform:rotate(-3deg);">
        <div style="font-size:16px;font-weight:600;letter-spacing:2px;color:var(--muted);">PESANAN HARI INI</div>
        <div style="display:flex;align-items:baseline;gap:12px;margin-top:4px;">
          <span style="font-size:44px;font-weight:800;">${12 + Math.floor(rand() * 40)}</span>
          <span style="font-size:19px;font-weight:600;">pesanan lewat tautan</span>
        </div>
      </div>`,
  };
}

// ---------------------------------------------------------------------------
// MEDIA SOSIAL — unggahan dengan pratinjau tautan + balasan chat
// ---------------------------------------------------------------------------
function mediaSosial(a, { rand, escapeHtml }) {
  const platform = pickByKeyword(a.slug, [
    [["instagram"], "Instagram"], [["twitter"], "X"], [["whatsapp"], "WhatsApp"], [["email"], "Email"],
  ], "Instagram");

  const caption = pickByKeyword(a.slug, [
    [["influencer"], "Kolaborasi bareng @dapurmamaina sudah tayang! Kode diskonnya ada di tautan ini."],
    [["kalender"], "Jadwal promo bulan ini sudah siap. Tiap minggu ada kejutan, cek tautannya ya."],
    [["spam", "ajakan"], "Kalau butuh panduan lengkapnya, kami rangkum di satu halaman. Silakan dibaca santai."],
  ], "Stok baru sudah datang. Detail ukuran dan harga lengkap ada di tautan ini.");

  const account = pickSome([
    { handle: "tokokita.id", initials: "TK" }, { handle: "kopisenja.co", initials: "KS" },
    { handle: "batiksekar", initials: "BS" }, { handle: "dapurmamaina", initials: "DM" },
  ], 1, rand)[0];
  const likes = 200 + Math.floor(rand() * 2400);
  const shares = Math.round(likes * (0.08 + rand() * 0.2));
  const clicks = Math.round(likes * (0.25 + rand() * 0.4));
  const slug = shortSlug(a.slug, 12);

  const stat = (icon, value, label, top, left, rot) => `
    <div class="abs card" style="left:${left}px;top:${top}px;padding:14px 22px;border-radius:18px;transform:rotate(${rot}deg);
      display:flex;align-items:center;gap:12px;">
      ${icon}<span style="font-size:24px;font-weight:700;">${fmt(value)}</span><span style="font-size:17px;color:var(--muted);">${label}</span>
    </div>`;

  return {
    theme: { bg: "#e3f5fa", accent: "#0891b2", accentSoft: "#bfe8f3" },
    body: `
      <div class="abs card" style="left:220px;top:80px;width:640px;padding:28px 30px;transform:rotate(-2deg);">
        <div style="display:flex;align-items:center;gap:14px;">
          <div style="width:60px;height:60px;border-radius:50%;background:var(--accent);border:3px solid var(--line);
            display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:22px;">${account.initials}</div>
          <div><div style="font-size:21px;font-weight:700;">${account.handle}</div><div style="font-size:15px;color:var(--muted);">${platform} · 2 jam lalu</div></div>
        </div>
        <div style="font-size:21px;line-height:1.5;margin-top:18px;">${escapeHtml(caption)}</div>
        <div style="margin-top:20px;border:3px solid var(--line);border-radius:20px;overflow:hidden;">
          <div style="height:170px;background:var(--accent-soft);border-bottom:3px solid var(--line);position:relative;">
            <div style="position:absolute;left:40px;top:40px;width:120px;height:90px;border-radius:14px;background:#fff;border:3px solid var(--line);"></div>
            <div style="position:absolute;left:190px;top:56px;width:260px;height:16px;border-radius:8px;background:#fff;border:2.5px solid var(--line);"></div>
            <div style="position:absolute;left:190px;top:92px;width:180px;height:16px;border-radius:8px;background:#fff;border:2.5px solid var(--line);"></div>
          </div>
          <div style="padding:16px 22px;">
            <div class="mono" style="font-size:16px;color:var(--muted);">singkat.in/${escapeHtml(slug)}</div>
            <div style="font-size:20px;font-weight:700;margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(a.title)}</div>
          </div>
        </div>
      </div>

      <div class="abs" style="left:930px;top:470px;width:470px;transform:rotate(3deg);">
        <div style="background:#fff;border:3px solid var(--line);border-radius:26px 26px 26px 6px;box-shadow:10px 10px 0 var(--line);padding:20px 24px;">
          <div style="font-size:19px;line-height:1.45;">Kak, linknya yang mana ya?</div>
        </div>
        <div style="margin:18px 0 0 70px;background:var(--accent);color:#fff;border:3px solid var(--line);border-radius:26px 26px 6px 26px;
          box-shadow:10px 10px 0 var(--line);padding:20px 24px;">
          <div style="font-size:19px;line-height:1.45;">Ini ya kak, langsung ke halamannya:</div>
          <div class="mono" style="font-size:20px;font-weight:700;margin-top:4px;">singkat.in/${escapeHtml(slug)}</div>
        </div>
      </div>

      ${stat(ICON.heart, likes, "suka", 120, 960, 4)}
      ${stat(ICON.share, shares, "dibagikan", 230, 1030, -3)}
      ${stat(ICON.link, clicks, "klik tautan", 340, 970, 2)}`,
  };
}

// ---------------------------------------------------------------------------
// KEAMANAN — halaman pratinjau sebelum redirect + perisai
// ---------------------------------------------------------------------------
function keamanan(a, { rand, escapeHtml }) {
  // Domain berisiko SELALU fiktif. Menampilkan domain sungguhan (mis. milik
  // Google) dengan label "dilaporkan" sama dengan menuduh pemiliknya.
  const risky = /penipuan|spam|mengecek|modus/.test(a.slug);
  const destination = risky
    ? pickByKeyword(a.slug, [
        [["penipuan", "modus"], "hadiah-undian-resmi.xyz"],
        [["spam"], "promo-kilat-gratis.top"],
      ], "cek-paket-kiriman.click")
    : pickSome(["katalog.tokobunda.id", "drive.google.com", "forms.gle", "toko.kopisenja.id", "docs.google.com"], 1, rand)[0];

  const checks = risky
    ? [["warn", "Domain baru, terdaftar 3 hari lalu"], ["warn", "Dilaporkan 14 pengguna"], ["check", "Memakai HTTPS"]]
    : [["check", "Memakai HTTPS"], ["check", "Tidak ada di daftar blokir"], ["check", "Pemilik tautan terverifikasi"]];
  const danger = "#dc2626";

  return {
    theme: { bg: "#fdeded", accent: danger, accentSoft: "#f7cfcf" },
    body: `
      <div class="abs card" style="left:170px;top:130px;width:940px;overflow:hidden;">
        <div style="height:66px;border-bottom:3px solid var(--line);display:flex;align-items:center;gap:12px;padding:0 26px;background:var(--accent-soft);">
          <span style="width:18px;height:18px;border-radius:50%;border:3px solid var(--line);background:#fff"></span>
          <span style="width:18px;height:18px;border-radius:50%;border:3px solid var(--line);background:#fff"></span>
          <span style="width:18px;height:18px;border-radius:50%;border:3px solid var(--line);background:#fff"></span>
          <span class="mono" style="margin-left:18px;font-size:18px;">singkat.in/${escapeHtml(shortSlug(a.slug, 12))}</span>
        </div>
        <div style="padding:44px 50px 50px;">
          <div style="font-size:18px;font-weight:600;letter-spacing:2px;color:var(--muted);">ANDA AKAN MENUJU</div>
          <div class="mono" style="font-size:46px;font-weight:700;margin-top:8px;color:${risky ? danger : "var(--ink)"};">${escapeHtml(destination)}</div>
          <div style="margin-top:32px;display:flex;flex-direction:column;gap:18px;">
            ${checks.map(([kind, text]) => `
              <div style="display:flex;align-items:center;gap:14px;font-size:24px;font-weight:500;">
                ${kind === "check" ? ICON.check("#16a34a") : ICON.warn(danger)}<span>${text}</span>
              </div>`).join("")}
          </div>
          <div style="display:flex;gap:16px;margin-top:40px;">
            <div style="height:64px;padding:0 34px;border:3px solid var(--line);border-radius:18px;display:flex;align-items:center;
              font-weight:700;font-size:20px;background:${risky ? "#fff" : "var(--ink)"};color:${risky ? "var(--ink)" : "#fff"};">Lanjutkan</div>
            <div style="height:64px;padding:0 34px;border:3px solid var(--line);border-radius:18px;display:flex;align-items:center;
              font-weight:700;font-size:20px;background:${risky ? danger : "#fff"};color:${risky ? "#fff" : "var(--ink)"};">Kembali</div>
          </div>
        </div>
      </div>

      <div class="abs" style="left:1190px;top:150px;transform:rotate(8deg);filter:drop-shadow(10px 10px 0 #1f2b3d);">
        ${ICON.shield(risky ? danger : "#16a34a", risky)}
      </div>
      <div class="abs card" style="left:1150px;top:430px;width:300px;padding:20px 24px;transform:rotate(-4deg);">
        <div style="font-size:16px;font-weight:600;letter-spacing:2px;color:var(--muted);">PRATINJAU</div>
        <div style="font-size:21px;font-weight:700;margin-top:4px;line-height:1.35;">Cek tujuan dulu, baru klik.</div>
      </div>`,
  };
}

// ---------------------------------------------------------------------------
// AKADEMIK — lembar kerja dosen/mahasiswa + catatan tempel
// ---------------------------------------------------------------------------
function akademik(a, { rand, qrSvg, escapeHtml }) {
  const course = pickSome(["Statistika Dasar", "Basis Data", "Pengantar Ekonomi", "Kimia Organik", "Algoritma"], 1, rand)[0];
  const kelas = "ABCD"[Math.floor(rand() * 4)];
  const sheet = pickByKeyword(a.slug, [
    [["tugas"], { title: "Pengumpulan Tugas", sub: `${course} · Kelas ${kelas}`, rows: ["Tugas 1: ringkasan bab", "Tugas 2: studi kasus", "Kuis daring", "Proyek akhir"], prefix: "tugas" }],
    [["materi"], { title: "Materi Kuliah", sub: `${course} · Semester ganjil`, rows: ["Slide minggu 1–7", "Slide minggu 8–14", "Bacaan wajib", "Contoh soal UTS"], prefix: "materi" }],
    [["administrasi"], { title: "Layanan Administrasi", sub: "Biro Akademik", rows: ["Surat keterangan aktif", "Cuti akademik", "Legalisir ijazah", "Jadwal layanan"], prefix: "adm" }],
    [["presensi", "absensi"], { title: "Presensi Kuliah", sub: `${course} · Kelas ${kelas}`, rows: ["Pertemuan 9", "Pertemuan 10", "Pertemuan 11", "Pertemuan 12"], prefix: "hadir-p" }],
    [["jurnal", "referensi"], { title: "Daftar Referensi", sub: "Bab 2 · Tinjauan Pustaka", rows: ["Artikel jurnal utama", "Prosiding konferensi", "Data pendukung", "Buku rujukan"], prefix: "ref" }],
    [["kuesioner"], { title: "Kuesioner Penelitian", sub: "Survei kepuasan layanan", rows: ["Lembar persetujuan", "Bagian A: profil", "Bagian B: pertanyaan", "Ucapan terima kasih"], prefix: "survei" }],
    [["beasiswa", "lomba"], { title: "Pendaftaran Beasiswa", sub: "Gelombang 2 · Tahun ini", rows: ["Formulir pendaftaran", "Unggah berkas", "Jadwal wawancara", "Pengumuman"], prefix: "bea" }],
    [["poster", "konferensi"], { title: "Poster Ilmiah", sub: "Seminar Nasional · Sesi 3", rows: ["Makalah lengkap", "Dataset", "Kode analisis", "Kontak penulis"], prefix: "poster" }],
    [["organisasi"], { title: "Agenda Himpunan", sub: "Divisi Kegiatan", rows: ["Pendaftaran panitia", "Proposal kegiatan", "Notulen rapat", "Dokumentasi"], prefix: "hima" }],
  ], { title: "Tautan Mata Kuliah", sub: "Pemrograman Web · Semester ganjil", rows: ["Materi minggu 1–4", "Pengumpulan tugas 1", "Rekaman kuliah", "Nilai sementara"], prefix: "pweb" });

  const days = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"];
  const deadline = `${days[Math.floor(rand() * days.length)]}, 23.59`;
  const target = `https://singkat.in/blog/${a.slug}`;

  return {
    theme: { bg: "#eef3fc", accent: "#1d4ed8", accentSoft: "#d5e0fa" },
    body: `
      <div class="abs card" style="left:200px;top:96px;width:820px;padding:44px 50px 30px;border-radius:12px;transform:rotate(-1.5deg);">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;">
          <div>
            <div style="font-size:16px;font-weight:600;letter-spacing:2px;color:var(--muted);">${escapeHtml(sheet.sub.toUpperCase())}</div>
            <div style="font-size:42px;font-weight:700;margin-top:4px;">${escapeHtml(sheet.title)}</div>
          </div>
          <div style="padding:8px;border:2.5px solid var(--line);border-radius:12px;">${qrSvg(target, 104)}</div>
        </div>
        <div style="border-top:3px solid var(--line);margin:26px 0 8px;"></div>
        ${sheet.rows.map((r, i) => `
          <div style="display:flex;align-items:center;justify-content:space-between;padding:22px 0;border-bottom:2px dashed #9aa8bd;">
            <div style="display:flex;align-items:center;gap:18px;">
              <span style="width:40px;height:40px;border-radius:12px;border:2.5px solid var(--line);background:${i === 0 ? "var(--accent)" : "var(--accent-soft)"};
                color:${i === 0 ? "#fff" : "var(--ink)"};display:flex;align-items:center;justify-content:center;font-weight:700;font-size:18px;">${i + 1}</span>
              <span style="font-size:23px;font-weight:600;">${escapeHtml(r)}</span>
            </div>
            <span class="mono" style="font-size:20px;color:var(--accent);font-weight:700;">singkat.in/${sheet.prefix}-${i + 1}</span>
          </div>`).join("")}
      </div>

      <div class="abs" style="left:1080px;top:150px;width:330px;height:300px;background:#fde68a;border:3px solid var(--line);
        box-shadow:10px 10px 0 var(--line);transform:rotate(6deg);padding:34px 30px;">
        <div style="position:absolute;left:50%;top:-18px;width:120px;height:34px;margin-left:-60px;background:rgba(255,255,255,.7);border:2px solid var(--line);transform:rotate(-4deg);"></div>
        <div style="font-size:18px;font-weight:600;letter-spacing:2px;">BATAS WAKTU</div>
        <div style="font-size:40px;font-weight:800;line-height:1.15;margin-top:8px;">${deadline}</div>
        <div style="font-size:19px;margin-top:16px;line-height:1.4;">Satu tautan untuk semua kelas, tidak perlu salin ulang.</div>
      </div>`,
  };
}

// ---------------------------------------------------------------------------
// OPTIMASI — daftar link yang sedang dirapikan
// ---------------------------------------------------------------------------
function optimasi(a, { rand, escapeHtml }) {
  const base = shortSlug(a.slug, 10);
  const pool = ["promo-akhir-bulan", "katalog-2025", "form-daftar", "webinar-mei", "diskon-ongkir", "survei-pelanggan", "lomba-foto", "menu-baru"];
  const rows = [
    { slug: base, clicks: 1200 + Math.floor(rand() * 3000), status: "aktif" },
    ...(() => {
      const keepActive = 1 + Math.floor(rand() * 3); // 1–3 dari 4 link lama
      return pickSome(pool, 4, rand).map((s, i) => ({
        slug: s, clicks: Math.floor(rand() * (i < keepActive ? 900 : 40)), status: i < keepActive ? "aktif" : "arsip",
      }));
    })(),
  ];
  const active = rows.filter((r) => r.status === "aktif").length;
  const indigo = "#4f46e5";

  return {
    theme: { bg: "#eceafd", accent: indigo, accentSoft: "#d6d3fb" },
    body: `
      <div class="abs card" style="left:170px;top:96px;width:960px;padding:34px 40px;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <div style="font-size:30px;font-weight:700;">Link saya</div>
          <div style="display:flex;gap:10px;">
            <span class="pill" style="background:var(--accent);color:#fff;">Semua</span>
            <span class="pill">Aktif</span><span class="pill">Arsip</span>
          </div>
        </div>
        <div style="display:flex;font-size:16px;font-weight:600;letter-spacing:1.5px;color:var(--muted);margin-top:26px;padding:0 6px;">
          <span style="flex:1;">TAUTAN</span><span style="width:150px;text-align:right;">KLIK</span><span style="width:170px;text-align:right;">STATUS</span>
        </div>
        ${rows.map((r) => {
          const archived = r.status === "arsip";
          return `
          <div style="display:flex;align-items:center;margin-top:12px;padding:16px 6px;border-top:2px solid #d6dbe6;${archived ? "opacity:.5;" : ""}">
            <span class="mono" style="flex:1;font-size:22px;font-weight:700;${archived ? "text-decoration:line-through;" : ""}">singkat.in/${escapeHtml(r.slug)}</span>
            <span style="width:150px;text-align:right;font-size:21px;font-weight:600;">${fmt(r.clicks)}</span>
            <span style="width:170px;display:flex;justify-content:flex-end;">
              <span style="width:72px;height:40px;border-radius:999px;border:2.5px solid var(--line);background:${archived ? "#fff" : "var(--accent)"};position:relative;">
                <span style="position:absolute;top:4px;${archived ? "left:5px" : "right:5px"};width:26px;height:26px;border-radius:50%;background:#fff;border:2.5px solid var(--line);"></span>
              </span>
            </span>
          </div>`;
        }).join("")}
      </div>

      <div class="abs" style="left:1170px;top:200px;width:250px;height:250px;border-radius:50%;background:#fff;border:3px solid var(--line);
        box-shadow:10px 10px 0 var(--line);transform:rotate(-6deg);display:flex;flex-direction:column;align-items:center;justify-content:center;">
        <svg class="abs" style="left:18px;top:18px" width="208" height="208" viewBox="0 0 208 208">
          <circle cx="104" cy="104" r="88" fill="none" stroke="var(--accent-soft)" stroke-width="20"/>
          <circle cx="104" cy="104" r="88" fill="none" stroke="var(--accent)" stroke-width="20" stroke-linecap="round"
            stroke-dasharray="${(active / rows.length) * 553} 553" transform="rotate(-90 104 104)"/>
        </svg>
        <span style="font-size:54px;font-weight:800;line-height:1;">${active}/${rows.length}</span>
        <span style="font-size:18px;font-weight:600;color:var(--muted);margin-top:4px;">masih dipakai</span>
      </div>`,
  };
}

// ---------------------------------------------------------------------------
// BRANDING LINK — kode acak vs slug yang terbaca + kartu nama
// ---------------------------------------------------------------------------
function brandingLink(a, { rand, escapeHtml }) {
  const chars = "abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const randomCode = Array.from({ length: 7 }, () => chars[Math.floor(rand() * chars.length)]).join("");
  const readable = pickByKeyword(a.slug, [
    [["cv", "portofolio", "nama-sendiri", "personal"], "rakapratama"],
    [["undangan"], "nikahan-dita-raka"],
  ], shortSlug(a.slug, 14));
  const gold = "#ca8a04";

  const row = (text, good) => `
    <div style="display:flex;align-items:center;gap:20px;padding:26px 30px;border:3px solid var(--line);border-radius:22px;
      background:${good ? "var(--accent)" : "#fff"};${good ? "" : "opacity:.85;"}">
      <span style="width:46px;height:46px;border-radius:50%;border:3px solid var(--line);background:#fff;display:flex;align-items:center;justify-content:center;flex:none;">
        ${good
          ? `<svg width="22" height="22" viewBox="0 0 22 22"><path d="M4 11.5l4.5 4.5L18 6.5" stroke="#1f2b3d" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`
          : `<svg width="20" height="20" viewBox="0 0 20 20"><path d="M4 4l12 12M16 4L4 16" stroke="#1f2b3d" stroke-width="3.4" stroke-linecap="round"/></svg>`}
      </span>
      <span style="font-size:46px;font-weight:700;letter-spacing:-0.5px;white-space:nowrap;${good ? "" : "text-decoration:line-through;text-decoration-thickness:4px;color:var(--muted);"}">singkat.in/<span ${good ? "" : 'class="mono"'}>${escapeHtml(text)}</span></span>
    </div>`;

  return {
    theme: { bg: "#fff8db", accent: "#facc15", accentSoft: "#fdeaa0" },
    body: `
      <div class="abs card" style="left:170px;top:100px;width:900px;padding:34px 38px;transform:rotate(-1.5deg);">
        <div style="font-size:17px;font-weight:600;letter-spacing:2px;color:var(--muted);">MANA YANG LEBIH MUDAH DIINGAT?</div>
        <div style="display:flex;flex-direction:column;gap:20px;margin-top:22px;">
          ${row(randomCode, false)}
          ${row(readable, true)}
        </div>
      </div>

      <div class="abs" style="left:700px;top:500px;width:520px;height:280px;background:#1f2b3d;color:#fff;border:3px solid var(--line);
        border-radius:22px;box-shadow:10px 10px 0 ${gold};transform:rotate(5deg);padding:38px 42px;">
        <div style="font-size:30px;font-weight:700;">Raka Pratama</div>
        <div style="font-size:18px;opacity:.8;margin-top:2px;">Konsultan pemasaran digital</div>
        <div style="position:absolute;left:42px;right:42px;bottom:40px;padding-top:20px;border-top:2px solid rgba(255,255,255,.3);">
          <div style="font-size:16px;opacity:.7;">Portofolio & kontak</div>
          <div style="font-size:28px;font-weight:700;color:#facc15;white-space:nowrap;">singkat.in/rakapratama</div>
        </div>
      </div>`,
  };
}

export const SCENES = {
  "Dasar Shortlink": dasarShortlink,
  "QR Code": qrCode,
  Analitik: analitik,
  "Link in Bio": linkInBio,
  UMKM: umkm,
  "Media Sosial": mediaSosial,
  Keamanan: keamanan,
  Akademik: akademik,
  Optimasi: optimasi,
  "Branding Link": brandingLink,
};
