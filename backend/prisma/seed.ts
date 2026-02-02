import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  // Seed interests
  const interests = [
    { name: 'Football', examples: ['football', 'goal', 'team'] },
    { name: 'Cats', examples: ['cat', 'kitten', 'paw'] },
    { name: 'Coding', examples: ['computer', 'code', 'keyboard'] },
    { name: 'Horses', examples: ['horse', 'stable', 'saddle'] },
    { name: 'Music', examples: ['song', 'guitar', 'piano'] }
  ];

  for (const it of interests) {
    await prisma.interest.upsert({
      where: { name: it.name },
      update: {},
      create: { name: it.name, examples: it.examples }
    });
  }

  // Seed a few problem templates
  const problemTemplates = [
    {
      grade: 2,
      skillCategory: 'addition',
      curriculumTag: 'MA-2A-ADD',
      templateText: "<Name> has <number> <items>. <Action> <number> of them. How many left?",
      difficulty: 1
    },
    {
      grade: 3,
      skillCategory: 'fractions',
      curriculumTag: 'MA-3A-FRAC',
      templateText: "<Name> ate <fraction> of the <items>. How much is left?",
      difficulty: 2
    }
  ];

  for (const p of problemTemplates) {
    const existing = await prisma.problem.findFirst({ where: { templateText: p.templateText } });
    if (!existing) {
      await prisma.problem.create({ data: p });
    }
  }

  console.log('Seed complete');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
