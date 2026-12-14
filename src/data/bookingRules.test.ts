import { createRequire } from "node:module";
import { describe, expect, it } from "vitest";
import { customTokyoLine, largeGroupLine, paymentLine } from "./bookingRules";

const require = createRequire(import.meta.url);
const { formatAutoReplyGroupNote, totalGuests } = require("../../netlify/functions/tourCatalog.cjs");

describe("bookingRules", () => {
  it("lists the custom Tokyo rates from one table", () => {
    expect(customTokyoLine("en")).toContain("4 h ¥50,000 · 6 h ¥60,000 · 8 h ¥70,000");
    expect(customTokyoLine("es")).toContain("8 h ¥80,000");
  });

  it("describes large groups and payment", () => {
    expect(largeGroupLine("en")).toContain("+¥20,000 (half day)");
    expect(paymentLine("en")).toContain("30% deposit");
    expect(paymentLine("es")).toContain("depósito del 30%");
  });

  it("adds a group note to the auto-reply only for 7 or more travelers", () => {
    expect(totalGuests("2 adults, 1 children")).toBe(3);
    expect(formatAutoReplyGroupNote("2 adults", "en")).toBeUndefined();
    expect(formatAutoReplyGroupNote("8 adults, 2 children", "en")).toContain("+¥30,000 (full day)");
    expect(formatAutoReplyGroupNote("14 adults", "es")).toContain("dos guías");
  });
});
