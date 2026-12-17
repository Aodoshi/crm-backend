import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { CreateStoreDto } from './dto/create-store.dto.js';
import { StoresService } from './stores.service.js';
import { Request } from 'express';

@Controller()
export class StoresController {
  constructor(private storesService: StoresService) {}

  @UseGuards(JwtAuthGuard)
  @Post('/stores')
  create(@Body() dto: CreateStoreDto, @Req() request: Request & { user: any }) {
    return this.storesService.create(dto, request.user.sub);
  }

  @UseGuards(JwtAuthGuard)
  @Get('/stores')
  getStores(@Req() request: Request & { user: any }) {
    return this.storesService.getStores(request.user.sub);
  }
}
