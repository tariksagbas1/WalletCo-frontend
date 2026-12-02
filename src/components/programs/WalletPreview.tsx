import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

const STRIP_BUCKET = "special-program-strips";

// Apple Wallet draws passes in the system font, so the preview does too.
const WALLET_FONT =
  '-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Helvetica Neue", Helvetica, Arial, sans-serif';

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

/**
 * Mock of the Apple Wallet store card. Sizes follow the real pass scaled to a
 * 320px-wide card: logo slot pinned top-left (max 160 × 50 pt), full-width
 * strip under the header, fields right below the strip, QR code at the bottom.
 */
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
  /** Wide wallet logo; when set it replaces the business logo in the logo slot. */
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
      className="mx-auto flex aspect-[5/7] w-full max-w-[320px] flex-col overflow-hidden rounded-[14px] shadow-lg"
      style={{ backgroundColor: primary, fontFamily: WALLET_FONT }}
    >
      {/* Header: the logo sits against the top-left corner of the card. */}
      <div className="flex h-[53px] shrink-0 items-start gap-2.5 px-[13px] pt-[10px]">
        <img
          src={wideLogoSrc || logoSrc}
          alt=""
          className="max-h-[43px] max-w-[137px] shrink-0 object-contain object-left-top"
        />
        {!hideName && (
          <div className="min-w-0 truncate text-[15px] font-medium leading-[32px]" style={{ color: textColor }}>
            {businessName}
          </div>
        )}
      </div>

      {/* Strip image runs edge to edge directly under the header (empty when none). */}
      <div className="relative aspect-[375/144] w-full shrink-0 overflow-hidden">
        {stripSrc && !stripFailed && (
          <img
            src={stripSrc}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
            onError={() => setStripFailed(true)}
          />
        )}
      </div>

      {/* Fields: small label in the label colour, large light value in the text colour. */}
      <div className="flex items-start justify-between gap-3 px-[13px] pt-[9px]">
        <div className="min-w-0">
          <div className="text-[10px] font-semibold uppercase leading-none tracking-wide" style={{ color: secondary }}>
            Üye
          </div>
          <div className="mt-[5px] truncate text-[21px] font-light leading-tight" style={{ color: textColor }}>
            İsim Soyisim
          </div>
        </div>
        <div className="shrink-0 text-right">
          <div className="text-[10px] font-semibold uppercase leading-none tracking-wide" style={{ color: secondary }}>
            Damga
          </div>
          <div className="mt-[5px] text-[21px] font-light leading-tight" style={{ color: textColor }}>
            {previewStampCount(threshold)}/{threshold}
          </div>
        </div>
      </div>

      <div className="flex-1" />

      <div className="mb-5 flex justify-center">
        <div className="rounded-md bg-white p-[5px]">
          <img src={qrSrc} alt="QR" className="h-[104px] w-[104px]" />
        </div>
      </div>
    </div>
  );
}
