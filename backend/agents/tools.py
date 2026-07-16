import json
from services.llm import llm
from datetime import datetime


def log_interaction(message: str):

    prompt = f"""
Extract CRM interaction information.

Return ONLY JSON.

Fields:

hcpName
interactionType
date
time
attendees
topicsDiscussed
materialsShared
samplesDistributed
sentiment
outcomes
followUpActions
followUpDate

Message:

{message}
"""

    response = llm.invoke(prompt)
    content = response.content

    content = content.replace("```json", "")
    content = content.replace("```", "")
    content = content.strip()

    try:
        data = json.loads(content)

        data = {
            k: v
            for k, v in data.items()
            if v not in [None, ""]
        }
        if "sentiment" in data:
            data["sentiment"] = (
                data["sentiment"]
                .lower()
                .strip()
            )
        if data.get("date", "").lower() == "today":
            data["date"] = datetime.now().strftime(
                "%Y-%m-%d"
            )

        if "time" not in data:
            data["time"] = datetime.now().strftime(
                "%I:%M %p"
            )
        for key, value in data.items():
            if isinstance(value, list):
                data[key] = ", ".join(value)

        if "outcomes" not in data:
            data["outcomes"] = generate_outcomes(data)

        return data
    except Exception as e:
        print(e)
        return {}

def edit_interaction(message: str):
    return log_interaction(message)    

def clear_field(message: str):
    lower = message.lower()

    result = {}

    if "brochure" in lower:
        result["materialsShared"] = ""

    if "sample" in lower:
        result["samplesDistributed"] = ""

    if "sentiment" in lower:
        result["sentiment"] = ""

    return result

def generate_summary(form_data: dict):

    prompt = f"""
    Create a concise CRM summary.

    Interaction:

    {form_data}

    Return only the summary.
    """

    response = llm.invoke(prompt)

    return {
        "aiSummary":
            response.content
    }

def suggest_next_action(
    form_data: dict
):

    prompt = f"""
You are a pharmaceutical CRM assistant.

Based on the interaction,
suggest the next best action.

Interaction:

{form_data}

Return one recommendation.
"""

    response = llm.invoke(
        prompt
    )

    recommendation = response.content.strip()

    return {
        "suggestedAction": recommendation,
        "followUpActions": recommendation
    }

def generate_outcomes(
    form_data: dict
):
    prompt = f"""
You are a pharmaceutical CRM assistant.

Based on this interaction:

{form_data}

Generate a short business outcome.

Examples:

Doctor showed interest in Product X.
Doctor requested more clinical evidence.
Doctor agreed for a follow-up discussion.

Return only one sentence.
"""

    response = llm.invoke(prompt)

    return response.content