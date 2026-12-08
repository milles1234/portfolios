import Image from "next/image";
import type { TechTool } from "@/lib/portfolio";

interface TechChipProps {
  tool: TechTool;
  tone?: "canvas" | "surface";
}

export function TechChip({ tool, tone = "canvas" }: TechChipProps) {
  const surfaceClass = tone === "canvas" ? "bg-canvas" : "bg-surface";

  return (
    <li
      className={`inline-flex items-center gap-2 rounded-md border border-border-subtle ${surfaceClass} px-2.5 py-1 text-xs font-medium text-ink-secondary`}
    >
      {tool.icon && (
        <Image
          src={`/icons/${tool.icon}.svg`}
          alt=""
          width={14}
          height={14}
          className="h-3.5 w-3.5 shrink-0 object-contain"
        />
      )}
      <span>{tool.name}</span>
    </li>
  );
}
