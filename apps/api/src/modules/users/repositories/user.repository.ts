import { Injectable } from '@nestjs/common';

import { BaseRepository } from '../../../shared/repositories/base.repository.js';
import { PrismaService } from '../../../shared/database/prisma.service.js';

type CreateUserData = {
  email: string;
  fullName: string;
};

@Injectable()
export class UserRepository extends BaseRepository {
  constructor(prismaService: PrismaService) {
    super(prismaService);
  }

  findById(id: string) {
    return this.prisma.user.findFirst({
      where: {
        id,
        deletedAt: null,
      },
    });
  }

  findByEmail(email: string) {
    return this.prisma.user.findFirst({
      where: {
        email,
        deletedAt: null,
      },
    });
  }

  create(data: CreateUserData) {
    return this.prisma.user.create({
      data,
    });
  }

  softDelete(id: string) {
    return this.prisma.user.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
  }
}
