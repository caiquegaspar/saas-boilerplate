import { PrismaClient } from '../src/generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const cmsContent = {
  sections: [
    {
      type: 'hero',
      enabled: true,
      order: 1,
      data: {
        eyebrow: 'Monetization System',
        status: 'Restricted Access',
        headline: 'Audience monetization.\nWith real data.',
        subheadline:
          'An infrastructure for creators who want to operate with precision, not guesswork.',
        cta: 'Start Operation',
        note: 'Limited spots for this phase',
        metric1Value: '287',
        metric1Label: 'active creators',
        metric2Value: '23%',
        metric2Label: 'avg. conversion rate',
        metric3Value: '$2/k',
        metric3Label: 'revenue per 1k followers',
      },
    },
    {
      type: 'dashboard_mockup',
      enabled: true,
      order: 2,
      data: {
        label: 'Control Panel',
        title: 'Your data, in real-time',
        sub: 'Every click, every view, every conversion — tracked and analyzed.',
        stat1Value: '287',
        stat1Delta: '+12 this week',
        stat2Value: '14.3k',
        stat2Delta: '+8.4%',
        stat3Value: '3,291',
        stat3Delta: '+23%',
        stat4Value: '23.0%',
        stat4Delta: '↑ above average',
      },
    },
    {
      type: 'how_it_works',
      enabled: true,
      order: 3,
      data: {
        label: 'Process',
        title: 'Three steps. Zero guesswork.',
        step1Title: 'Sign up',
        step1Desc:
          'Fill out the diagnostic. Every field is data used to calibrate your operation.',
        step2Title: 'Get your link',
        step2Desc:
          'A unique tracking link is generated. From here, no click is lost.',
        step3Title: 'Operate with data',
        step3Desc:
          'See in real-time what converts, where it comes from, and where the money is.',
      },
    },
    {
      type: 'earnings_simulator',
      enabled: true,
      order: 4,
      data: {
        label: 'Projection',
        title: 'How much is\nyour audience worth?',
        desc: 'Adjust your base size. The system calculates potential revenue based on real conversion data.',
        audienceLabel: 'Audience (Followers)',
        revenueLabel: 'Potential Revenue',
        periodLabel: 'per month',
        disclaimer:
          'Conservative estimate based on average engagement. Varies by niche and region.',
      },
    },
    {
      type: 'social_proof',
      enabled: false,
      order: 5,
      data: {
        title: 'Creators already on the platform',
        creatorsCount: '287',
        countLabel: 'registered creators',
        conversionRate: '23%',
        rateLabel: 'average conversion rate',
        topNiche: 'Fitness',
        nicheLabel: 'top performing niche',
      },
    },
    {
      type: 'final_cta',
      enabled: true,
      order: 6,
      data: {
        label: 'Access',
        headline: 'Ready to operate\nwith real data?',
        sub: 'Limited spots. The platform operates with controlled capacity to ensure data quality and results.',
        cta: 'Start Operation',
        stat1Value: '22 days',
        stat1Label: 'to start operating',
        stat2Value: '100%',
        stat2Label: 'data-driven',
        stat3Value: 'Zero',
        stat3Label: 'guesswork',
      },
    },
  ],
};

async function main() {
  await prisma.landingConfig.upsert({
    where: { slug: 'main' },
    update: { content: cmsContent },
    create: {
      slug: 'main',
      published: true,
      content: cmsContent,
    },
  });

  console.log('Seed concluído — landing config "main" atualizada para Inglês');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
