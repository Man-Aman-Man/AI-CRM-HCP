import type { InteractionForm } from "../types/interaction";

export function clearField(
  text: string
): Partial<InteractionForm> {
  const data: Partial<InteractionForm> = {};

  const lower = text.toLowerCase();

  if (lower.includes("brochure")) {
    data.materialsShared = "";
  }

  if (lower.includes("sample")) {
    data.samplesDistributed = "";
  }

  if (lower.includes("sentiment")) {
    data.sentiment = "";
  }

  return data;
}