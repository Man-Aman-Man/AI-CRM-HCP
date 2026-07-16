import type { InteractionForm } from "../types/interaction";

export function editInteraction(
  text: string
): Partial<InteractionForm> {
  const data: Partial<InteractionForm> = {};

  const lower = text.toLowerCase();

  const doctor =
    text.match(/dr\.?\s+[A-Za-z]+/i);

  if (doctor) {
    data.hcpName = doctor[0];
  }

  if (lower.includes("positive")) {
    data.sentiment = "positive";
  }

  if (lower.includes("negative")) {
    data.sentiment = "negative";
  }

  if (lower.includes("neutral")) {
    data.sentiment = "neutral";
  }

  return data;
}