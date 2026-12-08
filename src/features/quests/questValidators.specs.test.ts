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
