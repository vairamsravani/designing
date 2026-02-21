import os
import io
from groq import Groq
from dotenv import load_dotenv
from PIL import Image

load_dotenv()

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

MODEL = "llama-3.3-70b-versatile"


def generate_outfit(user_data: dict) -> str:
    prompt = f"""
You are an expert AI fashion stylist.

User Details:
Gender: {user_data['gender']}
Occasion: {user_data['occasion']}
Budget: {user_data['budget']}
Preferred Style: {user_data['style']}
Preferred Colors: {user_data['colors']}

Respond STRICTLY in JSON format:

{{
    "outfit": "",
    "accessories": "",
    "footwear": "",
    "styling_tips": "",
    "alternatives": ""
}}
"""

    response = client.chat.completions.create(
        model=MODEL,
        messages=[{"role": "user", "content": prompt}],
        temperature=0.7,
    )

    return response.choices[0].message.content


def analyze_image(image_bytes: bytes) -> str:
    image = Image.open(io.BytesIO(image_bytes))

    description = f"""
An uploaded outfit image with:
- Format: {image.format}
- Size: {image.size}
- Mode: {image.mode}

Assume typical fashion clothing in image.
Analyze and provide:
1. Clothing breakdown
2. Style category
3. Improvement suggestions
4. Matching outfit additions

Respond in structured JSON:
{{
    "clothing_items": "",
    "style_detected": "",
    "improvements": "",
    "recommendations": ""
}}
"""

    response = client.chat.completions.create(
        model=MODEL,
        messages=[{"role": "user", "content": description}],
        temperature=0.7,
    )

    return response.choices[0].message.content
