import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class NavigationService {
  constructor(private readonly prisma: PrismaService) {}

  async getAll() {
    return this.prisma.navigation.findMany({
      orderBy: { id: 'asc' },
    });
  }

  async seed() {
    const items = [
      {
        title: 'Books',
        slug: 'books',
        sourceUrl: 'https://www.worldofbooks.com/books',
      },
      {
        title: 'Children Books',
        slug: 'children-books',
        sourceUrl: 'https://www.worldofbooks.com/children',
      },
    ];

    for (const item of items) {
      await this.prisma.navigation.upsert({
        where: { sourceUrl: item.sourceUrl },
        update: {
          lastScrapedAt: new Date(),
        },
        create: {
          title: item.title,
          slug: item.slug,
          sourceUrl: item.sourceUrl,
          lastScrapedAt: new Date(),
        },
      });
    }

    return this.getAll();
  }
}
