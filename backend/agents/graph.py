from langgraph.graph import StateGraph, END

from agents.state import AgentState
from agents.prompts import TOOL_ROUTER_PROMPT
from services.llm import llm
from agents.tools import (
    log_interaction,
    edit_interaction,
    clear_field,
    generate_summary,
    suggest_next_action,
)


def tool_router(state: AgentState):
    message = state["message"]

    response = llm.invoke(
        f"""
        {TOOL_ROUTER_PROMPT}

        User:
        {message}
        """
    )

    tool = response.content.strip()

    print("TOOL:", tool)

    return {
        **state,
        "tool": tool,
    }

def tool_executor(state: AgentState):

    tool = state["tool"]
    message = state["message"]

    result = {}

    if tool == "log_interaction":
        result = log_interaction(message)

    elif tool == "edit_interaction":
        result = edit_interaction(message)

    elif tool == "clear_field":
        result = clear_field(message)

    elif tool == "generate_summary":
        result = generate_summary(state["form_data"])

    elif tool == "suggest_next_action":
        result = suggest_next_action(state["form_data"])

    return {
        **state,
        "result": result,
    }

def response_formatter(state: AgentState):

    tool = state["tool"]
    result = state["result"]

    if not result:
        response = "No information could be extracted."

    else:
        lines = []

        if tool == "log_interaction":
            response = "✅ Interaction logged successfully.\n\n"

        elif tool == "edit_interaction":
            response = "✅ Interaction updated successfully.\n\n"

        elif tool == "clear_field":
            response = "✅ Fields cleared successfully.\n\n"

        elif tool == "generate_summary":
            response = "✅ Summary generated.\n\n"

        elif tool == "suggest_next_action":
            response = "✅ Recommendation generated.\n\n"

        for key, value in result.items():
            pretty_names = {
            "hcpName": "Doctor",
            "interactionType": "Interaction Type",
            "date": "Date",
            "time": "Time",
            "attendees": "Attendees",
            "topicsDiscussed": "Topics",
            "materialsShared": "Materials Shared",
            "samplesDistributed": "Samples Distributed",
            "sentiment": "Sentiment",
            "outcomes": "Outcomes",
            "followUpActions": "Follow-up Actions",
            "followUpDate": "Follow-up Date",
            "aiSummary": "Summary",
            "suggestedAction": "Recommended Action",
        }

        display = pretty_names.get(
            key,
            key,
        )

        lines.append(
            f"• {display}: {value}"
        )

        response += "\n".join(lines)

    return {
        **state,
        "response": response,
    }

builder = StateGraph(AgentState)

builder.add_node(
    "tool_router",
    tool_router,
)

builder.set_entry_point(
    "tool_router"
)

builder.add_node(
    "tool_executor",
    tool_executor,
)

builder.add_edge(
    "tool_router",
    "tool_executor",
)

builder.add_node(
    "response_formatter",
    response_formatter,
)

builder.add_edge(
    "tool_executor",
    "response_formatter",
)

builder.add_edge(
    "response_formatter",
    END,
)
graph = builder.compile()