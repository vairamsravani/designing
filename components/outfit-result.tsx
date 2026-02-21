import { Badge } from "@/components/ui/badge"
import { Shirt, Watch, Footprints, Lightbulb, Shuffle } from "lucide-react"

type OutfitData = {
  outfit: string
  accessories: string
  footwear: string
  styling_tips: string
  alternatives: string
}

const sections = [
  { key: "outfit", label: "Outfit", icon: Shirt },
  { key: "accessories", label: "Accessories", icon: Watch },
  { key: "footwear", label: "Footwear", icon: Footprints },
  { key: "styling_tips", label: "Styling Tips", icon: Lightbulb },
  { key: "alternatives", label: "Alternatives", icon: Shuffle },
] as const

export function OutfitResult({ data }: { data: OutfitData }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <h3 className="text-lg font-semibold text-foreground">Your Styled Look</h3>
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
