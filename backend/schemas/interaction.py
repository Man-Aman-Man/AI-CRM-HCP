from pydantic import BaseModel
from typing import Optional


class Interaction(BaseModel):
    hcpName: Optional[str] = None
    interactionType: Optional[str] = None
    date: Optional[str] = None
    time: Optional[str] = None
    attendees: Optional[str] = None
    topicsDiscussed: Optional[str] = None
    materialsShared: Optional[str] = None
    samplesDistributed: Optional[str] = None
    sentiment: Optional[str] = None
    outcomes: Optional[str] = None
    followUpActions: Optional[str] = None
    followUpDate: Optional[str] = None
    aiSummary: Optional[str] = None
    suggestedAction: Optional[str] = None