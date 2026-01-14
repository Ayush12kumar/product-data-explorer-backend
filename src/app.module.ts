import { Module } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';
import { NavigationModule } from './navigation/navigation.module';
import { PrismaModule } from './prisma/prisma.module';
import { ScraperModule } from './scraper/scraper.module';

@Module({
  imports: [
    ScheduleModule.forRoot(),
    PrismaModule,
    NavigationModule,
    ScraperModule,
  ],
})
export class AppModule {}
