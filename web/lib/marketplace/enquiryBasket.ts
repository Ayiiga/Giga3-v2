/** Device-local preference only: never an order, payment or stock reservation. */
export function enquiryBasketStorageKey(handle: string): string {
  return "giga3:enquiry-basket:v1:" + encodeURIComponent(handle.trim().toLowerCase());
}

export function parseEnquiryBasket(raw: string | null): Record<string, number> {
  if (!raw || raw.length > 20000) return {};
  try {
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== "object" || Array.isArray(value)) return {};
    const entries = Object.entries(value).filter(([id, quantity]) =>
      /^[a-zA-Z0-9_-]{1,128}$/.test(id) &&
      id !== "__proto__" && id !== "constructor" && id !== "prototype" &&
      typeof quantity === "number" && Number.isInteger(quantity) && quantity > 0 && quantity <= 99
    ).slice(0, 200);
    return Object.fromEntries(entries);
  } catch {
    return {};
  }
}
