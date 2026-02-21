import { Badge } from "@/components/ui/badge"
import { Layers, Palette, ArrowUpCircle, Star } from "lucide-react"

type AnalysisData = {
  clothing_items: string
  style_detected: string
  improvements: string
  recommendations: string
}

const sections = [
  { key: "clothing_items", label: "Clothing Breakdown", icon: Layers },
  { key: "style_detected", label: "Style Category", icon: Palette },
  { key: "improvements", label: "Improvements", icon: ArrowUpCircle },
  { key: "recommendations", label: "Recommendations", icon: Star },
] as const

export function ImageResult({ data }: { data: AnalysisData }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <h3 className="text-lg font-semibold text-foreground">Outfit Analysis</h3>
        <Badge variant="secondary" className="text-xs">AI Generated</Badge>
      </div>
      <div className="flex flex-col gap-3">
        {sections.map(({ key, label, icon: Icon }) => (
          <div
            key={key}
            className="flex gap-4 rounded-xl border bg-card p-4 transition-colors hover:bg-accent/30"
          >
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <Icon className="size-5 text-primary" />
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-sm font-semibold text-foreground">{label}</p>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {data[key]}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
