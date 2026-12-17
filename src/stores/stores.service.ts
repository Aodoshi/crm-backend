import { ForbiddenException, Injectable } from '@nestjs/common';
import { CreateStoreDto } from './dto/create-store.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class StoresService {
  constructor(private prisma: PrismaService) {}
  async create(dto: CreateStoreDto, userId: string) {
    const ownedStore = await this.prisma.membership.count({
      where: {
        userId,
        role: 'OWNER',
      },
    });

    if (ownedStore >= 1) {
      throw new ForbiddenException('Store limit reached');
    }

    return this.prisma.$transaction(async (tx) => {
      const store = await tx.store.create({
        data: {
          name: dto.name,
        },
      });

      await tx.membership.create({
        data: {
          userId,
          storeId: store.id,
          role: 'OWNER',
        },
      });

      return store;
    });
  }

  async getStores(userId: string) {
    const memberships = await this.prisma.membership.findMany({
      where: {
        userId,
      },
      include: {
        store: true,
      },
    });

    return memberships;
  }
}
