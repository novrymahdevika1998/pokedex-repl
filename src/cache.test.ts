import { Cache } from "./pokecache.js";
import { test, expect } from "vitest";

test.concurrent.each([
  {
    key: "https://example.com",
    val: "testdata",
    interval: 500,
  }
])("Cache add and get for key: $key", async ({ key, val, interval }) => {
  const cache = new Cache(interval);
  cache.add<string>(key, val);
  const cachedData = cache.get<string>(key);

  expect(cachedData).toBeDefined();
  expect(cachedData).toBe(val);

  await new Promise((resolve) => setTimeout(resolve, interval + 100));
  const reapedData = cache.get<string>(key);
  expect(reapedData).toBeUndefined();

  cache.stopReapLoop();
});