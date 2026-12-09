/**
 * Adegan khusus per artikel, dikunci dengan slug. Artikel yang belum punya
 * adegan khusus jatuh ke adegan kategori di scenes.mjs.
 */
import dasarShortlink from "./dasar-shortlink.mjs";
import qrCode from "./qr-code.mjs";
import analitik from "./analitik.mjs";
import linkInBio from "./link-in-bio.mjs";
import umkm from "./umkm.mjs";
import mediaSosial from "./media-sosial.mjs";
import keamanan from "./keamanan.mjs";
import akademik from "./akademik.mjs";
import optimasi from "./optimasi.mjs";
import brandingLink from "./branding-link.mjs";

export const BESPOKE = {
  ...dasarShortlink,
  ...qrCode,
  ...analitik,
  ...linkInBio,
  ...umkm,
  ...mediaSosial,
  ...keamanan,
  ...akademik,
  ...optimasi,
  ...brandingLink,
};
