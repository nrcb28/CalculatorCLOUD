import { expect, it } from "vitest";
import { projectCosts } from "./projections";

it("conserva los céntimos de las etiquetas con importes grandes", () => {
  const data = projectCosts("9007199254740993.01");
  expect(data[0].exact).toBe("9007199254740993.01");
  expect(data[11].exact).toBe("108086391056891916.12");
});
