export type ToolName =
  | "log"
  | "edit"
  | "clear"
  | "summary"
  | "next_action";

export function detectTool(
  message: string
): ToolName {
  const text = message.toLowerCase();

  if (
    text.includes("actually") ||
    text.includes("change") ||
    text.includes("update")
  ) {
    return "edit";
  }

  if (
    text.includes("remove") ||
    text.includes("clear")
  ) {
    return "clear";
  }

  if (
    text.includes("summarize") ||
    text.includes("summary")
  ) {
    return "summary";
  }

  if (
    text.includes("next action") ||
    text.includes("what should i do") ||
    text.includes("follow up")
  ) {
    return "next_action";
  }

  return "log";
}