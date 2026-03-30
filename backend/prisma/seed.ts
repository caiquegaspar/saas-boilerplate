// prisma/seed.ts
// Roda com: pnpm prisma db seed

import { PrismaClient } from '../src/generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.landingConfig.upsert({
    where: { slug: 'main' },
    update: {},
    create: {
      slug: 'main',
      published: true,
      content: {
        sections: [
          {
            type: 'hero',
            enabled: true,
            order: 1,
            data: {
              headline: 'Monetize sua audiência com estratégia',
              subheadline:
                'Descubra como creators estão gerando receita previsível',
              cta: 'Quero participar',
            },
          },
          {
            type: 'earnings_simulator',
            enabled: true,
            order: 2,
            data: {},
          },
          {
            type: 'how_it_works',
            enabled: true,
            order: 3,
            data: {},
          },
          {
            type: 'social_proof',
            enabled: false,
            order: 4,
            data: {},
          },
          {
            type: 'final_cta',
            enabled: true,
            order: 5,
            data: {
              headline: 'Pronto para começar?',
              cta: 'Fazer cadastro',
            },
          },
        ],
      },
    },
  });

  console.log('Seed concluído — landing config "main" criada');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
