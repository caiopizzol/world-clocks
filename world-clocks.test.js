import { expect, test } from "bun:test";
import cities from "./cities.json";

test("every default city is in cities.json", async () => {
  const source = await Bun.file(`${import.meta.dir}/world-clocks.js`).text();
  // The page script has no exports, so return the list instead of starting the page.
  const loadDefaults = new Function(source.replace(/init\(\);\s*$/, "return DEFAULT_CITIES;"));
  const names = new Set(cities.map((city) => city.name));

  const defaults = loadDefaults();
  expect(defaults).not.toBeEmpty();
  expect(defaults.filter((name) => !names.has(name))).toEqual([]);
});
