from agents.graph import tool_router

state = {
    "message":
        "Actually the sentiment was negative.",
    "tool": None,
    "result": {},
    "response": ""
}

print(tool_router(state))