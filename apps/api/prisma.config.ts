import { defineConfig, env } from 'prisma/config';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

const loadEnvFile = (process as NodeJS.Process & { loadEnvFile?: (path?: string) => void }).loadEnvFile;
const envCandidates = [resolve(process.cwd(), '.env'), resolve(process.cwd(), '../../.env')];

for (const envPath of envCandidates) {
  if (process.env.DATABASE_URL) {
    break;
  }

  if (loadEnvFile && existsSync(envPath)) {
    loadEnvFile(envPath);
  }
}

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
    seed: 'node --import tsx prisma/seed.ts',
  },
  datasource: {
    url: env('DATABASE_URL'),
  },
});
