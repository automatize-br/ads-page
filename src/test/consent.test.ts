import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { canTrack } from "../lib/consent";

const values = new Map<string, string>();
beforeEach(() => {
  values.clear();
  Object.defineProperty(globalThis, "window", { configurable: true, value: {} });
  Object.defineProperty(globalThis, "localStorage", { configurable: true, value: { getItem: (key: string) => values.get(key) ?? null } });
  Object.defineProperty(globalThis, "location", { configurable: true, value: { hostname: "example.test" } });
  Object.defineProperty(globalThis, "navigator", { configurable: true, value: { globalPrivacyControl: false } });
  globalThis.fetch = async () => new Response("h=example.test\nloc=DE\n");
});

test("No-banner route blocks advertising in consent regions", async () => {
  assert.equal(await canTrack("advertising"), false);
});

test("Analytics acceptance never permits advertising", async () => {
  values.set("cookie_consent_analytics", JSON.stringify({ choice: "granted", at: Date.now() }));
  assert.equal(await canTrack("advertising"), false);
});

test("Explicit advertising acceptance allows tracking", async () => {
  values.set("cookie_consent_advertising", JSON.stringify({ choice: "granted", at: Date.now() }));
  assert.equal(await canTrack("advertising"), true);
});

test("Browser privacy signal overrides saved acceptance", async () => {
  values.set("cookie_consent_advertising", JSON.stringify({ choice: "granted", at: Date.now() }));
  Object.defineProperty(globalThis, "navigator", { configurable: true, value: { globalPrivacyControl: true } });
  assert.equal(await canTrack("advertising"), false);
});

test("Explicit refusal blocks advertising", async () => {
  values.set("cookie_consent_advertising", JSON.stringify({ choice: "denied", at: Date.now() }));
  assert.equal(await canTrack("advertising"), false);
});