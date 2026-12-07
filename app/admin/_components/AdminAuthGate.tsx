"use client";

import { useConvexAuth } from "convex/react";
import { useEnsureUser } from "@/app/_components/useEnsureUser";

/**
 * Menahan halaman admin sampai token Clerk benar-benar terpasang di klien
 * Convex.
 *
 * Saat halaman dimuat penuh, ConvexProviderWithClerk baru memanggil setAuth
 * sesudah Clerk selesai memuat. Di sela itu, useQuery di halaman admin sudah
 * berangkat tanpa identitas, assertAdmin menolaknya dengan
 * "Unauthorized: Admin only", dan error itu merobohkan halaman — padahal
 * akunnya memang admin.
 */
export default function AdminAuthGate({ children }: { children: React.ReactNode }) {
  const { isLoading, isAuthenticated } = useConvexAuth();

  // Menyegarkan baris users (termasuk promosi admin bootstrap) sama seperti
  // di layout dasbor, supaya membuka /admin langsung tidak bergantung pada
  // kunjungan ke dasbor lebih dulu.
  useEnsureUser();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-brand font-medium">
        Memuat...
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-3 bg-background text-center px-6">
        <h2 className="text-xl font-bold text-foreground">Sesi belum tersambung</h2>
        <p className="text-sm text-muted-foreground max-w-md">
          Login Anda belum terhubung ke server data. Muat ulang halaman, atau
          keluar lalu masuk kembali.
        </p>
        <button onClick={() => window.location.reload()} className="btn-saweria">
          Muat ulang
        </button>
      </div>
    );
  }

  return <>{children}</>;
}
