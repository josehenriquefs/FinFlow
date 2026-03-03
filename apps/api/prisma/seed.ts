import { PrismaPg } from '@prisma/adapter-pg';
import { AccountType, CategoryKind, EntityType, PrismaClient } from '@prisma/client';

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error('DATABASE_URL is required to run seed');
}

const adapter = new PrismaPg({ connectionString: databaseUrl });
const prisma = new PrismaClient({ adapter });

async function main(): Promise<void> {
  const user = await prisma.user.upsert({
    where: { email: 'seed@finflow.dev' },
    update: { fullName: 'FinFlow Seed User' },
    create: {
      email: 'seed@finflow.dev',
      fullName: 'FinFlow Seed User',
    },
  });

  const entity = await prisma.entity.upsert({
    where: {
      userId_name: {
        userId: user.id,
        name: 'Personal',
      },
    },
    update: {},
    create: {
      userId: user.id,
      type: EntityType.PERSONAL,
      name: 'Personal',
    },
  });

  const account = await prisma.account.upsert({
    where: {
      entityId_name: {
        entityId: entity.id,
        name: 'Main Wallet',
      },
    },
    update: {},
    create: {
      entityId: entity.id,
      name: 'Main Wallet',
      type: AccountType.CHECKING,
      currencyCode: 'USD',
    },
  });

  const category = await prisma.category.upsert({
    where: {
      entityId_name: {
        entityId: entity.id,
        name: 'General',
      },
    },
    update: {},
    create: {
      entityId: entity.id,
      name: 'General',
      kind: CategoryKind.EXPENSE,
    },
  });

  console.info('Seed completed', {
    userId: user.id,
    entityId: entity.id,
    accountId: account.id,
    categoryId: category.id,
  });
}

main()
  .catch(async (error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
