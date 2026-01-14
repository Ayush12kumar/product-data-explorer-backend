import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';
import * as cheerio from 'cheerio';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';
import { Cron } from '@nestjs/schedule';

@Injectable()
export class ScraperService {
  private readonly logger = new Logger(ScraperService.name);

  constructor(private prisma: PrismaService) {}

  async scrapeProducts() {
    const url = 'https://books.toscrape.com/';
    this.logger.log('Scraping started...');

    const { data } = await axios.get(url);
    const $ = cheerio.load(data);

    const products: { title: string; price: number }[] = [];

    $('.product_pod').each((_, el) => {
      const title = $(el).find('h3 a').attr('title') ?? '';
      const priceText = $(el).find('.price_color').text(); // £51.77

      const price = Number(priceText.replace('£', ''));

      if (!title || isNaN(price)) return;

      products.push({ title, price });
    });

    for (const item of products) {
      await this.prisma.product.create({
        data: {
          title: item.title,
          price: item.price, 
          sourceId: `books-${item.title}`,
          sourceUrl: 'https://books.toscrape.com/',
          currency: 'GBP',
        },
      });
    }

    this.logger.log(`Saved ${products.length} products`);
    return products;
  }

  @Cron('0 */6 * * *') // every 6 hours
  async autoScrape() {
    this.logger.log('Auto scraping (cron) started...');
    await this.scrapeProducts();
  }
}


