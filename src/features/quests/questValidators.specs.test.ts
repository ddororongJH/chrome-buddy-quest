import { describe, expect, it } from "vitest";
import { validateEvent } from "./questValidators";

describe("PC spec and Windows version quests", () => {
  it("passes each quest only with its own copy button", () => {
    expect(validateEvent("pc-specs", { type: "SPECS_COPIED", part: "device" })).toBe("pass");
    expect(validateEvent("pc-specs", { type: "SPECS_COPIED", part: "windows" })).toBe("ignore");
    expect(validateEvent("windows-version", { type: "SPECS_COPIED", part: "windows" })).toBe("pass");
    expect(validateEvent("windows-version", { type: "SPECS_COPIED", part: "device" })).toBe("ignore");
  });
});

describe("Wi-Fi and hotspot quests", () => {
  it("passes only when turned on", () => {
    expect(validateEvent("wifi-on", { type: "WIFI_TOGGLED", on: true })).toBe("pass");
    expect(validateEvent("wifi-on", { type: "WIFI_TOGGLED", on: false })).toBe("ignore");
    expect(validateEvent("hotspot-on", { type: "HOTSPOT_TOGGLED", on: true })).toBe("pass");
    expect(validateEvent("hotspot-on", { type: "HOTSPOT_TOGGLED", on: false })).toBe("ignore");
  });
});

describe("cookie quest", () => {
  it("passes only when cookies were included", () => {
    expect(validateEvent("edge-clear-cookies", { type: "BROWSING_DATA_CLEARED", cookies: true })).toBe("pass");
    expect(validateEvent("edge-clear-cookies", { type: "BROWSING_DATA_CLEARED", cookies: false })).toBe("ignore");
  });
});

describe("Microsoft account and profile quests", () => {
  it("accepts a finished or existing account and a photo change", () => {
    expect(validateEvent("ms-account", { type: "MS_ACCOUNT_CHECKED", joined: true })).toBe("pass");
    expect(validateEvent("ms-account", { type: "MS_ACCOUNT_CHECKED", joined: false })).toBe("ignore");
    expect(validateEvent("ms-profile", { type: "PROFILE_UPDATED", field: "photo" })).toBe("pass");
    expect(validateEvent("ms-profile", { type: "PROFILE_UPDATED", field: "name" })).toBe("ignore");
  });
});
