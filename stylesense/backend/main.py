from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from schemas import StyleRequest
from ai_service import generate_outfit, analyze_image

app = FastAPI(title="StyleSense API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def root():
    return {"message": "StyleSense API", "docs": "/docs"}


@app.post("/recommend")
async def recommend(style_request: StyleRequest):
    result = generate_outfit(style_request.model_dump())
    return {"response": result}


@app.post("/analyze-image")
async def image_analysis(file: UploadFile = File(...)):
    contents = await file.read()
    result = analyze_image(contents)
    return {"response": result}
