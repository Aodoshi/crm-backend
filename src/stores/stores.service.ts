import { Injectable } from '@nestjs/common';
import { CreateStoreDto } from './dto/create-store.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class StoresService {
  constructor(private prisma: PrismaService) {}
  create(dto: CreateStoreDto) {}
}
