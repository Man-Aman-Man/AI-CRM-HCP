import type { InteractionForm } from "../types/interaction";

export function parseInteraction(
  text: string
): Partial<InteractionForm> {
  const data: Partial<InteractionForm> = {};

  const lower = text.toLowerCase();

  // Doctor Name
  const doctorMatch =
    text.match(/dr\.?\s+[A-Za-z]+/i);

  if (doctorMatch) {
    data.hcpName = doctorMatch[0];
  }

  // Sentiment
  if (lower.includes("positive")) {
    data.sentiment = "positive";
  }

  if (lower.includes("negative")) {
    data.sentiment = "negative";
  }

  if (lower.includes("neutral")) {
    data.sentiment = "neutral";
  }

  // Materials
  if (
    lower.includes("brochure") ||
    lower.includes("brochures")
  ) {
    data.materialsShared = "Brochures";
  }

  // Samples
  if (
    lower.includes("sample") ||
    lower.includes("samples")
  ) {
    data.samplesDistributed =
      "Samples Distributed";
  }

  // Topics
  if (lower.includes("discussed")) {
    const parts =
      text.split("discussed");

    if (parts.length > 1) {
      data.topicsDiscussed =
        parts[1].trim();
    }
  }

  // Date
  if (lower.includes("today")) {
    data.date =
      new Date()
        .toISOString()
        .split("T")[0];
  }

  // Time
  data.time =
    new Date().toLocaleTimeString(
      [],
      {
        hour: "2-digit",
        minute: "2-digit",
      }
    );

  return data;
}