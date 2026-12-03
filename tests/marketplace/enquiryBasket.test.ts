import { describe, expect, it } from "vitest";
import { enquiryBasketStorageKey, parseEnquiryBasket } from "../../web/lib/marketplace/enquiryBasket";

describe("device-local enquiry basket", () => {
  it("scopes saved quantities to each shop", () => {
    expect(enquiryBasketStorageKey(" Shop-A ")).toBe(enquiryBasketStorageKey("shop-a"));
    expect(enquiryBasketStorageKey("shop-a")).not.toBe(enquiryBasketStorageKey("shop-b"));
  });
  it("restores only valid bounded quantities", () => {
    expect(parseEnquiryBasket('{"a":2,"b":99,"c":0,"d":100,"e":1.5,"f":"2","__proto__":1}')).toEqual({a:2,b:99});
  });
  it("handles unavailable, malformed or oversized stored data", () => {
    for (const value of [null, "", "not json", "[]", "null", "x".repeat(20001)]) {
      expect(parseEnquiryBasket(value)).toEqual({});
    }
  });
});
