import { PrismaService } from '../database/prisma.service.js';

export abstract class BaseRepository {
  constructor(private readonly prismaService: PrismaService) {}

  protected get prisma(): PrismaService {
    return this.prismaService;
  }
}
