"use client"

import { useState, useCallback, type ChangeEvent } from "react"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { Upload, ImageIcon, X } from "lucide-react"
import { ImageResult } from "@/components/image-result"

type AnalysisData = {
  clothing_items: string
  style_detected: string
  improvements: string
  recommendations: string
}

export function ImageAnalyzer() {
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<AnalysisData | null>(null)
  const [error, setError] = useState("")
  const [dragOver, setDragOver] = useState(false)

  const handleFile = useCallback((selectedFile: File) => {
    if (!selectedFile.type.startsWith("image/")) {
      setError("Please upload an image file.")
      return
    }
    setFile(selectedFile)
    setError("")
    setResult(null)

    const reader = new FileReader()
    reader.onload = (e) => setPreview(e.target?.result as string)
    reader.readAsDataURL(selectedFile)
  }, [])

  function handleInputChange(e: ChangeEvent<HTMLInputElement>) {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) handleFile(selectedFile)
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault()
    setDragOver(false)
    const droppedFile = e.dataTransfer.files?.[0]
    if (droppedFile) handleFile(droppedFile)
  }

  function clearFile() {
    setFile(null)
    setPreview(null)
    setResult(null)
  }

  async function handleSubmit() {
    if (!file) return
    setLoading(true)
    setError("")
    setResult(null)

    try {
      const formData = new FormData()
      formData.append("file", file)

      const res = await fetch("/api/analyze-image", {
        method: "POST",
        body: formData,
      })

      if (!res.ok) throw new Error("Failed to analyze image")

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
      {!preview ? (
        <label
          htmlFor="image-upload"
          onDragOver={(e) => {
            e.preventDefault()
            setDragOver(true)
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          className={`flex cursor-pointer flex-col items-center justify-center gap-4 rounded-xl border-2 border-dashed p-12 transition-colors ${
            dragOver
              ? "border-primary bg-primary/5"
              : "border-muted-foreground/25 hover:border-primary/50 hover:bg-secondary/30"
          }`}
        >
          <div className="flex size-16 items-center justify-center rounded-full bg-secondary">
            <Upload className="size-7 text-muted-foreground" />
          </div>
          <div className="flex flex-col items-center gap-1 text-center">
            <p className="text-sm font-medium text-foreground">
              Drop your outfit image here or click to browse
            </p>
            <p className="text-xs text-muted-foreground">
              JPG, PNG, or WebP up to 10MB
            </p>
          </div>
          <input
            id="image-upload"
            type="file"
            accept="image/*"
            onChange={handleInputChange}
            className="sr-only"
          />
        </label>
      ) : (
        <div className="relative overflow-hidden rounded-xl border bg-secondary/20">
          <button
            onClick={clearFile}
            className="absolute right-3 top-3 z-10 flex size-8 items-center justify-center rounded-full bg-background/80 text-foreground shadow-sm backdrop-blur-sm transition-colors hover:bg-background"
            aria-label="Remove image"
          >
            <X className="size-4" />
          </button>
          <img
            src={preview}
            alt="Outfit to analyze"
            className="mx-auto max-h-80 object-contain p-4"
          />
        </div>
      )}

      <Button
        onClick={handleSubmit}
        disabled={loading || !file}
        className="h-12 text-base font-semibold"
      >
        {loading ? (
          <>
            <Spinner className="size-5" />
            <span>Analyzing outfit...</span>
          </>
        ) : (
          <>
            <ImageIcon className="size-5" />
            <span>Analyze Outfit</span>
          </>
        )}
      </Button>

      {error && (
        <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
          {error}
        </div>
      )}

      {result && <ImageResult data={result} />}
    </div>
  )
}
