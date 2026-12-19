const { chromium } = require("playwright-core"),
  assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({ channel: "chrome", headless: true });
  const page = await b.newPage({ viewport: { width: 1280, height: 720 } });
  let errors = [];
  const base = (process.env.MOCHI_BASE || "http://localhost:5178") + "/#/";
  function watch(p) {
    p.on("pageerror", (e) => errors.push(e.message));
    p.setDefaultTimeout(4000);
  }
  watch(page);
  const click = async (name) =>
    page.getByRole("button", { name, exact: true }).click();
  const has = async (text) =>
    page.getByText(text, { exact: false }).first().waitFor();
  const shot = async (name) => {
    await page.waitForTimeout(500);
    if (process.env.MOCHI_SHOTS)
      await page.screenshot({
        path: process.env.MOCHI_SHOTS + "/" + name + ".png",
      });
  };
  try {
    await page.goto(base);
    await page
      .locator("header")
      .getByText("Guided demo", { exact: true })
      .click();
    await has("Every journey");
    await page.getByLabel("Demo role").selectOption("2");
    await has("Meet Fuchi");
    assert.equal(await page.getByLabel("Demo role").inputValue(), "2");
    await page.getByLabel("Demo role").selectOption("0");
    await has("Every journey");
    await page.keyboard.press("ArrowRight");
    await click("Edit as retailer");
    await page.getByLabel("Pilot quantity").fill("32");
    await click("Save brief");
    await has("32 boxes");
    await click("Edit as retailer");
    await page.getByLabel("Pilot quantity").fill("30");
    await click("Save brief");
    await click("Propose my product");
    await click("Next");
    await click("Umami Fuchka");
    await has("Savory sesame");
    await click("Edit parameters");
    await page.getByLabel("Portion size").fill("8 shells");
    await click("Save draft");
    await click("Kabosu Onsen");
    await click("Confirm feasible variants");
    await click("Next");
    await click("Before");
    await click("After");
    await click("Request artwork review");
    await click("Approve as partner");
    await has("Demo approval recorded");
    await click("Next");
    await page.getByText("Documentation", { exact: false }).first().click();
    await page
      .locator(".line")
      .filter({ hasText: "Shelf-life" })
      .getByRole("button")
      .click();
    await page.locator("dialog textarea").fill("Prototype evidence");
    await click("Save information");
    await click("Next");
    await shot("voting");
    const other = await b.newPage({ viewport: { width: 390, height: 844 } });
    watch(other);
    await page.getByRole("button", { name: "Copy link" }).click();
    const room = await page.evaluate(
      () => JSON.parse(localStorage.getItem("mochi-v1")).room,
    );
    async function scan() {
      const data = await page.locator(".qr img").getAttribute("src");
      const png = require("pngjs").PNG.sync.read(
        Buffer.from(data.split(",")[1], "base64"),
      );
      return require("jsqr")(
        new Uint8ClampedArray(png.data),
        png.width,
        png.height,
      ).data;
    }
    await click("Enlarge QR");
    await page.getByRole("dialog").waitFor();
    assert.ok(
      (await page.locator("dialog .largeQR").boundingBox()).width > 340,
    );
    await page.keyboard.press("Escape");
    const voteUrl = await scan();
    assert.equal(voteUrl, base + "vote?room=" + room + "&options=012");
    await other.goto(voteUrl);
    await other.getByRole("button", { name: "Dhaka Original" }).click();
    await other.locator("textarea").fill("Tamarind travel box");
    await other.getByText("Submit vote").click();
    await other.getByText("Thank you from Fuchi!").waitFor();
    await has("Live concept votes · 1");
    await click("Kabosu Onsen");
    await click("Submit vote");
    await has("Live concept votes · 2");
    await page.getByLabel("Retailer choice").selectOption("1");
    await page.reload();
    await has("Live concept votes · 2");
    await click("Next");
    await has("¥24,000");
    await shot("purchase");
    for (const n of [
      "Submit demo order",
      "Confirm as manufacturer",
      "Start production",
      "Record delivery as retailer",
      "Next",
    ])
      await click(n);
    const href = await page
      .getByRole("link", { name: "Share this passport" })
      .getAttribute("href");
    assert.ok(href.includes("/passport/kabosu"));
    assert.equal(await scan(), href);
    await other.goto(href);
    await other.getByLabel("Language").selectOption("1");
    await other.getByText("ダッカと別府から、こんにちは！").waitFor();
    await other.getByLabel("Language").selectOption("2");
    await other.getByText("ঢাকা ও বেপ্পু থেকে শুভেচ্ছা!").waitFor();
    await other.getByLabel("Language").selectOption("0");
    await other.getByText("Fill it.").click();
    await other.locator("textarea").fill("Great instructions");
    await other.getByText("Send feedback").click();
    await click("Next");
    await click("Simulate 26 sales");
    await has("4 boxes left");
    await has("87% sell-through");
    await page.getByLabel("Boxes", { exact: true }).fill("25");
    await click("Request reorder");
    await page.getByText("Production available").click();
    await click("Accept reorder");
    await has("The journey continues");
    await shot("restock");
    await click("Start production");
    await click("Record delivery as retailer");
    await has("29 boxes left");
    await page.reload();
    await has("29 boxes left");
    await click("Reset");
    await click("Reset demo");
    await has("Every journey");
    assert.notEqual(
      room,
      await page.evaluate(
        () => JSON.parse(localStorage.getItem("mochi-v1")).room,
      ),
    );
    await page.goto(base + "start");
    await page.locator('input[type="file"]').setInputFiles("docs/brand.png");
    await page.locator('img.thumb[src^="data:image"]').waitFor();
    await click("Use sample");
    await click("বাংলা");
    await page.getByText("পণ্যের নাম", { exact: true }).waitFor();
    await click("English");
    await page.getByLabel("Product name").fill("Rina's sample");
    await click("Save product profile");
    await page.reload();
    await has("Rina's sample");
    await page.route("**/api/feedback/**", (route) =>
      route.fulfill({ status: 503, body: "Unavailable" }),
    );
    await page.goto(base + "demo/3");
    await click("Confirm feasible variants");
    await page.goto(base + "demo/6");
    await click("Kabosu Onsen");
    await click("Submit vote");
    await has("Saved on this device");
    await has("Live concept votes · 1");
    await page.reload();
    await has("Live concept votes · 1");
    for (const width of [360, 390, 768, 1280, 1440]) {
      await page.setViewportSize({ width, height: width === 1280 ? 720 : 900 });
      for (const path of [
        "",
        "story",
        "start",
        "workspace",
        "passport/kabosu",
        ...Array.from({ length: 9 }, (_, i) => "demo/" + (i + 1)),
      ]) {
        await page.goto(base + path);
        await page.waitForTimeout(100);
        const layout = await page.evaluate(() => [
          document.documentElement.scrollWidth,
          Array.from(document.images)
            .filter((i) => i.complete && !i.naturalWidth && i.src)
            .map((i) => i.src),
        ]);
        assert.equal(layout[0], width, path + " at " + width);
        assert.deepEqual(layout[1], [], path + " images");
      }
    }
    console.log(
      "Orders, voting, profile, passport, QR decoding, fallback and layout checks passed",
      errors,
    );
    assert.deepEqual(errors, []);
  } catch (e) {
    console.log(e, errors, await page.locator("body").innerText());
    await shot("failure");
    process.exitCode = 1;
  } finally {
    await b.close();
  }
})();
