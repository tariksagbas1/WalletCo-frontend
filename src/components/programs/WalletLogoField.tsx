import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { toast } from "@/hooks/use-toast";
import { Trash2, Upload } from "lucide-react";

const MAX_WALLET_LOGO_BYTES = 1 * 1024 * 1024; // 1 MB

/**
 * Optional wide logo for the wallet pass plus the "hide business name" switch.
 * Apple Wallet gives the logo a 160 × 50 pt slot, so a wide image fills it
 * where a square one is shrunk to the 50 pt height.
 */
export function WalletLogoField({
  previewSrc,
  onPick,
  onRemove,
  hideName,
  onHideNameChange,
}: {
  /** Currently chosen or saved wide logo, if any. */
  previewSrc: string | null;
  onPick: (file: File) => void;
  onRemove: () => void;
  hideName: boolean;
  onHideNameChange: (value: boolean) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (inputRef.current) inputRef.current.value = "";
    if (!file) return;
    if (file.size > MAX_WALLET_LOGO_BYTES) {
      toast({ title: "Dosya çok büyük", description: "Logo en fazla 1 MB olabilir.", variant: "destructive" });
      return;
    }
    onPick(file);
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label>Geniş cüzdan logosu</Label>
        <p className="text-xs text-muted-foreground">
          İsteğe bağlı. Kartın üst kısmında, kart genişliğinin yarısına kadar yer kaplar. Önerilen boyut 480 × 150 px,
          şeffaf arka plan. Yüklenmezse işletme logosu kullanılır.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          {previewSrc && (
            <div className="flex h-12 max-w-[160px] items-center rounded-md border border-border bg-neutral-400 p-1">
              <img src={previewSrc} alt="" className="max-h-full max-w-full object-contain" />
            </div>
          )}
          <input ref={inputRef} type="file" accept="image/png,image/jpeg" className="hidden" onChange={handleChange} />
          <Button type="button" variant="outline" size="sm" onClick={() => inputRef.current?.click()}>
            <Upload className="mr-2 h-4 w-4" />
            {previewSrc ? "Logoyu değiştir" : "Geniş logo yükle"}
          </Button>
          {previewSrc && (
            <Button type="button" variant="ghost" size="sm" onClick={onRemove}>
              <Trash2 className="mr-2 h-4 w-4" />
              Kaldır
            </Button>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between rounded-lg border border-border p-3">
        <div>
          <div className="text-sm font-medium">İşletme adını gizle</div>
          <div className="text-xs text-muted-foreground">Logonun yanındaki işletme adı kartta gösterilmez.</div>
        </div>
        <Switch checked={hideName} onCheckedChange={onHideNameChange} />
      </div>
    </div>
  );
}
