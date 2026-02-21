# StyleSense MVP

AI fashion stylist powered by **Groq** (LLaMA 3.3 70B). FastAPI backend + clean HTML/CSS/JS frontend.

## Features

- **Outfit recommendation** – Gender, occasion, budget, style, colors → structured JSON (outfit, accessories, footwear, tips, alternatives).
- **Image analysis** – Upload an outfit image; backend uses image metadata (Pillow) + Groq text reasoning to return JSON (clothing_items, style_detected, improvements, recommendations).
- **Structured JSON** – All AI responses in consistent JSON for easy parsing.
- **Production-ready layout** – CORS, Pydantic schemas, env-based API key.

## Project structure

```
stylesense/
├── backend/
│   ├── main.py          # FastAPI app, /recommend, /analyze-image
│   ├── ai_service.py    # Groq client, generate_outfit(), analyze_image()
│   ├── schemas.py       # StyleRequest
│   ├── .env             # GROQ_API_KEY (create from .env.example)
│   └── requirements.txt
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
└── README.md
```

## Setup

### 1. Backend

```bash
cd stylesense/backend
python -m venv venv
venv\Scripts\activate   # Windows
# source venv/bin/activate  # macOS/Linux
pip install -r requirements.txt
```

Copy `.env.example` to `.env` and set:

```
GROQ_API_KEY=your_groq_api_key
```

Get a key at [console.groq.com](https://console.groq.com).

### 2. Run backend

```bash
uvicorn main:app --reload
```

API: http://localhost:8000  
Docs: http://localhost:8000/docs

### 3. Frontend

Open `frontend/index.html` in a browser (e.g. double-click or `file:///...`).  
Frontend calls `http://localhost:8000` for `/recommend` and `/analyze-image`.

## API

| Method | Endpoint         | Body / Type     | Description           |
|--------|------------------|-----------------|-----------------------|
| POST   | `/recommend`     | JSON (StyleRequest) | Get outfit recommendation |
| POST   | `/analyze-image` | multipart `file`    | Analyze outfit image  |

## Tech stack

- **Backend:** Python 3.10+, FastAPI, Uvicorn, Pydantic, Pillow, python-dotenv, groq
- **Frontend:** HTML5, CSS3, Vanilla JS (Fetch API)

## Next steps

- Add real vision (e.g. BLIP from Hugging Face) for true image understanding.
- User auth, outfit history in DB, feedback loop, image generation (e.g. SDXL).
