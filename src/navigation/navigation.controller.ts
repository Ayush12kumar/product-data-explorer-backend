import { Controller, Get, Post } from '@nestjs/common';
import { NavigationService } from './navigation.service';

@Controller('navigation')
export class NavigationController {
  constructor(private readonly navigationService: NavigationService) {}

  @Get()
  getAll() {
    console.log('GET /navigation HIT');
    return this.navigationService.getAll();
  }


  @Post('seed')
  seed() {
    return this.navigationService.seed();
  }
}
