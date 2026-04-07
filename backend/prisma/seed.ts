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
              headline: 'Monetização de audiência.\nCom dados reais.',
              subheadline:
                'Uma infraestrutura para creators que querem operar com precisão, não com achismo.',
              cta: 'Iniciar operação',
            },
          },
          {
            type: 'dashboard_mockup',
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
            type: 'earnings_simulator',
            enabled: true,
            order: 4,
            data: {},
          },
          {
            type: 'social_proof',
            enabled: false, // habilitar quando tiver dados reais
            order: 5,
            data: {},
          },
          {
            type: 'final_cta',
            enabled: true,
            order: 6,
            data: {
              headline: 'Pronto para operar\ncom dados reais?',
              cta: 'Iniciar operação',
            },
          },
        ],
      },
    },
  });

  console.log(
    'Seed concluído — landing config "main" criada com DashboardMockup',
  );
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
