import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { StyleForm } from "@/components/style-form"
import { ImageAnalyzer } from "@/components/image-analyzer"
import { Sparkles, Camera } from "lucide-react"

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-background">
      <header className="border-b bg-card/50 backdrop-blur-sm">
        <div className="mx-auto flex max-w-2xl items-center gap-3 px-6 py-5">
          <div className="flex size-10 items-center justify-center rounded-xl bg-primary">
            <Sparkles className="size-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-foreground text-balance">
              StyleSense
            </h1>
            <p className="text-sm text-muted-foreground">
              AI-Powered Fashion Stylist
            </p>
          </div>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-6 py-8">
        <div className="mb-8 flex flex-col gap-2">
          <h2 className="text-2xl font-bold tracking-tight text-foreground text-balance">
            Discover Your Perfect Look
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
            Tell us about your preferences for a personalized outfit recommendation, or upload a photo of your outfit for expert AI analysis.
          </p>
        </div>

        <Tabs defaultValue="recommend" className="flex-1">
          <TabsList className="mb-6 w-full">
            <TabsTrigger value="recommend" className="flex-1 gap-2">
              <Sparkles className="size-4" />
              Get Styled
            </TabsTrigger>
            <TabsTrigger value="analyze" className="flex-1 gap-2">
              <Camera className="size-4" />
              Analyze Outfit
            </TabsTrigger>
          </TabsList>

          <TabsContent value="recommend">
            <StyleForm />
          </TabsContent>

          <TabsContent value="analyze">
            <ImageAnalyzer />
          </TabsContent>
        </Tabs>
      </div>

      <footer className="border-t bg-card/50">
        <div className="mx-auto max-w-2xl px-6 py-4">
          <p className="text-center text-xs text-muted-foreground">
            StyleSense uses AI to generate fashion recommendations. Results are suggestions and may vary.
          </p>
        </div>
      </footer>
    </main>
  )
}
