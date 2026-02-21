from pydantic import BaseModel


class StyleRequest(BaseModel):
    gender: str
    occasion: str
    budget: str
    style: str
    colors: str
