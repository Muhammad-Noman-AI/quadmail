import { expect, test } from "vitest";
import template from "./update-workflow.yml?raw";

// Empty in a Deploy-button copy, which has no .github/ folder.
const own = import.meta.glob<string>("../../../.github/workflows/update.yml", { query: "?raw", import: "default", eager: true });

test("the workflow the Usage page offers is the one this repository uses", () => {
  for (const workflow of Object.values(own)) expect(template).toBe(workflow);
});
