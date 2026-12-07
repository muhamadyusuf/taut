"use client";

import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { PLAN_IDS, planName, type PlanId } from "@/convex/plans";
import { Crown } from "lucide-react";

/** Pilihan lama berlaku; null berarti tanpa tanggal akhir. */
const DURATIONS: { label: string; days: number | null }[] = [
  { label: "30 hari", days: 30 },
  { label: "90 hari", days: 90 },
  { label: "1 tahun", days: 365 },
  { label: "Tanpa batas", days: null },
];

const formatDate = (ts: number) =>
  new Date(ts).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

/**
 * Admin mengubah paket sebuah akun secara manual (kompensasi, kontrak
 * institusi, akun tim). Penjagaan hak admin ada di users.setPlan, bukan di
 * sini — komponen ini hanya formulir.
 */
export default function PlanEditor({
  userId,
  currentPlan,
  planExpiresAt,
  hasAccount,
}: {
  userId: string;
  currentPlan: PlanId;
  planExpiresAt: number | null;
  hasAccount: boolean;
}) {
  const setPlan = useMutation(api.users.setPlan);
  const [plan, setPlanChoice] = useState<PlanId>(currentPlan === "free" ? "pro" : currentPlan);
  const [durationIndex, setDurationIndex] = useState(2);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  if (!hasAccount) {
    return (
      <p className="text-xs text-subtle">
        Akun ini belum punya baris di tabel users (belum pernah membuka dasbor),
        jadi paketnya belum bisa diubah.
      </p>
    );
  }

  const duration = DURATIONS[durationIndex];

  const handleSave = async () => {
    const durationText = plan === "free" ? "" : ` selama ${duration.label.toLowerCase()}`;
    if (!window.confirm(`Ubah paket akun ini menjadi ${planName(plan)}${durationText}?`)) {
      return;
    }

    setSaving(true);
    setMessage(null);
    try {
      const result = await setPlan({
        clerkId: userId,
        plan,
        durationDays: plan === "free" || duration.days === null ? undefined : duration.days,
      });
      setMessage({
        ok: true,
        text: result.expiresAt
          ? `Paket ${planName(plan)} aktif sampai ${formatDate(result.expiresAt)}.`
          : `Paket diubah menjadi ${planName(plan)}.`,
      });
    } catch (err) {
      setMessage({
        ok: false,
        text: err instanceof Error ? err.message : "Gagal mengubah paket.",
      });
    } finally {
      setSaving(false);
    }
  };

  const selectClass =
    "text-sm border border-border rounded-xl px-3 py-2 bg-card text-foreground outline-none focus:ring-4 focus:ring-ring focus:border-brand transition";

  return (
    <div className="space-y-3">
      <p className="text-xs font-semibold text-muted-foreground flex items-center gap-1">
        <Crown className="h-3.5 w-3.5 text-warning" />
        Paket saat ini: {planName(currentPlan)}
        {currentPlan !== "free" && planExpiresAt
          ? ` (sampai ${formatDate(planExpiresAt)})`
          : currentPlan !== "free"
            ? " (tanpa batas)"
            : ""}
      </p>

      <div className="flex flex-wrap items-center gap-2">
        <select
          aria-label="Paket"
          value={plan}
          onChange={(e) => setPlanChoice(e.target.value as PlanId)}
          className={selectClass}
        >
          {PLAN_IDS.map((id) => (
            <option key={id} value={id}>
              {planName(id)}
            </option>
          ))}
        </select>

        {plan !== "free" && (
          <select
            aria-label="Lama berlaku"
            value={durationIndex}
            onChange={(e) => setDurationIndex(Number(e.target.value))}
            className={selectClass}
          >
            {DURATIONS.map((d, i) => (
              <option key={d.label} value={i}>
                {d.label}
              </option>
            ))}
          </select>
        )}

        <button onClick={handleSave} disabled={saving} className="btn-saweria text-sm">
          {saving ? "Menyimpan..." : "Simpan paket"}
        </button>
      </div>

      {plan !== "free" && (
        <p className="text-[11px] text-subtle">
          Masa aktif dihitung dari sekarang dan menggantikan masa aktif yang ada.
        </p>
      )}

      {message && (
        <p className={`text-xs ${message.ok ? "text-success" : "text-danger"}`}>
          {message.text}
        </p>
      )}
    </div>
  );
}
