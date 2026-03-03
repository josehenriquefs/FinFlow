import 'reflect-metadata';

import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { FastifyAdapter, type NestFastifyApplication } from '@nestjs/platform-fastify';

import { AppModule } from './app.module.js';
import { PrismaService } from './shared/database/prisma.service.js';

async function bootstrap(): Promise<void> {
    const app = await NestFactory.create<NestFastifyApplication>(AppModule, new FastifyAdapter());

    app.setGlobalPrefix('api');

    app.enableShutdownHooks();
    await app.get(PrismaService).enableShutdownHooks(app);

    const port = Number.parseInt(process.env.PORT ?? '3000', 10);
    await app.listen({ port, host: '0.0.0.0' });

    const logger = new Logger('Bootstrap');
    logger.log(`FinFlow API running on http://localhost:${port}`);
}

void bootstrap();
