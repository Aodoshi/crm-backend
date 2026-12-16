import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { CreateStoreDto } from './dto/create-store.dto.js';
import { StoresService } from './stores.service.js';

@Controller()
export class StoresController {
  constructor(private storesService: StoresService) {}

  @UseGuards(JwtAuthGuard)
  @Post('/stores')
  create(@Body() dto: CreateStoreDto) {
    return this.storesService.create(dto);
  }
}
