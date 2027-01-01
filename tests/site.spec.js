// @ts-check
const { test, expect } = require("@playwright/test");
const AxeBuilder = require("@axe-core/playwright").default;

// Scroll the whole page slowly so every scroll-triggered animation runs.
async function scrollThrough(page) {
  await page.evaluate(async () => {
    const step = 500;
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(1200);
}

test.describe("Page health", () => {
  test("loads with no console errors or failed requests", async ({ page }) => {
    const errors = [];
    const failed = [];
    // Vercel serves the analytics script only on its own hosting, so locally
    // that one request is a 404. Any other error still fails the test.
    const isAnalytics = (url) => url.includes("/_vercel/insights/");
    page.on("console", (m) => {
      if (m.type() === "error" && !isAnalytics(m.location().url)) errors.push(m.text());
    });
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("requestfailed", (r) => {
      // a video request cut short when the hover ends is expected
      if (!r.url().endsWith(".mp4") && !isAnalytics(r.url())) failed.push(`${r.url()} — ${r.failure()?.errorText}`);
    });
    page.on("response", (r) => {
      if (r.url().startsWith("http://localhost") && r.status() >= 400 && !isAnalytics(r.url())) failed.push(`${r.status()} ${r.url()}`);
    });

    const res = await page.goto("/");
    expect(res?.status()).toBe(200);
    await scrollThrough(page);

    expect(errors, errors.join("\n")).toEqual([]);
    expect(failed, failed.join("\n")).toEqual([]);
  });

  test("has the metadata needed for search engines and link previews", async ({ page, request }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Niña Gillian Villamin/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /front end developer/i);
    await expect(page.locator('meta[name="viewport"]')).toHaveCount(1);
    await expect(page.locator("h1")).toHaveCount(1);

    const ogImage = await page.locator('meta[property="og:image"]').getAttribute("content");
    expect(ogImage).toBeTruthy();
    expect((await request.get(new URL(ogImage).pathname)).status()).toBe(200);
    expect((await request.get("/favicon.ico")).status()).toBe(200);
  });

  test("unknown pages return a 404", async ({ request }) => {
    expect((await request.get("/this-page-does-not-exist")).status()).toBe(404);
  });

  test("first load stays light (videos are not downloaded up front)", async ({ page }) => {
    let bytes = 0;
    const videos = [];
    page.on("response", async (r) => {
      if (r.url().endsWith(".mp4")) videos.push(r.url());
      const len = Number(r.headers()["content-length"] || 0);
      bytes += len;
    });
    await page.goto("/", { waitUntil: "networkidle" });
    expect(videos).toEqual([]);
    // generous budget for HTML + JS + fonts + optimised images
    expect(bytes / 1024 / 1024).toBeLessThan(3);
  });
});

test.describe("Content", () => {
  test("every section shows its content", async ({ page }) => {
    await page.goto("/");
    await scrollThrough(page);

    await expect(page.getByRole("heading", { level: 1 })).toContainText("Front end developer");
    await expect(page.getByText("Open for new opportunities")).toBeVisible();
    for (const id of ["education", "projects", "services", "experience", "contact"]) {
      await expect(page.locator(`#${id}`)).toBeAttached();
    }
    for (const name of ["HireDiff", "ClientPin", "PeraFlow", "Clientele Satisfaction Survey", "Trinitas Information Management System"]) {
      await expect(page.getByRole("heading", { name, exact: true })).toBeVisible();
    }
    await expect(page.getByText("Threadlore")).toHaveCount(0);
    const stair = page.locator(".stair");
    for (const text of ["BS Information Technology", "Bicol University", "Introduction to Front-End Development", "Mastering Laravel Framework and PHP"]) {
      await expect(stair.getByText(text, { exact: true })).toBeAttached();
    }
    await expect(stair.locator('a[href="https://bicol-u.edu.ph/"]')).toHaveText(/Visit university/);
    for (const id of ["ZP6AGNLBNUQZ", "Y27HSJ6SNWFB"]) {
      await expect(stair.locator(`a[href="https://www.coursera.org/account/accomplishments/verify/${id}"]`)).toHaveText(/Show credential/);
    }
    for (const role of ["Frontend Developer", "Web Developer", "Associate Software Engineer", "Digital Artist"]) {
      await expect(page.locator(".exp-role strong", { hasText: new RegExp(`^${role}$`) }).first()).toBeVisible();
    }
    // Channext and Topp Creek are both front end roles
    await expect(page.locator(".exp-role strong", { hasText: /^Frontend Developer$/ })).toHaveCount(2);
  });

  test("photo shows in the contact section, not in the card stacks", async ({ page }) => {
    await page.goto("/");
    await scrollThrough(page);
    const img = page.locator(".contact-photo-card img");
    await expect(img).toBeVisible();
    expect(await img.evaluate((el) => { const i = /** @type {HTMLImageElement} */ (el); return i.complete && i.naturalWidth > 0; })).toBe(true);
    await expect(page.locator(".fan-card img, .stair-card img[src*='profile']")).toHaveCount(0);
  });

  test("hero fan has text cards (five on desktop, three on phones)", async ({ page, isMobile }) => {
    await page.goto("/");
    await expect(page.locator(".fan-card.fan-text")).toHaveCount(isMobile ? 3 : 5);
    await expect(page.locator(".fan-card.center")).toContainText("Currently");
  });

  test("every chat bubble floats as a whole (box and tail, not just the text)", async ({ page }) => {
    await page.goto("/");
    const bubbles = page.locator(".bubble");
    expect(await bubbles.count()).toBeGreaterThanOrEqual(5);
    await expect(page.locator(".bubble:not(.float)")).toHaveCount(0);
    await expect(page.locator(".bubble .float")).toHaveCount(0);
  });

  test("certificate cards show no credential IDs", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".stair")).not.toContainText("ZP6AGNLBNUQZ");
    await expect(page.locator(".stair")).not.toContainText("Y27HSJ6SNWFB");
  });

  test("email address is not printed on the page (spam bots)", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("body")).not.toContainText("@gmail.com");
  });

  test("text is fully visible once animations finish", async ({ page }) => {
    await page.goto("/");
    await scrollThrough(page);
    const hidden = await page.evaluate(() =>
      [...document.querySelectorAll("h1, h2, h3, p, .btn, .link-arrow")]
        .filter((el) => el.getBoundingClientRect().width > 0)
        .filter((el) => Number(getComputedStyle(el).opacity) < 0.99 || Number(getComputedStyle(el.parentElement).opacity) < 0.99)
        .map((el) => el.textContent.trim().slice(0, 40))
    );
    expect(hidden, `still faded: ${hidden.join(" | ")}`).toEqual([]);
  });

  test("all images load (including the Next.js image optimiser)", async ({ page }) => {
    await page.goto("/");
    await scrollThrough(page);
    const broken = await page.evaluate(() =>
      [...document.images].filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.currentSrc || i.src)
    );
    expect(broken).toEqual([]);
    const optimised = await page.evaluate(() => [...document.images].some((i) => i.currentSrc.includes("/_next/image")));
    expect(optimised).toBe(true);
  });
});

test.describe("Interactions", () => {
  test("nav links scroll to their sections", async ({ page, isMobile }) => {
    test.skip(isMobile, "phones use the menu instead (tested below)");
    await page.goto("/");
    for (const [label, id] of [["Experience", "experience"], ["Services", "services"], ["Work", "projects"]]) {
      await page.locator(".nav-links").getByRole("link", { name: label }).click();
      await expect(page.locator(`#${id}`)).toBeInViewport({ ratio: 0.1, timeout: 5000 });
    }
  });

  test("phone menu opens, jumps to a section and closes", async ({ page, isMobile }) => {
    test.skip(!isMobile, "the menu button is for phones");
    await page.goto("/");
    const btn = page.getByRole("button", { name: "Open menu" });
    await expect(btn).toBeVisible();
    await expect(btn).toHaveAttribute("aria-expanded", "false");
    await btn.click();
    const menu = page.locator("#mobile-menu");
    await expect(menu).toBeVisible();
    await expect(page.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true");
    for (const label of ["Work", "Services", "Experience", "Contact"]) {
      await expect(menu.getByRole("link", { name: label })).toBeVisible();
    }
    await expect(menu.getByRole("link", { name: "GitHub" })).toBeVisible();
    await menu.getByRole("link", { name: "Experience" }).click();
    await expect(menu).toBeHidden();
    await expect(page.locator("#experience")).toBeInViewport({ ratio: 0.1, timeout: 5000 });
  });

  test("phone menu closes with Escape and with a tap outside", async ({ page, isMobile }) => {
    test.skip(!isMobile, "the menu button is for phones");
    await page.goto("/");
    const menu = page.locator("#mobile-menu");
    await page.getByRole("button", { name: "Open menu" }).click();
    await expect(menu).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
    await page.getByRole("button", { name: "Open menu" }).click();
    await expect(menu).toBeVisible();
    await page.mouse.click(200, 700);
    await expect(menu).toBeHidden();
  });

  test("the nav bar stays on screen while scrolling down", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => window.scrollTo(0, 3000));
    await page.waitForTimeout(900);
    await expect(page.locator(".nav")).toBeInViewport();
  });

  test("nav links sit in the centre of the bar on desktop", async ({ page, isMobile }) => {
    test.skip(isMobile, "phones use the menu instead");
    await page.goto("/");
    const bar = await page.locator("header.nav").boundingBox();
    const links = await page.locator(".nav-links").boundingBox();
    expect(Math.abs(links.x + links.width / 2 - (bar.x + bar.width / 2))).toBeLessThan(2);
  });

  test("menu button is hidden on desktop", async ({ page, isMobile }) => {
    test.skip(isMobile, "desktop only");
    await page.goto("/");
    await expect(page.locator(".menu-btn")).toBeHidden();
  });

  test("footer social links are centred on desktop", async ({ page, isMobile }) => {
    test.skip(isMobile, "phones stack the footer");
    await page.goto("/");
    const footer = await page.locator("#contact footer").boundingBox();
    const links = await page.locator('#contact footer nav[aria-label="Social"]').boundingBox();
    if (!footer || !links) throw new Error("footer not rendered");
    expect(Math.abs(links.x + links.width / 2 - (footer.x + footer.width / 2))).toBeLessThan(2);
  });

  test("current roles show Present as a pill", async ({ page }) => {
    await page.goto("/");
    const pills = page.locator("#experience .present-pill");
    await expect(pills).toHaveCount(2);
    await expect(pills.first()).toHaveText("Present");
  });

  test("View CV, Book a meeting and LinkedIn buttons point to the right places", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("link", { name: "View CV" })).toHaveAttribute("href", /drive\.google\.com/);
    await expect(page.getByRole("link", { name: "Book a meeting" })).toHaveCount(2);
    await expect(page.getByRole("link", { name: "Book a meeting" }).first()).toHaveAttribute("href", /calendly\.com/);
    await expect(page.getByRole("link", { name: /Message me on LinkedIn/ }).first()).toHaveAttribute("href", /linkedin\.com/);
  });

  test("no email address anywhere in the page, links included", async ({ page }) => {
    await page.goto("/");
    const html = await page.content();
    expect(html).not.toMatch(/@gmail\.com|mailto:|mail\.google\.com/);
  });

  test("education cards: arrow buttons change the front card", async ({ page }) => {
    await page.goto("/");
    const live = page.locator(".stair [aria-live]");
    await page.locator("#education").scrollIntoViewIfNeeded();
    const first = await live.textContent();
    await page.getByRole("button", { name: "Next card" }).click();
    await expect(live).not.toHaveText(first ?? "");
    await page.getByRole("button", { name: "Previous card" }).click();
    await expect(live).toHaveText(first ?? "");
  });

  test("hovering a project screenshot plays its preview video", async ({ page, isMobile }) => {
    test.skip(isMobile, "no hover on touch screens");
    await page.goto("/");
    const media = page.locator(".media:has(video)").first();
    await media.scrollIntoViewIfNeeded();
    await media.hover();
    await expect(media).toHaveClass(/playing/);
    await expect
      .poll(() => media.locator("video").evaluate((v) => !v.paused && v.readyState >= 2), { timeout: 10000 })
      .toBe(true);
    await page.mouse.move(5, 5);
    await expect(media).not.toHaveClass(/playing/);
  });

  test("tapping a screenshot on a phone opens the full demo player", async ({ page, isMobile }) => {
    test.skip(!isMobile, "touch only");
    await page.goto("/");
    const media = page.locator(".media:has(video)").first();
    await media.scrollIntoViewIfNeeded();
    await media.tap();
    const player = page.locator("dialog.video-modal[open]");
    await expect(player).toBeVisible();
    const video = player.locator("video");
    await expect(video).toHaveAttribute("controls", "");
    await expect.poll(() => video.evaluate((v) => /** @type {HTMLVideoElement} */ (v).paused), { timeout: 10000 }).toBe(false);
    await page.getByRole("button", { name: "Close demo" }).tap();
    await expect(player).toHaveCount(0);
  });

  test("Watch demo button opens the player, Escape closes it", async ({ page }) => {
    await page.goto("/");
    const btns = page.getByRole("button", { name: /^Watch demo: / });
    await expect(btns).toHaveCount(5);
    await btns.first().scrollIntoViewIfNeeded();
    await btns.first().click();
    const player = page.locator("dialog.video-modal[open]");
    await expect(player).toBeVisible();
    await expect(page.getByRole("button", { name: "Close demo" })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(player).toHaveCount(0);
    await expect(btns.first()).toBeFocused();
  });

  test("double-clicking Watch demo leaves the player open", async ({ page, isMobile }) => {
    test.skip(isMobile, "double-click is a mouse habit");
    await page.goto("/");
    const btn = page.getByRole("button", { name: /^Watch demo: / }).first();
    await btn.scrollIntoViewIfNeeded();
    await btn.dblclick();
    await page.waitForTimeout(600);
    await expect(page.locator("dialog.video-modal[open]")).toBeVisible();
  });

  test("a click on the dimmed backdrop still closes the player", async ({ page, isMobile }) => {
    test.skip(isMobile, "desktop layout leaves room around the player");
    await page.goto("/");
    const btn = page.getByRole("button", { name: /^Watch demo: / }).first();
    await btn.scrollIntoViewIfNeeded();
    await btn.click();
    await page.waitForTimeout(700);
    await page.mouse.click(10, 10);
    await expect(page.locator("dialog.video-modal[open]")).toHaveCount(0);
  });

  test("on phones the Watch button is a small round play button in the corner", async ({ page, isMobile }) => {
    test.skip(!isMobile, "phones only");
    await page.goto("/");
    const btn = page.getByRole("button", { name: "Watch demo: ClientPin" });
    await btn.scrollIntoViewIfNeeded();
    const b = await btn.boundingBox();
    const m = await page.locator(".project", { hasText: "ClientPin" }).locator(".media").boundingBox();
    if (!b || !m) throw new Error("not rendered");
    expect(b.width).toBeLessThanOrEqual(48);
    expect(b.x + b.width).toBeGreaterThan(m.x + m.width - 24); // right corner
  });

  test("ClientPin and PeraFlow link to their public repos", async ({ page }) => {
    await page.goto("/");
    for (const [name, repo] of [["ClientPin", "client-pin"], ["PeraFlow", "peraflow"]]) {
      await expect(page.locator(".project", { hasText: name }).getByRole("link", { name: /GitHub repository/ }))
        .toHaveAttribute("href", `https://github.com/NoobNumi/${repo}`);
    }
  });

  test("HireDiff is marked as a private repo, and only HireDiff", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".project", { hasText: "HireDiff" }).locator(".tag-private")).toHaveText("Private repo");
    await expect(page.locator(".tag-private")).toHaveCount(1);
  });

  test("side projects show their status", async ({ page }) => {
    await page.goto("/");
    const featured = page.locator(".project").first();
    await expect(featured.getByRole("heading", { name: "HireDiff" })).toBeVisible();
    await expect(featured.locator(".tag-status")).toHaveText("In development");
    await expect(page.locator(".project", { hasText: "ClientPin" }).locator(".tag-status")).toHaveText("Beta");
    await expect(page.locator(".project", { hasText: "PeraFlow" }).locator(".tag-status")).toHaveText("In development");
  });

  test("keyboard users can reach the main links", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    await expect(page.locator(":focus")).toHaveText("Skip to content");
    await page.keyboard.press("Tab");
    await expect(page.locator(":focus")).toHaveAttribute("href", "#top");
  });

  test("skip link appears on focus and jumps past the nav", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Skip to content" });
    await expect(skip).toBeInViewport();
    await page.keyboard.press("Enter");
    await expect(page.locator("main")).toBeFocused();
  });

  test("phone menu works again and again, and the bar stays on screen", async ({ page, isMobile }) => {
    test.skip(!isMobile, "phones only");
    await page.goto("/");
    // a long jump down, back up, and down again: each must land on its section
    for (const id of ["projects", "contact", "services", "experience"]) {
      await page.locator(".menu-btn").tap();
      await page.locator(`#mobile-menu a[href="#${id}"]`).tap();
      await expect
        .poll(() => page.locator(`#${id}`).evaluate((el) => Math.round(el.getBoundingClientRect().top)), { timeout: 6000 })
        .toBeLessThan(120);
      await page.waitForTimeout(1500); // let the jump settle
      const bar = await page.locator(".nav").boundingBox();
      expect(bar?.y, `bar after jumping to #${id}`).toBeGreaterThanOrEqual(0);
    }
  });

  test("Back after a section link returns to the top", async ({ page, isMobile }) => {
    test.skip(isMobile, "uses the desktop nav");
    await page.goto("/");
    await page.locator('.nav-links a[href="#experience"]').click();
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(2000);
    await page.goBack();
    await expect.poll(() => page.evaluate(() => scrollY), { timeout: 5000 }).toBeLessThan(50);
  });

  test("robots.txt, sitemap and home-screen icon exist", async ({ request, page }) => {
    expect((await request.get("/robots.txt")).status()).toBe(200);
    expect(await (await request.get("/sitemap.xml")).text()).toContain("<loc>");
    await page.goto("/");
    const icon = await page.locator('link[rel="apple-touch-icon"]').getAttribute("href");
    expect((await request.get(icon ?? "/missing")).status()).toBe(200);
  });

  test("link previews use ninavillamin.com", async ({ page }) => {
    await page.goto("/");
    expect(await page.content()).not.toContain("ninv.me");
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /^https:\/\/ninavillamin\.com\//);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /^https:\/\/ninavillamin\.com\/?$/);
  });

  test("Vercel Web Analytics is on the page", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('script[src*="/_vercel/insights/script.js"]')).toHaveCount(1);
  });

  test("external links open safely in a new tab", async ({ page }) => {
    await page.goto("/");
    const bad = await page.evaluate(() =>
      [...document.querySelectorAll('a[target="_blank"]')]
        .filter((a) => !/noreferrer|noopener/.test(a.rel))
        .map((a) => a.href)
    );
    expect(bad).toEqual([]);
  });
});

test.describe("Layout", () => {
  for (const width of [320, 375, 768, 1024, 1280, 1920]) {
    test(`no sideways scrolling at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      await scrollThrough(page);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }

  test("hero cards stay inside the hero panel", async ({ page }) => {
    await page.goto("/");
    await page.waitForTimeout(2500); // let the cards deal out
    const hero = await page.locator(".hero").boundingBox();
    if (!hero) throw new Error("hero not rendered");
    const cards = page.locator(".fan-card");
    for (let i = 0; i < (await cards.count()); i++) {
      const box = await cards.nth(i).boundingBox();
      if (!box) throw new Error(`card ${i} not rendered`);
      expect(box.x, `card ${i} left edge`).toBeGreaterThanOrEqual(hero.x - 2);
      expect(box.x + box.width, `card ${i} right edge`).toBeLessThanOrEqual(hero.x + hero.width + 2);
    }
  });

  test("tap targets are at least 44px on phones", async ({ page, isMobile }) => {
    test.skip(!isMobile, "phones only");
    await page.goto("/");
    await scrollThrough(page);
    const small = await page.evaluate(() =>
      [...document.querySelectorAll("a.btn, button, .link-arrow, .icon-btn")]
        .filter((el) => el.getBoundingClientRect().width > 0)
        .filter((el) => {
          const r = el.getBoundingClientRect();
          return r.height < 44 || r.width < 44;
        })
        .map((el) => el.textContent.trim() || el.getAttribute("aria-label"))
    );
    expect(small).toEqual([]);
  });
});

test.describe("Accessibility", () => {
  test("with JavaScript off, the text is still visible", async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto("/");
    const hidden = await page.evaluate(() =>
      [...document.querySelectorAll("h1, h2, h3, p")].filter((el) => {
        for (let n = el; n && n !== document.body; n = n.parentElement) if (parseFloat(getComputedStyle(n).opacity) < 0.05) return true;
        return false;
      }).map((el) => el.textContent.trim().slice(0, 30))
    );
    await ctx.close();
    expect(hidden).toEqual([]);
  });

  test("small text is readable on phones (11px or larger)", async ({ page, isMobile }) => {
    test.skip(!isMobile, "phones only");
    await page.goto("/");
    await scrollThrough(page);
    const tiny = await page.evaluate(() =>
      [...document.querySelectorAll("body *")]
        .filter((el) => el.childElementCount === 0 && el.textContent.trim() && el.getBoundingClientRect().width > 0 && !el.closest('[aria-hidden="true"]'))
        .filter((el) => parseFloat(getComputedStyle(el).fontSize) < 11)
        .map((el) => el.textContent.trim().slice(0, 20))
    );
    expect(tiny).toEqual([]);
  });

  test("no serious or critical accessibility issues", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await scrollThrough(page);
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    const serious = results.violations.filter((v) => ["serious", "critical"].includes(v.impact ?? ""));
    const summary = serious.map((v) => `${v.id}: ${v.help} (${v.nodes.length}) → ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(", ")}`);
    expect(summary, summary.join("\n")).toEqual([]);
  });

  test("respects 'reduce motion': content is visible without waiting", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.waitForTimeout(400);
    await expect(page.locator(".hero-intro")).toBeVisible();
    const marquee = await page.locator(".marquee-track").first().evaluate((el) => getComputedStyle(el).animationName);
    expect(marquee).toBe("none");
  });
});

test.describe("Dark mode", () => {
  const isDark = (page) => page.evaluate(() => document.documentElement.classList.contains("dark"));

  test("follows the device setting when nothing was chosen", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("/");
    expect(await isDark(page)).toBe(true);
    await page.emulateMedia({ colorScheme: "light" });
    await page.reload();
    expect(await isDark(page)).toBe(false);
  });

  test("the switch flips the theme and the choice survives a reload", async ({ page, isMobile }) => {
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto("/");
    if (isMobile) await page.locator(".menu-btn").click();
    const toggle = page.locator(isMobile ? "#mobile-menu .theme-toggle" : "header .theme-toggle:not(#mobile-menu *)").first();
    await expect(toggle).toBeVisible();
    await expect(toggle).toHaveAttribute("aria-pressed", "false");
    await toggle.click();
    expect(await isDark(page)).toBe(true);
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
    const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(bg).toBe("rgb(13, 13, 15)");
    // the phone browser's bar follows the theme
    await expect(page.locator('meta[name="theme-color"]')).toHaveCount(1);
    await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute("content", "#0d0d0f");

    // a saved choice wins over the device setting
    await page.reload();
    expect(await isDark(page)).toBe(true);
    await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute("content", "#0d0d0f");
  });

  test("no serious or critical accessibility issues in dark mode", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce", colorScheme: "dark" });
    await page.goto("/");
    await scrollThrough(page);
    expect(await isDark(page)).toBe(true);
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    const serious = results.violations.filter((v) => ["serious", "critical"].includes(v.impact ?? ""));
    const summary = serious.map((v) => `${v.id}: ${v.help} (${v.nodes.length}) → ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(", ")}`);
    expect(summary, summary.join("\n")).toEqual([]);
  });
});
