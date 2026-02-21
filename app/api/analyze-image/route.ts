import { generateText, Output } from "ai"
import { z } from "zod"

const analysisSchema = z.object({
  clothing_items: z.string().describe("Detailed breakdown of visible clothing items"),
  style_detected: z.string().describe("The overall style category detected"),
  improvements: z.string().describe("Suggested improvements to the outfit"),
  recommendations: z.string().describe("Recommended additions or changes"),
})

export async function POST(req: Request) {
  const formData = await req.formData()
  const file = formData.get("file") as File

  if (!file) {
    return Response.json({ error: "No file uploaded" }, { status: 400 })
  }

  const bytes = await file.arrayBuffer()
  const base64 = Buffer.from(bytes).toString("base64")
  const mediaType = file.type || "image/jpeg"

  const { output } = await generateText({
    model: "openai/gpt-4o-mini",
    output: Output.object({ schema: analysisSchema }),
    temperature: 0.7,
    system: `You are StyleSense, an expert AI fashion analyst. Analyze outfit images and provide detailed, constructive feedback about clothing choices, style coherence, color coordination, and suggestions for improvement.`,
    messages: [
      {
        role: "user",
        content: [
          {
            type: "text",
            text: "Analyze this outfit image. Identify every visible clothing item and accessory, determine the overall style category, suggest improvements, and recommend additions or changes to elevate the look.",
          },
          {
            type: "image",
            image: `data:${mediaType};base64,${base64}`,
          },
        ],
      },
    ],
  })

  return Response.json({ result: output })
}
