import { describe, it, expect } from "vitest";
import { filterByCategory } from "../features.js";

const SAMPLE_ITEMS = [
  { id: "1", name: "Nasi Lemak", category: "Rice" },
  { id: "2", name: "Mee Goreng", category: "Noodles" },
  { id: "3", name: "Teh Tarik", category: "Drinks" },
  { id: "4", name: "Chicken Rice", category: "Rice" },
];

describe("filterByCategory", () => {
  it("returns only items matching one category", () => {
    const result = filterByCategory(SAMPLE_ITEMS, "Rice");
    expect(result).toHaveLength(2);
    expect(result.map((i) => i.name)).toEqual(["Nasi Lemak", "Chicken Rice"]);
  });

  it('returns all items when category is "All"', () => {
    const result = filterByCategory(SAMPLE_ITEMS, "All");
    expect(result).toEqual(SAMPLE_ITEMS);
  });

  it("returns an empty array for an unknown category", () => {
    const result = filterByCategory(SAMPLE_ITEMS, "Desserts");
    expect(result).toEqual([]);
  });
});
