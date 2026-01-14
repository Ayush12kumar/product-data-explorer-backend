import { PlaywrightCrawler } from 'crawlee';
import { PrismaService } from '../prisma/prisma.service';

export async function scrapeWorldOfBooks(prisma: PrismaService) {
  const crawler = new PlaywrightCrawler({
    maxRequestsPerMinute: 10,

    async requestHandler({ page, request }) {
      await page.waitForLoadState('domcontentloaded');

      // Example: scrape navigation
      const navLinks = await page.$$eval(
        'nav a',
        links =>
          links.map(a => ({
            title: a.textContent?.trim(),
            url: 'https://www.worldofbooks.com/',
          })),
      );

      for (const nav of navLinks) {
        if (!nav.title || !nav.url) continue;

        await prisma.navigation.upsert({
          where: { sourceUrl: nav.url },
          update: { lastScrapedAt: new Date() },
          create: {
            title: nav.title,
            slug: nav.title.toLowerCase().replace(/\s+/g, '-'),
            sourceUrl: nav.url,
          },
        });
      }
    },
  });

  await crawler.run(['https://www.worldofbooks.com/']);
}
