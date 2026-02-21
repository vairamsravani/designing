import { generateText, Output } from "ai"
import { z } from "zod"

const outfitSchema = z.object({
  outfit: z.string().describe("Complete outfit recommendation with specific items"),
  accessories: z.string().describe("Recommended accessories to complement the outfit"),
  footwear: z.string().describe("Recommended footwear"),
  styling_tips: z.string().describe("Professional styling tips for the look"),
  alternatives: z.string().describe("Alternative outfit options"),
})

export async function POST(req: Request) {
  const { gender, occasion, budget, style, colors } = await req.json()

  const { output } = await generateText({
    model: "openai/gpt-4o-mini",
    output: Output.object({ schema: outfitSchema }),
    temperature: 0.7,
    system: `You are StyleSense, an expert AI fashion stylist with deep knowledge of fashion trends, color theory, body types, and occasion-appropriate dressing. Provide detailed, actionable outfit recommendations. Be specific about clothing items, colors, fabrics, and brands when possible.`,
    messages: [
      {
        role: "user",
        content: `Please recommend a complete outfit based on these preferences:

Gender: ${gender}
Occasion: ${occasion}
Budget: ${budget}
Preferred Style: ${style}
Preferred Colors: ${colors}

Provide a detailed, specific outfit recommendation with real clothing suggestions.`,
      },
    ],
  })

  return Response.json({ result: output })
}
