"use client"

import { useState, type FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Spinner } from "@/components/ui/spinner"
import { Sparkles } from "lucide-react"
import { OutfitResult } from "@/components/outfit-result"

type OutfitData = {
  outfit: string
  accessories: string
  footwear: string
  styling_tips: string
  alternatives: string
}

export function StyleForm() {
  const [gender, setGender] = useState("")
  const [occasion, setOccasion] = useState("")
  const [budget, setBudget] = useState("")
  const [style, setStyle] = useState("")
  const [colors, setColors] = useState("")
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<OutfitData | null>(null)
  const [error, setError] = useState("")

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError("")
    setResult(null)

    try {
      const res = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ gender, occasion, budget, style, colors }),
      })

      if (!res.ok) throw new Error("Failed to get recommendation")

      const data = await res.json()
      setResult(data.result)
    } catch {
      setError("Something went wrong. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col gap-8">
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <Label htmlFor="gender" className="text-sm font-medium text-foreground">
              Gender
            </Label>
            <Select value={gender} onValueChange={setGender}>
              <SelectTrigger id="gender" className="w-full bg-secondary/50">
                <SelectValue placeholder="Select gender" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="male">Male</SelectItem>
                <SelectItem value="female">Female</SelectItem>
                <SelectItem value="non-binary">Non-binary</SelectItem>
                <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="occasion" className="text-sm font-medium text-foreground">
              Occasion
            </Label>
            <Select value={occasion} onValueChange={setOccasion}>
              <SelectTrigger id="occasion" className="w-full bg-secondary/50">
                <SelectValue placeholder="Select occasion" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="casual">Casual</SelectItem>
                <SelectItem value="business">Business / Office</SelectItem>
                <SelectItem value="formal">Formal / Evening</SelectItem>
                <SelectItem value="date-night">Date Night</SelectItem>
                <SelectItem value="wedding">Wedding Guest</SelectItem>
                <SelectItem value="outdoor">Outdoor / Active</SelectItem>
                <SelectItem value="travel">Travel</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="budget" className="text-sm font-medium text-foreground">
              Budget Range
            </Label>
            <Select value={budget} onValueChange={setBudget}>
              <SelectTrigger id="budget" className="w-full bg-secondary/50">
                <SelectValue placeholder="Select budget" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="under-50">Under $50</SelectItem>
                <SelectItem value="50-150">$50 - $150</SelectItem>
                <SelectItem value="150-300">$150 - $300</SelectItem>
                <SelectItem value="300-500">$300 - $500</SelectItem>
                <SelectItem value="500-plus">$500+</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="style" className="text-sm font-medium text-foreground">
              Preferred Style
            </Label>
            <Select value={style} onValueChange={setStyle}>
              <SelectTrigger id="style" className="w-full bg-secondary/50">
                <SelectValue placeholder="Select style" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="classic">Classic / Timeless</SelectItem>
                <SelectItem value="minimalist">Minimalist</SelectItem>
                <SelectItem value="streetwear">Streetwear</SelectItem>
                <SelectItem value="bohemian">Bohemian</SelectItem>
                <SelectItem value="preppy">Preppy</SelectItem>
                <SelectItem value="edgy">Edgy / Alternative</SelectItem>
                <SelectItem value="sporty">Sporty / Athleisure</SelectItem>
                <SelectItem value="vintage">Vintage / Retro</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="colors" className="text-sm font-medium text-foreground">
            Preferred Colors
          </Label>
          <Input
            id="colors"
            placeholder="e.g. Navy, white, earth tones..."
            value={colors}
            onChange={(e) => setColors(e.target.value)}
            className="bg-secondary/50"
          />
        </div>

        <Button
          type="submit"
          disabled={loading || !gender || !occasion || !budget || !style}
          className="mt-2 h-12 text-base font-semibold"
        >
          {loading ? (
            <>
              <Spinner className="size-5" />
              <span>Generating your look...</span>
            </>
          ) : (
            <>
              <Sparkles className="size-5" />
              <span>Get Styled</span>
            </>
          )}
        </Button>
      </form>

      {error && (
        <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
          {error}
        </div>
      )}

      {result && <OutfitResult data={result} />}
    </div>
  )
}
