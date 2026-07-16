from pydantic import BaseModel


class ChatRequest(BaseModel):
    message: str
    form_data: dict = {}


class ChatResponse(BaseModel):
    tool: str
    result: dict
    response: str