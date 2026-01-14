import { Injectable } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { ScraperService } from './scraper.service';

@Injectable()
export class ScraperCron {
  constructor(private scraperService: ScraperService) {}

  @Cron('*/5 * * * *') // every 5 minutes
  async handleCron() {
    await this.scraperService.scrapeProducts();
  }
}
