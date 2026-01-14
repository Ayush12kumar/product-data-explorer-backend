import { Controller, Post } from '@nestjs/common';
import { ScraperService } from './scraper.service';

@Controller('scrape')
export class ScraperController {
  constructor(private scraperService: ScraperService) {}

  @Post()
  scrapeNow() {
    return this.scraperService.scrapeProducts();
  }
}
