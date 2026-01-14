import { PlaywrightCrawler } from 'crawlee';

export async function scrapeNavigation(): Promise<
  { title: string; slug: string; sourceUrl: string }[]
> {
  const results: { title: string; slug: string; sourceUrl: string }[] = [];

  const crawler = new PlaywrightCrawler({
    maxRequestsPerCrawl: 1,
    requestHandlerTimeoutSecs: 60,

    async requestHandler({ page }) {
      await page.goto('https://www.worldofbooks.com/', {
        waitUntil: 'domcontentloaded',
      });

      // Wait for navigation to load
      await page.waitForSelector('nav');

      const items = await page.$$eval(
        'nav a',
        (links) =>
          links
            .map((a) => ({
              title: a.textContent?.trim() || '',
              url: a.getAttribute('href') || '',
            }))
            .filter((i) => i.title && i.url),
      );

      for (const item of items) {
        results.push({
          title: item.title,
          slug: item.title.toLowerCase().replace(/\s+/g, '-'),
          sourceUrl: item.url.startsWith('http')
            ? item.url
            : `https://www.worldofbooks.com${item.url}`,
        });
      }
    },
  });

  await crawler.run(['https://www.worldofbooks.com/']);

  return results;
}
