import type { InteractionForm } from "../types/interaction";

export function suggestAction(
  form: InteractionForm
) {
  if (
    form.sentiment === "positive"
  ) {
    return "Schedule a follow-up meeting and share additional efficacy materials.";
  }

  if (
    form.sentiment === "neutral"
  ) {
    return "Share more product information and check interest next week.";
  }

  if (
    form.sentiment === "negative"
  ) {
    return "Address concerns before scheduling another meeting.";
  }

  return "No recommendation available.";
}