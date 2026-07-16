import type { InteractionForm } from "../types/interaction";

export function generateSummary(
  form: InteractionForm
) {
  return `
Doctor: ${form.hcpName}

Topics:
${form.topicsDiscussed}

Sentiment:
${form.sentiment}

Materials:
${form.materialsShared}
`;
}