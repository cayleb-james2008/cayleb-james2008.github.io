import { Monitor, Moon, Sun, Coffee } from "lucide-react";
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control";
import { useTheme, type ThemeMode } from "@/chrome/theme";

const OPTIONS: { mode: ThemeMode; label: string; Icon: typeof Sun }[] = [
  { mode: "system", label: "System", Icon: Monitor },
  { mode: "light", label: "Light", Icon: Sun },
  { mode: "dark", label: "Dark", Icon: Moon },
  { mode: "mocha", label: "Mocha", Icon: Coffee },
];

/** Appearance: System, Light, Dark, and the Catppuccin Mocha palette as one more option. */
export function AppearanceControl() {
  const { mode, setMode } = useTheme();
  return (
    <SegmentedControl size="sm" aria-label="Appearance" className="w-full">
      {OPTIONS.map(({ mode: m, label, Icon }) => (
        <SegmentedControlItem
          key={m}
          aria-pressed={mode === m}
          data-pressed={mode === m ? "" : undefined}
          onClick={() => setMode(m)}
          className="flex-1 gap-1 px-1.5 text-[13px] max-sm:h-10"
        >
          <Icon className="size-3.5" strokeWidth={1.6} aria-hidden />
          {label}
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  );
}
