import { expect, test } from "@playwright/test";
import { e2eCredentials, signInViaUi } from "./helpers/auth";

test.use({ trace: "off", video: "off", screenshot: "off" });

test("Maths chat explains the design conditions and answers a fraction follow-up", async ({ page, baseURL }) => {
  test.skip(process.env.GIGA3_E2E_MATHS_CHAT_ONLY !== "true", "Opt in to the two-turn production maths check.");
  expect(baseURL).toBe("https://www.giga3ai.com");
  test.setTimeout(420_000);
  const credentials = e2eCredentials();
  if (!credentials) throw new Error("Dedicated production chat test account credentials are missing.");

  try {
    await signInViaUi(page, credentials.email, credentials.password);
  } catch {
    throw new Error("Could not sign in with the dedicated production chat test account.");
  }
  await page.goto("/chat/");
  const composer = page.getByPlaceholder(/message giga3/i);
  await expect(composer).toBeVisible({ timeout: 45_000 });

  async function send(prompt: string) {
    const replies = page.locator(".chat-message-turn-assistant");
    const next = await replies.count();
    await composer.fill(prompt);
    await composer.press("Enter");
    return replies.nth(next).locator(".chat-assistant-body");
  }

  const first = await send(
    "Can a balanced incomplete block design with v = 8, r = 8, k = 4 and b = 16 exist? Show the two conditions in clear steps and give the exact fraction for the pair count."
  );
  await expect(first.locator("mfrac").filter({ hasText: /^247$/ }).first()).toBeVisible({ timeout: 150_000 });
  await expect(first).toContainText(/whole number|integer/i, { timeout: 150_000 });
  await expect(first).toContainText(/cannot exist|does not exist|no (?:such|valid)|is (?:not possible|impossible)/i, {
    timeout: 150_000,
  });
  await expect(first.locator(".chat-md-math-fallback")).toHaveCount(0);

  const followUp = await send("Put it in a proper fraction form.");
  await expect(followUp.locator("mfrac").filter({ hasText: /^37$/ }).first()).toBeVisible({ timeout: 150_000 });
  await expect(followUp).toContainText(/mixed number|improper fraction|greater than one|greater than 1/i, {
    timeout: 150_000,
  });
  await expect(followUp.locator(".chat-md-math-fallback")).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
