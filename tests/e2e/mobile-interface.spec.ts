import { expect, test, type Page } from "@playwright/test";

test.use({ serviceWorkers: "block" });

async function browseActivity(page: Page, activity: string) {
  const browse = page.getByRole("button", { name: "Browse activities", exact: true });
  if (await browse.getAttribute("aria-pressed") !== "true") await browse.click();
  await page.getByRole("combobox", { name: "Choose an activity", exact: true }).selectOption({ label: activity });
}

test("Learn exposes each school band, the university pathway and searchable tools", async ({ page }) => {
  await page.goto("/gigalearn/");
  const home = page.locator(".learning-home");
  for (const [name, levels] of [["Early Years", 2], ["Basic 1–6", 6], ["JHS", 3], ["SHS", 3]] as const) {
    await home.getByRole("button", { name, exact: true }).click();
    await expect(home.locator('a[href*="tab=learn"],a[href*="tab=early-years"]')).toHaveCount(levels);
  }
  await home.getByRole("button", { name: "University" }).click();
  await expect(home.getByRole("link", { name: /University study/ })).toBeVisible();
  await home.getByRole("searchbox").fill("worksheets");
  await expect(home.getByRole("link", { name: /Teaching materials/ })).toBeVisible();
  await expect(home.locator(".learning-tools a")).toHaveCount(1);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("Learn exposes working starter activities in all four worlds", async ({ page }) => {
  await page.goto("/gigalearn/");
  await page.getByRole("link", { name: /Discovery World/ }).click();
  await page.getByRole("button", { name: "Play & practise", exact: true }).click();
  const discovery = page.getByRole("combobox", { name: "Discovery activity" });
  await discovery.selectOption("creche");
  await expect(page.getByRole("heading", { name: "Roll and take turns" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Sphere" })).toHaveCount(0);
  await discovery.selectOption("kg");
  const shapes = page.getByRole("region", { name: "Flat and solid shapes" });
  await shapes.getByRole("button", { name: "Sphere", exact: true }).click();
  await expect(shapes.getByRole("status")).toContainText("Correct");

  await page.getByRole("link", { name: "Back to Learn" }).click();
  await page.getByRole("link", { name: /Foundation World/ }).click();
  const subjects = page.getByRole("combobox", { name: "Subject", exact: true });
  await expect(subjects).toHaveValue("math");
  await expect(page.getByRole("group", { name: "Activity mode" }).getByRole("button")).toHaveCount(2);
  await page.getByRole("button", { name: "Add a counter" }).click();
  await page.getByRole("button", { name: "Add a counter" }).click();
  await page.getByRole("button", { name: "4", exact: true }).click();
  await expect(page.getByRole("status").filter({ hasText: "Start at three" })).toBeVisible();
  await page.getByRole("button", { name: "5", exact: true }).click();
  await expect(page.getByRole("status").filter({ hasText: "Count on from three" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Make Ten", exact: true })).toBeVisible();
  await page.reload();
  await expect(page.getByRole("heading", { name: "Make Ten", exact: true })).toBeVisible();
  await expect(page.getByText("1 of 7 completed", { exact: true })).toBeVisible();
  await subjects.selectOption("reading");
  await browseActivity(page, "Story time");
  const reading = page.getByRole("region", { name: "Mansa and the mangoes" });
  await reading.getByRole("button", { name: "To share them with her brother" }).click();
  await expect(reading.getByRole("status")).toContainText("The second sentence");
  await subjects.selectOption("math");
  await browseActivity(page, "Try a new example");
  const review = page.getByRole("region", { name: "Practice and review" });
  await expect(review.getByRole("button", { name: "Check answer" })).toBeDisabled();
  await review.getByRole("button", { name: "Show a hint" }).click();
  await expect(review.getByText("Use four counters", { exact: false })).toBeVisible();
  await review.getByRole("button", { name: "6", exact: true }).click();
  await review.getByRole("button", { name: "Check answer" }).click();
  await expect(review.getByText("Four plus two is six", { exact: false })).toBeVisible();
  await review.getByRole("button", { name: "Try another example" }).click();
  await expect(review.getByText("There are five books", { exact: false })).toBeVisible();

  await page.getByRole("link", { name: "Back to Learn" }).click();
  await page.getByRole("link", { name: /Exploration World/ }).click();
  await browseActivity(page, "Sink or float");
  const model = page.getByRole("region", { name: "Sink or float simulation" });
  await expect(model.getByRole("button", { name: "Test in the model" })).toBeDisabled();
  await model.getByRole("button", { name: "Dense solid stone" }).click();
  await model.getByRole("button", { name: "Sinks", exact: true }).click();
  await model.getByRole("button", { name: "Test in the model" }).click();
  await expect(model.locator(".gigalearn-tank-piece")).toHaveAttribute("data-position", "sinks");
  await expect(model.locator(".gigalearn-tank-piece")).toHaveCSS("animation-name", "gigalearn-drop");
  await model.getByText(/Model observations ·/).click();
  await expect(model.getByRole("table")).toContainText("Dense solid stone");
  await expect(model.getByRole("status")).toContainText("denser than water");

  await page.getByRole("link", { name: "Back to Learn" }).click();
  await page.getByRole("link", { name: /Mastery World/ }).click();
  await page.getByRole("button", { name: /paired shaded and unshaded plots/ }).click();
  await expect(page.getByRole("status").filter({ hasText: "compare the conditions directly" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Open BECE practice" })).toHaveAttribute("href", "/gigalearn/exam/bece/");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("Learn exposes guided experiments that wait for a correct conclusion", async ({ page }) => {
  await page.goto("/gigalearn/?world=exploration");
  const tank = page.getByRole("region", { name: "Sink or float simulation" });
  const testModel = tank.getByRole("button", { name: "Test in the model" });
  await tank.getByRole("button", { name: "Sinks", exact: true }).click();
  await testModel.click();
  await expect(tank.getByRole("status")).toContainText("Try again");
  await expect(tank.getByRole("button", { name: "Dry wooden block" })).toHaveAttribute("aria-pressed", "true");

  for (const [object, answer] of [["Dry wooden block", "Floats"], ["Dense solid stone", "Sinks"], ["Sealed empty plastic bottle", "Floats"]]) {
    await expect(tank.getByRole("button", { name: object })).toHaveAttribute("aria-pressed", "true");
    await tank.getByRole("button", { name: answer, exact: true }).click();
    await testModel.click();
  }
  await expect(tank.getByText("Water Investigator award")).toBeVisible();
  const shadow = page.getByRole("region", { name: "Shadow Lab" });
  await expect(shadow).toBeVisible();
  await shadow.getByRole("button", { name: "20 cm from the light", exact: true }).click();
  await shadow.getByRole("button", { name: "Test 20 cm from the light" }).click();
  await shadow.getByRole("button", { name: "Test 40 cm from the light" }).click();
  await shadow.getByRole("button", { name: "Moving the object farther from the light" }).click();
  await expect(shadow.getByText("Try again.", { exact: false })).toBeVisible();
  await expect(page.getByRole("region", { name: "Paper Bridge Challenge" })).toHaveCount(0);
  await shadow.getByRole("button", { name: "Moving the object closer to the light" }).click();
  await expect(shadow.getByText("Excellent Light Investigator award")).toBeVisible();
  await expect(page.getByRole("region", { name: "Paper Bridge Challenge" })).toBeVisible();
  await page.getByText("My progress · 2/20", { exact: true }).click();
  await expect(page.getByText("Shadow Lab · Completed · 2 checks · 1 retry", { exact: true })).toBeVisible();
});

test("Learn exposes six practicals with recorded comparisons and earned awards", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  const activities = [
    ["foundation", "Paper Clip Ruler", "Strip A", "Strip B", "7 clips", "Use clips of different sizes", "Use equal clips with no gaps", "Brilliant Measuring award"],
    ["foundation", "Mini Market", "Three oranges", "Two mangoes", "8 cedis", "Two mangoes", "Three oranges", "Excellent Shopper award"],
    ["exploration", "Shadow Lab", "40 cm from the light", "20 cm from the light", "16 cm", "Moving the object farther from the light", "Moving the object closer to the light", "Excellent Light Investigator award"],
    ["exploration", "Paper Bridge Challenge", "Flat paper", "Accordion folds", "7 counters", "Thicker paper and a smaller gap for the folded bridge", "Same paper and same gap", "Brilliant Bridge Builder award"],
    ["mastery", "Shade Data Lab", "Shaded soil", "Unshaded soil", "32 °C", "Unshaded soil is always exactly 4 °C warmer", "Unshaded soil averaged 4 °C warmer at these sites", "Brilliant Data Analyst award"],
    ["mastery", "Ramp Investigation", "Low ramp", "High ramp", "65 cm", "It guarantees that every run goes the same distance", "It avoids adding a push that could change the distance", "Excellent Experiment Designer award"],
  ];
  let previousWorld = "";
  for (const [world, title, first, second, result, wrong, right, award] of activities) {
    if (world !== previousWorld) await page.goto(`/gigalearn/?world=${world}`);
    previousWorld = world;
    await browseActivity(page, title);
    const lab = page.getByRole("region", { name: title, exact: true });
    const firstTest = lab.getByRole("button", { name: `Test ${first}`, exact: true });
    const secondTest = lab.getByRole("button", { name: `Test ${second}`, exact: true });
    await expect(firstTest).toBeDisabled();
    await lab.getByRole("button", { name: first, exact: true }).tap();
    await firstTest.tap();
    await secondTest.tap();
    await expect(lab.getByText(result, { exact: true })).toBeVisible();
    await expect(lab.getByText("Good investigating!", { exact: false })).toBeVisible();
    await lab.getByRole("button", { name: wrong, exact: true }).last().tap();
    await expect(lab.getByText(award, { exact: true })).toHaveCount(0);
    await lab.getByRole("button", { name: right, exact: true }).last().tap();
    await expect(lab.getByText(award, { exact: true })).toBeVisible();
    await lab.getByText("Try it away from the screen", { exact: true }).tap();
    await expect(lab.locator("details p")).toBeVisible();
    await lab.getByRole("button", { name: "Start again" }).tap();
    await expect(lab.getByText(award, { exact: true })).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});

test("Learn exposes 16 runnable experiments and records three settings in each", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/gigalearn/?world=exploration");
  await browseActivity(page, "Experiment Lab");
  const picker = page.getByRole("combobox", { name: "Choose an experiment", exact: true });
  const visited = new Set<string>();
  const titles = await picker.locator("option").allTextContents();
  for (const title of titles) {
    visited.add(title);
    await picker.selectOption({ label: title });
    const lab = page.getByRole("region", { name: title, exact: true });
    const run = lab.getByRole("button", { name: "Run model", exact: true });
    await expect(run).toBeDisabled();
    await lab.getByRole("group").first().getByRole("button").first().tap();
    for (const choice of await lab.getByRole("group", { name: "Change the test setting" }).getByRole("button").all()) {
      await choice.tap();
      await run.tap();
    }
    await expect(lab.getByText("Recorded results · 3 of 3")).toBeVisible();
    await expect(lab.getByText("Brilliant Investigator award", { exact: true })).toBeVisible();
    if (title === "Sliding Block") await expect(lab.getByText("40 cm", { exact: true })).toBeVisible();
    if (title === "Light the Circuit") {
      await expect(lab.getByText("Yes", { exact: true })).toBeVisible();
      await expect(lab.getByText("No", { exact: true })).toHaveCount(2);
    }
    await lab.getByRole("button", { name: "Start again", exact: true }).tap();
    await expect(run).toBeDisabled();
  }
  expect(visited.size).toBe(16);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("Learn exposes Foundation counters, words, code and colour activities", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/gigalearn/?world=foundation");
  const subjects = page.getByRole("combobox", { name: "Subject", exact: true });
  async function activity(name: string) {
    await browseActivity(page, name);
    return page.getByRole("region", { name, exact: true });
  }
  for (const [name, counts, award] of [
    ["Make Ten", [["More counters", 4]], "Ten Builder award"],
    ["Fair Shares", [["Plate A", 4], ["Plate B", 4], ["Plate C", 4]], "Fair Share Champion award"],
    ["Tens and Ones", [["Ten bundles", 2], ["Single counters", 4]], "Place Value Builder award"],
  ] as const) {
    const task = await activity(name);
    await task.getByRole("button", { name: "Check my work" }).tap();
    await expect(task.getByText("Try another arrangement", { exact: false })).toBeVisible();
    for (const [group, count] of counts) {
      for (let index = 0; index < count; index++) await task.getByRole("button", { name: `Add to ${group}` }).tap();
    }
    await task.getByRole("button", { name: "Check my work" }).tap();
    await expect(task.getByText(award, { exact: true })).toBeVisible();
  }

  await subjects.selectOption("reading");
  const sentence = await activity("Sentence Builder");
  for (const words of [["Mansa", "counts", "mangoes."], ["Kofi", "opens", "the", "bag."], ["Ama", "sings", "a", "song."]]) {
    for (const word of words) await sentence.getByRole("button", { name: word, exact: true }).tap();
    await sentence.getByRole("button", { name: "Check sentence" }).tap();
    const next = sentence.getByRole("button", { name: "Next sentence" });
    if (await next.isVisible()) await next.tap();
  }
  await expect(sentence.getByText("Sentence Builder award", { exact: true })).toBeVisible();
  for (const [name, words, award] of [
    ["Rhyme Pairs", ["hat", "night", "fun"], "Rhyme Finder award"],
    ["Phonics Sound Match", ["mango", "sun", "ship"], "Sound Detective award"],
  ] as const) {
    const task = await activity(name);
    await expect(task.getByRole("button", { name: "Hear the words" })).toBeVisible();
    for (const word of words) {
      await task.getByRole("button", { name: word, exact: true }).tap();
      const next = task.getByRole("button", { name: "Next words" });
      if (await next.isVisible()) await next.tap();
    }
    await expect(task.getByText(award, { exact: true })).toBeVisible();
  }

  await subjects.selectOption("computing");
  const route = await activity("Robot Routes");
  await route.getByRole("button", { name: "Add left" }).tap();
  await route.getByRole("button", { name: "Run commands" }).tap();
  await expect(route.getByText("edge or a barrier", { exact: false })).toBeVisible();
  await route.getByRole("button", { name: "Undo command" }).tap();
  for (const move of ["up", "up", "up", "right", "right"]) await route.getByRole("button", { name: `Add ${move}` }).tap();
  await route.getByRole("button", { name: "Run commands" }).tap();
  await expect(route.getByText("Robot Coder award", { exact: true })).toBeVisible();

  const sorting = await activity("Sort by a Rule");
  for (const fruit of ["Mango", "Orange", "Banana"]) await sorting.getByRole("button", { name: fruit, exact: true }).tap();
  await sorting.getByRole("button", { name: "Check filter" }).tap();
  await expect(sorting.getByText("Rule Maker award", { exact: true })).toBeVisible();

  await subjects.selectOption("arts");
  const patterns = await activity("Colour Patterns");
  for (const colour of ["Blue", "Green", "Pink"]) {
    await patterns.getByRole("button", { name: colour, exact: true }).tap();
    const next = patterns.getByRole("button", { name: "Next pattern" });
    if (await next.isVisible()) await next.tap();
  }
  await expect(patterns.getByText("Pattern Artist award", { exact: true })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("Learn exposes the Maths Path and unlocks operations only after number mastery", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/gigalearn/?world=foundation");
  await browseActivity(page, "Maths Path");
  const chooser = page.getByRole("group", { name: "Choose a maths stage" });
  const stages = ["One-digit multiplication", "Two-digit multiplication", "Three-digit multiplication", "Addition", "Subtraction", "Division"];
  const stageButton = (name: string) => chooser.getByRole("button", { name, exact: true });
  for (const stage of stages) await expect(stageButton(stage)).toBeDisabled();

  async function finish(name: string, answers: number[]) {
    const quiz = page.getByRole("region", { name, exact: true });
    for (const [index, answer] of answers.entries()) {
      await quiz.getByRole("button", { name: String(answer), exact: true }).tap();
      await quiz.getByRole("button", { name: index + 1 === answers.length ? "See my result" : "Next question", exact: true }).tap();
    }
    return quiz;
  }

  const numbers = page.getByRole("region", { name: "Counting and place value", exact: true });
  await numbers.getByRole("button", { name: "3", exact: true }).tap();
  await expect(numbers.getByText("Try again.", { exact: false })).toBeVisible();
  await finish("Counting and place value", [4, 29, 30, 235, 122]);
  await expect(numbers.getByText("Good practice.", { exact: false })).toBeVisible();
  for (const stage of stages) await expect(stageButton(stage)).toBeDisabled();

  await numbers.getByRole("button", { name: "Try a fresh set", exact: true }).tap();
  const masteredNumbers = await finish("Counting and place value", [5, 30, 40, 346, 123]);
  await expect(masteredNumbers.getByText("Number Explorer award", { exact: true })).toBeVisible();
  await expect(stageButton("One-digit multiplication")).toBeEnabled();
  await expect(stageButton("Two-digit multiplication")).toBeDisabled();
  for (const stage of ["Addition", "Subtraction", "Division"]) await expect(stageButton(stage)).toBeEnabled();

  await page.reload();
  await browseActivity(page, "Maths Path");
  await expect(page.getByRole("region", { name: "One-digit multiplication", exact: true })).toBeVisible();
  const one = await finish("One-digit multiplication", [6, 15, 10, 28, 21]);
  await one.getByRole("button", { name: "Continue to Two-digit multiplication", exact: true }).tap();
  const two = await finish("Two-digit multiplication", [36, 120, 180, 169, 364]);
  await two.getByRole("button", { name: "Continue to Three-digit multiplication", exact: true }).tap();
  const three = await finish("Three-digit multiplication", [336, 1170, 1512, 3195, 11536]);
  await expect(three.getByText("Brilliant Multiplier award", { exact: true })).toBeVisible();

  for (const [stage, answers, award] of [
    ["Addition", [14, 24, 62, 183, 385], "Addition Builder award"],
    ["Subtraction", [2, 10, 14, 91, 71], "Subtraction Explorer award"],
    ["Division", [3, 5, 12, 18, 24], "Fair Share Mathematician award"],
  ] as const) {
    await stageButton(stage).tap();
    const quiz = await finish(stage, [...answers]);
    await expect(quiz.getByText(award, { exact: true })).toBeVisible();
  }
  await expect(page.getByText("7 of 7 stages mastered", { exact: true })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("Learn exposes fruit play, audio tracks and lab awards", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/gigalearn/?world=discovery");
  const lesson = page.getByRole("region", { name: "Look and say" });
  const photo = lesson.locator("img");
  const zoom = lesson.getByRole("button", { name: "Zoom picture" });
  await expect(photo).toHaveAttribute("alt", "Object to guess");
  await expect(photo).toHaveJSProperty("complete", true);
  expect((await photo.boundingBox())!.width).toBeGreaterThan(240);
  expect((await zoom.boundingBox())!.height).toBeGreaterThan(800 / 2);
  await zoom.tap();
  await expect(lesson.getByRole("button", { name: "Zoom out" })).toHaveAttribute("aria-pressed", "true");
  expect((await photo.boundingBox())!.width).toBeGreaterThan(320);

  const heardMango = page.waitForResponse(/activities\/discovery\/mango\.mp3/);
  await lesson.getByRole("button", { name: "Hear name" }).tap();
  expect((await heardMango).ok()).toBe(true);
  await expect(photo).toHaveAttribute("alt", "Mango");
  await lesson.getByRole("button", { name: "Next picture" }).tap();
  await expect(photo).toHaveAttribute("alt", "Object to guess");
  await lesson.getByRole("button", { name: "Home and school" }).tap();
  const heardBall = page.waitForResponse(/activities\/discovery\/ball\.mp3/);
  await lesson.getByRole("button", { name: "Hear name" }).tap();
  expect((await heardBall).ok()).toBe(true);
  await expect(photo).toHaveAttribute("alt", "Ball");
  for (const [category, firstPicture, count] of [
    ["Domestic animals", "Dog", 20],
    ["Wildlife", "Lion", 20],
    ["Body parts", "Eye", 10],
  ] as const) {
    await lesson.getByRole("button", { name: category }).tap();
    await expect(lesson.locator('[aria-label="Picture progress"]')).toHaveText(`1 / ${count}`);
    await expect(photo).toHaveAttribute("alt", "Object to guess");
    await lesson.getByRole("button", { name: "Hear name" }).tap();
    await expect(photo).toHaveAttribute("alt", firstPicture);
    await expect(photo).toHaveJSProperty("complete", true);
    expect(await photo.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
  }
  await lesson.getByRole("button", { name: "Fruits" }).tap();
  await lesson.getByRole("button", { name: "Hear name" }).tap();
  await lesson.getByRole("button", { name: "Play Fruit Finder" }).tap();

  const game = page.getByRole("region", { name: "Fruit Finder", exact: true });
  await expect(game.locator("img").filter({ visible: true })).toHaveCount(2);
  const heardPrompt = page.waitForResponse(/activities\/discovery\/find-orange\.mp3/);
  await game.getByRole("button", { name: "Find the orange", exact: true }).tap();
  expect((await heardPrompt).ok()).toBe(true);
  await game.getByRole("button", { name: "Pineapple", exact: true }).tap();
  await expect(game.getByText("Try the other picture.")).toBeVisible();
  await expect(game.getByRole("button", { name: "Find the next fruit" })).toBeDisabled();
  const baskets = [
    ["Orange", "Banana", "Mango", "Pawpaw", "Pineapple"],
    ["Coconut", "Apple", "Plantain", "Watermelon", "Guava"],
    ["Avocado", "Lemon", "Lime", "Grapes", "Strawberry"],
    ["Pear", "Plum", "Dates", "Peach", "Passion fruit"],
  ];
  for (const [basketIndex, fruits] of baskets.entries()) {
    await expect(game.getByText(`Basket ${basketIndex + 1} of 4 · Fruit 1 of 5`)).toBeVisible();
    for (const [index, fruit] of fruits.entries()) {
      const choice = game.getByRole("button", { name: fruit, exact: true });
      const picture = choice.locator("img");
      await choice.tap();
      await expect(picture).toHaveJSProperty("complete", true);
      expect(await picture.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
      await expect(game.getByText(`Well spotted! ${fruit}.`)).toBeVisible();
      await game.getByRole("button", { name: index === fruits.length - 1 ? "See my award" : "Find the next fruit" }).tap();
    }
    if (basketIndex < baskets.length - 1) {
      await expect(game.getByText("Basket award")).toBeVisible();
      await game.getByRole("button", { name: "Next basket" }).tap();
    }
  }
  await expect(game.getByText("Fruit Finder award")).toBeVisible();
  await expect(game.getByText("You matched all 20 fruits!")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.getByRole("combobox", { name: "Discovery activity" }).selectOption("music");
  const music = page.getByRole("region", { name: "Songs and rhymes" });
  const audio = music.locator("audio");
  const song = await audio.getAttribute("src");
  expect(song).toContain("count-and-clap.mp3");
  expect((await page.request.get(song!)).ok()).toBe(true);
  await music.getByRole("button", { name: "Mango Sweet" }).tap();
  const rhyme = await audio.getAttribute("src");
  expect(rhyme).toContain("rhyme-mango-en.mp3");
  expect((await page.request.get(rhyme!)).ok()).toBe(true);

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/gigalearn/?world=exploration");
  await browseActivity(page, "Sink or float");
  const model = page.getByRole("region", { name: "Sink or float simulation" });
  for (const [name, position] of [["Dry wooden block", "floats"], ["Dense solid stone", "sinks"], ["Sealed empty plastic bottle", "floats"]]) {
    await model.getByRole("button", { name }).tap();
    await model.getByRole("button", { name: "Sinks", exact: true }).tap();
    await model.getByRole("button", { name: "Test in the model" }).tap();
    await expect(model.locator(".gigalearn-tank-piece")).toHaveAttribute("data-position", position);
    await expect(model.locator(".gigalearn-tank-piece")).toHaveCSS("animation-name", "none");
  }
  await expect(model.getByText("Water Investigator award")).toBeVisible();
  await expect(model.getByText(/Model observations · 3 of 3/)).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test.describe("Discovery service worker", () => {
  test.use({ serviceWorkers: "allow" });

  test("Learn exposes offline replay for a previously loaded Discovery sound", async ({ page }) => {
    await page.goto("/gigalearn/?world=discovery", { waitUntil: "domcontentloaded" });
    // Install the released worker explicitly so this test isolates its audio
    // behavior. The production service-worker suite checks app registration.
    await page.evaluate(async () => {
      await navigator.serviceWorker.register("/sw.js", { scope: "/" });
    });
    await expect.poll(() => page.evaluate(() => navigator.serviceWorker.controller?.state), {
      timeout: 15_000,
      message: "The Discovery page should be controlled by the released service worker",
    }).toBe("activated");
    const clip = "/gigalearn/activities/discovery/mango.mp3";
    async function readSample() {
      return page.evaluate(async (path) => {
        const response = await fetch(path, { headers: { Range: "bytes=0-511" } });
        return {
          status: response.status,
          range: response.headers.get("Content-Range"),
          bytes: Array.from(new Uint8Array(await response.arrayBuffer())),
        };
      }, clip);
    }
    const online = await readSample();
    expect(online.status).toBe(206);
    expect(online.range).toMatch(/^bytes 0-511\/\d+$/);
    expect(online.bytes).toHaveLength(512);
    await page.context().setOffline(true);
    try {
      expect(await readSample()).toEqual(online);
      // Verify real media playback, not just a successful range response.
      await page.evaluate(() => {
        const probe = { ended: false, failed: false };
        Object.assign(window, { __discoveryOfflinePlayback: probe });
        const original = HTMLMediaElement.prototype.play;
        HTMLMediaElement.prototype.play = function () {
          if (this.src.includes("/activities/discovery/mango.mp3")) {
            this.addEventListener("ended", () => { probe.ended = true; }, { once: true });
            this.addEventListener("error", () => { probe.failed = true; }, { once: true });
          }
          return original.call(this);
        };
      });
      const lesson = page.getByRole("region", { name: "Look and say" });
      await lesson.getByRole("button", { name: "Hear name" }).tap();
      await expect.poll(() => page.evaluate(() => {
        const probe = (window as unknown as { __discoveryOfflinePlayback: { ended: boolean; failed: boolean } }).__discoveryOfflinePlayback;
        return probe.ended && !probe.failed;
      }), { timeout: 15_000 }).toBe(true);
    } finally {
      await page.context().setOffline(false);
    }
  });
});

test("Discover keeps the keyboard target while filters and results update", async ({ page }) => {
  await page.goto("/gigasocial/?tab=discover");
  const input = page.getByRole("textbox", { name: "Search posts", exact: true });
  await input.fill("science");
  // Wait beyond the search debounce so this also covers the query's loading state.
  await expect.poll(() => input.evaluate(node => document.activeElement === node), {
    intervals: [350],
  }).toBe(true);
  await input.pressSequentially(" lesson", { delay: 80 });
  await expect(input).toHaveValue("science lesson");
  await expect(input).toBeFocused();
  const filter = page.getByRole("button", { name: "Education", exact: true }).last();
  await filter.click();
  await expect(filter).toHaveAttribute("aria-pressed", "true");
  await expect(input).toHaveValue("science lesson");
});

test("Social media stage loops photos and keeps manual controls on screen", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "onLine", { get: () => false });
    const now = Date.now();
    localStorage.setItem("gigasocial-feed-offline-snapshot-v1", JSON.stringify({
      savedAt: now, posts: [{
        _id: "local-gallery", body: "Science field notes. " + "Our class observed how the river changes after rainfall. ".repeat(5), mediaType: "gallery", postType: "image",
        mediaUrls: ["/images/interface/course.webp", "/images/interface/jhs.webp"], createdAt: now,
        author: { displayName: "Science Club", handle: "scienceclub" }, likeCount: 2, commentCount: 0, shareCount: 0,
      }],
    }));
  });
  await page.goto("/gigasocial/", { waitUntil: "domcontentloaded" });
  const card = page.locator("#gigasocial-feed-posts article").first();
  await card.locator(".gigasocial-post-card__media-region").evaluate(el => el.scrollIntoView({ block: "start" }));
  const controls = card.getByRole("group", { name: "Photo controls" });
  await expect(card.locator("img.gigasocial-feed-media-frame").first()).toHaveCSS("object-fit", "contain");
  await expect(page.getByRole("list", { name: "Feed posts" })).toHaveCSS("scroll-snap-type", "y mandatory");
  await expect(card.locator(".social-stage-caption")).toHaveCSS("position", "absolute");
  await expect(card.locator(".gigasocial-post-card__media-actions")).toHaveCSS("position", "absolute");
  await expect(controls.getByRole("button", { name: "Pause slideshow" })).toBeVisible();
  await expect(controls).toContainText("2 / 2", { timeout: 8500 });
  await controls.getByRole("button", { name: "Pause slideshow" }).click();
  await controls.getByRole("button", { name: "Next photo" }).click();
  await expect(controls).toContainText("1 / 2");
  const frame = card.locator(".gigasocial-feed-media--gallery").first();
  await frame.evaluate(target => {
    const touch = (clientX: number) => new Touch({ identifier: 1, target, clientX, clientY: 120 });
    target.dispatchEvent(new TouchEvent("touchstart", { bubbles: true, touches: [touch(160)] }));
    target.dispatchEvent(new TouchEvent("touchend", { bubbles: true, changedTouches: [touch(65)] }));
  });
  await expect(controls).toContainText("2 / 2");
  await card.getByRole("button", { name: "See more" }).click();
  await expect(card.getByRole("button", { name: "See less" })).toHaveAttribute("aria-expanded", "true");
  await card.getByRole("button", { name: "See less" }).click();
  await card.getByRole("button", { name: "Open comments" }).click();
  const comments = page.getByRole("dialog", { name: "Post comments" });
  await expect(comments).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(comments).toBeHidden();
  await expect(card.getByRole("button", { name: "Open comments" })).toBeFocused();
  await expect(card.getByRole("button", { name: "Save post", exact: true })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Feed navigation" }).getByText("Create")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("Social media stage fits portrait and landscape videos and opens fullscreen", async ({ page }) => {
  const sizes = ["90x160", "160x90"];
  for (const size of sizes) {
    await page.route("**/adaptive-test/" + size + ".webm", route => route.fulfill({
      path: "tests/fixtures/adaptive-media/" + size + ".webm",
      contentType: "video/webm",
    }));
  }
  await page.goto("/robots.txt");
  await page.evaluate(async sizes => {
    const db = await new Promise<IDBDatabase>((resolve, reject) => {
      const request = indexedDB.open("giga3-gigasocial-stories-cache", 1);
      request.onupgradeneeded = () => {
        request.result.createObjectStore("meta", { keyPath: "postId" });
        request.result.createObjectStore("blobs");
      };
      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve(request.result);
    });
    const now = Date.now();
    const sources = await Promise.all(sizes.map(async size => {
      const url = "/adaptive-test/" + size + ".webm";
      const blob = await (await fetch(url)).blob();
      return { size, url, blob };
    }));
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(["meta", "blobs"], "readwrite");
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
      for (const { size, url, blob } of sources) {
        tx.objectStore("meta").put({ postId: size, sourceMediaUrl: url, mediaBytes: blob.size, thumbnailBytes: 0, cachedAt: now, viewedAt: now, lastAccessedAt: now });
        tx.objectStore("blobs").put(blob, size + ":media");
      }
    });
    db.close();
    localStorage.setItem("gigasocial-feed-offline-snapshot-v1", JSON.stringify({
      savedAt: now,
      posts: sources.map(({ size, url }) => ({
        _id: size, body: size + " video sample", mediaType: "video", postType: "video",
        mediaItems: [{ type: "video", url }], createdAt: now,
        author: { displayName: "Science Club", handle: "scienceclub" },
        likeCount: 0, commentCount: 0, shareCount: 0,
      })),
    }));
  }, sizes);
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "onLine", { get: () => false });
  });
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/gigasocial/");
  for (const [index, size] of sizes.entries()) {
    const post = page.locator("#gigasocial-post-" + size);
    const video = post.locator("video");
    const [width, height] = size.split("x").map(Number);
    await expect.poll(() => video.evaluate(node => (node as HTMLVideoElement).videoWidth)).toBe(width);
    await expect(video).toHaveCSS("object-fit", "contain");
    const bounds = (await video.boundingBox())!;
    expect(bounds.width).toBeGreaterThanOrEqual(350);
    expect(bounds.height).toBeGreaterThanOrEqual(780);
    expect(await video.evaluate(node => (node as HTMLVideoElement).videoHeight)).toBe(height);
    if (index === 0) {
      await expect(post.getByRole("button", { name: "Enhance", includeHidden: true })).toBeHidden();
      await post.getByRole("combobox", { name: "Video framing" }).selectOption("fill");
      await expect(video).toHaveCSS("object-fit", "cover");
      await post.getByRole("combobox", { name: "Video framing" }).selectOption("fit");
      await expect(video).toHaveCSS("object-fit", "contain");
    }
  }
  const immersive = page.getByRole("button", { name: "Immersive view" });
  await expect(immersive).toHaveAttribute("aria-pressed", "true");
  const stageList = page.getByRole("list", { name: "Feed posts" });
  await expect(stageList).toHaveCSS("scroll-snap-type", "y mandatory");
  await expect(stageList).toHaveCSS("height", "800px");
  await page.setViewportSize({ width: 800, height: 360 });
  await expect(stageList).toHaveCSS("height", "360px");
  const landscapeVideo = page.locator("#gigasocial-post-160x90 video");
  await expect(landscapeVideo).toHaveCSS("object-fit", "contain");
  expect((await landscapeVideo.boundingBox())!.width).toBeGreaterThanOrEqual(790);
  await page.setViewportSize({ width: 360, height: 800 });
  await immersive.click();
  const widePost = page.locator("#gigasocial-post-160x90");
  await widePost.getByRole("button", { name: "Full screen", exact: true }).click();
  await expect(widePost.getByRole("button", { name: "Exit full screen" })).toBeVisible();
  await page.setViewportSize({ width: 800, height: 360 });
  await expect(widePost.locator("video")).toHaveCSS("object-fit", "contain");
  await widePost.getByRole("button", { name: "Exit full screen" }).click();
  const fullscreen = widePost.getByRole("button", { name: "Full screen", exact: true });
  await expect(fullscreen).toBeVisible();
  await widePost.locator(".gigasocial-adaptive-video").evaluate(stage => {
    stage.requestFullscreen = () => Promise.reject(new DOMException("Fullscreen unavailable", "NotAllowedError"));
  });
  await fullscreen.click();
  const fallback = page.getByRole("dialog", { name: "Full screen video" });
  await expect(fallback.locator("video")).toHaveCSS("object-fit", "contain");
  await expect(fallback.getByRole("button", { name: "Close full screen" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(fallback).toBeHidden();
  await expect(fullscreen).toBeFocused();
});

test("Learn exposes mobile curriculum aids with sourced images and readable labels", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto("/gigalearn/resources/");
  const search = page.getByRole("searchbox", { name: "Search teaching materials" });
  await page.getByRole("button", { name: "kidneys", exact: true }).click();
  await page.getByRole("button", { name: "Open labelled aid" }).click();
  const panel = page.getByRole("region", { name: "Selected illustrated learning aid" });
  await expect(panel.getByRole("heading", { name: "The urinary system" })).toBeFocused();
  await expect(panel.getByText("Ureters", { exact: true })).toBeVisible();
  await expect(panel.getByRole("link", { name: /National Institute of Diabetes/ })).toBeVisible();

  const zoom = panel.getByRole("button", { name: /Zoom illustration/ });
  await zoom.click();
  const dialog = panel.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await dialog.getByRole("button", { name: "Zoom in" }).click();
  await expect(dialog.getByRole("img", { name: /Medical illustration of the urinary tract/ })).toHaveAttribute("style", "width: 150%;");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(zoom).toBeFocused();

  await search.fill("reproductive");
  await page.getByRole("button", { name: "Open labelled aid" }).click();
  await expect(panel.getByText("Fallopian tubes (oviducts)", { exact: true })).toBeVisible();
  await panel.getByRole("button", { name: "Male anatomy", exact: true }).click();
  await expect(panel.getByText("Vas deferens (sperm duct)", { exact: true })).toBeVisible();

  await search.fill("monitor");
  await page.getByRole("combobox", { name: "Subject", exact: true }).selectOption("Computing");
  await page.getByRole("button", { name: "Open aid: From keypress to screen" }).click();
  const guide = page.getByRole("region", { name: "Selected curriculum learning aid" });
  await expect(guide.getByText("Output", { exact: true })).toBeVisible();
  await expect(guide.getByRole("link", { name: "NaCCA JHS curriculum" })).toBeVisible();
  await guide.getByText(/Show the answer/).click();
  await expect(guide.getByText("Output. The monitor presents information to the user.")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("Discover keeps Marketplace browsing controls compact and usable on a 360px screen", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 760 });
  await page.goto("/marketplace/");
  await expect(page.getByRole("heading", { level: 1, name: "Discover. Buy. Sell." })).toBeVisible();
  const shortcuts = page.getByRole("navigation", { name: "Marketplace shortcuts" });
  await expect(shortcuts.getByRole("link", { name: "My purchases" })).toHaveAttribute("href", /\/marketplace\/purchases\/?$/);
  await expect(shortcuts.getByRole("link", { name: "Business tools" })).toHaveAttribute("href", /\/marketplace\/sell\/?$/);
  await page.getByText("Paystack for downloads · Physical enquiries", { exact: true }).click();
  await expect(page.getByText(/does not yet process physical-item checkout/)).toBeVisible();
  await page.getByText("Paystack for downloads · Physical enquiries", { exact: true }).click();

  const catalog = page.locator("#marketplace-catalogue");
  const search = catalog.getByRole("searchbox", { name: "Search marketplace" });
  await search.fill("learning");
  await catalog.getByRole("button", { name: "Clear search" }).click();
  await expect(search).toHaveValue("");
  const physical = catalog.getByRole("button", { name: "Physical goods" });
  await physical.click();
  await expect(physical).toHaveAttribute("aria-pressed", "true");
  const prices = catalog.getByRole("combobox", { name: "Price filter" });
  await expect(prices).toBeHidden();
  await catalog.getByText("Filters & sort", { exact: true }).click();
  await prices.selectOption("under-20");
  await catalog.getByRole("combobox", { name: "Sort" }).selectOption("price-low");
  await catalog.getByRole("checkbox", { name: "Verified only" }).check();
  await expect(catalog.getByText("3 active")).toBeVisible();
  await catalog.getByRole("button", { name: "Clear filters" }).click();
  await expect(catalog.getByRole("button", { name: "All products" })).toHaveAttribute("aria-pressed", "true");
  await expect(prices).toHaveValue("");
  await expect(catalog.getByRole("checkbox", { name: "Verified only" })).not.toBeChecked();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});


test("Learn exposes the existing Academy workspace from a public course start link", async ({ page }) => {
  const response = await page.goto("/gigalearn/academy/courses/ai-machine-learning/");
  expect(response?.status()).toBe(200);
  await page.getByRole("link", { name: "Start this course", exact: true }).click();
  await expect(page).toHaveURL(/\/gigalearn\/academy\/workspace\/\?view=course\/ai$/);
  await expect(page.locator(".lesson-list .lesson-title")).toHaveCount(10);
  await page.locator(".lesson-list details summary").first().click();
  await expect(page.locator(".lesson-list details").first()).toHaveAttribute("open", "");
  await page.locator('a[data-nav="progress"]').click();
  await expect(page.getByRole("heading", { name: "Your progress", exact: true })).toBeVisible();
  await page.locator('a[data-nav="certificates"]').click();
  await expect(page.getByRole("heading", { name: "Certificates", exact: true })).toBeVisible();
  await page.getByRole("link", { name: "My plan", exact: true }).click();
  await page.getByRole("link", { name: "Set up my plan" }).click();
  await page.getByLabel("What is your main learning goal?").selectOption("websites");
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await page.getByLabel("What is your current AI experience?").selectOption("some");
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await page.getByLabel("How many minutes can you study daily?").fill("45");
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await page.getByRole("button", { name: "Save learning plan" }).click();
  await expect(page.getByRole("heading", { name: "My learning plan" })).toBeVisible();
  await expect(page.getByText(/45 min per study day/)).toBeVisible();
  await expect(page.getByText(/estimated finish/)).toBeVisible();
  await page.reload();
  await expect(page.getByText(/45 min per study day/)).toBeVisible();
  await page.locator('a[href="#course/web/0"]').click();
  await expect(page.locator('.lesson-list details').first()).toHaveAttribute("open", "");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.goto("/gigalearn/academy/start/");
  await expect(page.getByRole("link", { name: "Open the free Academy workspace" })).toHaveAttribute("href", "/gigalearn/academy/workspace/");
});
