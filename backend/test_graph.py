from agents.graph import graph

state = {
    "message":
        "Actually the sentiment was negative.",
    "tool": None,
    "result": {},
    "response": "",
}

result = graph.invoke(state)

print(result)