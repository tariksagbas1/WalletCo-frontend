import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const HEX = /^#[0-9a-fA-F]{6}$/;

/**
 * Colour of the business and program name on the public signup page, with a
 * small mock of that page's header so the contrast can be judged.
 */
export function JoinTitleColorField({
  value,
  onChange,
  primary,
  businessName,
  programName,
}: {
  value: string;
  onChange: (value: string) => void;
  /** Brand primary colour; the signup header fades from it into the page. */
  primary: string;
  businessName: string;
  programName: string;
}) {
  const titleColor = HEX.test(value) ? value : "#ffffff";
  const brand = HEX.test(primary) ? primary : "#3b2415";

  return (
    <div className="grid gap-4 sm:grid-cols-[minmax(0,220px)_minmax(0,1fr)] sm:items-start">
      <div className="space-y-2">
        <Label>Başlık rengi</Label>
        <div className="flex gap-2">
          <Input
            type="color"
            value={titleColor}
            onChange={(e) => onChange(e.target.value)}
            className="h-10 w-16 cursor-pointer p-1"
          />
          <Input value={value} onChange={(e) => onChange(e.target.value)} />
        </div>
        <p className="text-xs text-muted-foreground">
          Üyelik sayfasının üstündeki işletme ve program adının rengi. Cüzdan kartını etkilemez.
        </p>
      </div>

      <div className="overflow-hidden rounded-lg border border-border bg-background">
        <div
          className="px-4 pb-5 pt-6 text-center"
          style={{ background: `linear-gradient(180deg, ${brand}, transparent)` }}
        >
          <div className="truncate text-lg font-semibold tracking-tight" style={{ color: titleColor }}>
            {businessName}
          </div>
          <div className="mt-0.5 truncate text-sm" style={{ color: titleColor }}>
            {programName}
          </div>
        </div>
      </div>
    </div>
  );
}
