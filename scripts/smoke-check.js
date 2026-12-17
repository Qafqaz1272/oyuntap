const baseUrl = String(process.argv[2] || "http://localhost:3000").replace(/\/$/, "");

async function check(path, expectedStatus) {
  const response = await fetch(`${baseUrl}${path}`);
  const body = await response.text();
  if (response.status !== expectedStatus) {
    throw new Error(`${path} returned ${response.status}; expected ${expectedStatus}`);
  }
  return body;
}

(async () => {
  await check("/health", 200);
  await check("/api/store", 200);
  const home = await check("/az", 200);
  if (!home.includes('hreflang="x-default"')) throw new Error("/az is missing its x-default alternate");
  if (!home.includes("adsbygoogle.js?client=ca-pub-1414063384359194")) throw new Error("/az is missing the AdSense script");
  if (!home.includes('href="/images/oyuntap-favicon.png?v=2"')) throw new Error("/az is missing the refreshed OyunTap gamepad favicon");
  if (home.includes('class="brand-mark">G</span>')) throw new Error("/az still contains the old G brand mark");
  const adsTxt = await check("/ads.txt", 200);
  if (!adsTxt.includes("google.com, pub-1414063384359194, DIRECT, f08c47fec0942fa0")) throw new Error("/ads.txt is missing the configured AdSense publisher");
  await check("/images/oyuntap-favicon.png", 200);
  const appScript = await check("/app.js", 200);
  if (appScript.includes('class="brand-mark">G</span>')) throw new Error("/app.js still contains the old G brand mark");
  for (const [path, title] of [
    ["/az/news", "Xəbərlər, bələdçilər və icmallar"],
    ["/en/news", "News, guides, and reviews"],
    ["/az/dmca", "DMCA / Müəllif hüquqları"],
    ["/az/cookie-policy", "Kuki siyasəti"]
  ]) {
    const page = await check(path, 200);
    if (!page.includes(title)) throw new Error(`${path} is missing its localized page title`);
    if (!page.includes(`href="${baseUrl}${path}"`)) throw new Error(`${path} is missing its canonical URL`);
    if (!page.includes(`${baseUrl}/images/oyuntap-logo.png`)) throw new Error(`${path} is missing its Open Graph image`);
  }
  const robots = await check("/robots.txt", 200);
  if (!robots.includes(`Sitemap: ${baseUrl}/sitemap.xml`)) throw new Error("/robots.txt is missing the sitemap URL");
  const sitemap = await check("/sitemap.xml", 200);
  for (const path of ["/az/news", "/en/news", "/az/dmca", "/az/cookie-policy"]) {
    if (!sitemap.includes(`${baseUrl}${path}`)) throw new Error(`/sitemap.xml is missing ${path}`);
  }
  console.log(`Smoke check passed: ${baseUrl}`);
})().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
