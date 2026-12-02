import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

const STRIP_BUCKET = "special-program-strips";

/** Stamp count shown in the preview (~70% of the threshold). */
export function previewStampCount(threshold: number): number {
  return Math.round(threshold * 0.7);
}

/** Public URL of the special program's strip image at the preview stamp count. */
export function specialProgramStripUrl(specialProgramId: string, threshold: number): string | null {
  const file = `${String(previewStampCount(threshold)).padStart(2, "0")}@2x.png`;
  const { data } = supabase.storage.from(STRIP_BUCKET).getPublicUrl(`${specialProgramId}/${file}`);
  return data?.publicUrl ?? null;
}

export function WalletPreview({
  logoSrc,
  wideLogoSrc = null,
  hideName = false,
  businessName,
  primary,
  secondary,
  textColor = "#ffffff",
  threshold,
  qrSrc,
  stripSrc,
}: {
  logoSrc: string;
  /** Wide wallet logo; when set it replaces the square logo and takes up to half the width. */
  wideLogoSrc?: string | null;
  /** Hide the business name next to the logo. */
  hideName?: boolean;
  businessName: string;
  primary: string;
  secondary: string;
  /** Colour of the business name and field values (the pass foreground colour). */
  textColor?: string;
  threshold: number;
  qrSrc: string;
  stripSrc: string | null;
}) {
  const [stripFailed, setStripFailed] = useState(false);
  useEffect(() => {
    setStripFailed(false);
  }, [stripSrc]);

  return (
    <div
      className="mx-auto flex aspect-[3/4] w-full max-w-[320px] flex-col rounded-3xl p-5 shadow-lg"
      style={{ backgroundColor: primary }}
    >
      <div className="flex h-11 items-center gap-3">
        {wideLogoSrc ? (
          <img src={wideLogoSrc} alt="" className="h-full max-w-[50%] shrink-0 object-contain object-left" />
        ) : (
          <div className="h-9 w-9 shrink-0 overflow-hidden rounded-xl bg-white/95">
            <img src={logoSrc} alt="" className="h-full w-full object-contain" />
          </div>
        )}
        {!hideName && (
          <div className="min-w-0 truncate text-base font-semibold" style={{ color: textColor }}>
            {businessName}
          </div>
        )}
      </div>

      {/* Loyalty strip image for the selected special program (empty when none). */}
      {stripSrc && !stripFailed ? (
        <div className="flex flex-1 items-center justify-center py-3">
          <img
            src={stripSrc}
            alt=""
            className="max-h-full w-full rounded-md object-contain"
            onError={() => setStripFailed(true)}
          />
        </div>
      ) : (
        <div className="flex-1" />
      )}

      <div className="flex items-end justify-between">
        <div className="min-w-0">
          <div className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: secondary }}>
            Üye
          </div>
          <div className="mt-1 truncate text-base font-semibold" style={{ color: textColor }}>
            İsim Soyisim
          </div>
        </div>
        <div className="shrink-0 text-right">
          <div className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: secondary }}>
            Damga
          </div>
          <div className="mt-1 text-base font-semibold" style={{ color: textColor }}>
            {previewStampCount(threshold)}/{threshold}
          </div>
        </div>
      </div>

      <div className="mt-6 flex justify-center">
        <div className="rounded-lg bg-white p-1.5">
          <img src={qrSrc} alt="QR" className="h-32 w-32" />
        </div>
      </div>
    </div>
  );
}
