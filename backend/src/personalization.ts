import { Problem, Interest } from '@prisma/client';

export function personalizeTemplate(template: string, interests: Interest[], rng = Math.random): string {
  // simple helpers
  const pick = <T,>(arr: T[]) => arr[Math.floor(rng() * arr.length)];
  const num = (min: number, max: number) => Math.floor(rng() * (max - min + 1)) + min;

  const interestWords = interests.flatMap(i => (i.examples as string[]) || [i.name.toLowerCase()]);
  const replacements: Record<string, string> = {
    '<Name>': pick(['Alex', 'Emma', 'Noah', 'Maja', 'Elias']),
    '<number>': String(num(2, 12)),
    '<items>': pick(['apples','books','stickers','pencils','marbles']),
    '<Action>': pick(['Took','Ate','Gave away','Lost']),
    '<fraction>': pick(['1/2','1/3','1/4']),
    '<interestItem>': pick(interestWords)
  };

  let out = template;
  for (const key of Object.keys(replacements)) {
    out = out.replace(new RegExp(key, 'g'), replacements[key]);
  }
  return out;
}
