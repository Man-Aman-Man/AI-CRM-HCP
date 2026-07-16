from fastapi import APIRouter

from schemas.chat import (
    ChatRequest,
    ChatResponse,
)

from agents.graph import graph

router = APIRouter()


@router.post(
    "/chat",
    response_model=ChatResponse,
)
def chat(
    request: ChatRequest,
):

    state = {
    "message": request.message,
    "tool": None,
    "result": {},
    "response": "",
    "form_data": request.form_data,
    }

    result = graph.invoke(state)

    return {
        "tool": result["tool"],
        "result": result["result"],
        "response": result["response"],
    }