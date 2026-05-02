import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { isAnimationKey, type AnimationKey } from './animations';

export type Tag = 'geral' | 'estetico' | 'edição' | 'arte';
export type FilterTag = 'all' | Tag;
export type GuideSection = 'basics' | 'intentional' | 'aesthetics' | 'art';

export type GuideData = {
  id: string;
  number: number;
  section: GuideSection;
  title: string;
  promise: string;
  howTo: readonly string[];
  commonMistake: string;
  gearNote?: string;
  videoSlug: string;
  youtubeId: string;
  videoDescription: string;
  tags: readonly Tag[];
  animationKey: AnimationKey;
};

const VALID_SECTIONS: readonly GuideSection[] = ['basics', 'intentional', 'aesthetics', 'art'];
const VALID_TAGS: readonly Tag[] = ['geral', 'estetico', 'edição', 'arte'];

const GUIDES_DIR = path.join(process.cwd(), 'content', 'guides');

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

function isTagArray(value: unknown): value is Tag[] {
  return Array.isArray(value) && value.every((item) => VALID_TAGS.includes(item as Tag));
}

function loadGuides(): readonly GuideData[] {
  const filenames = fs.readdirSync(GUIDES_DIR).filter((f) => f.endsWith('.md'));

  const parsed: GuideData[] = filenames.map((filename) => {
    const filepath = path.join(GUIDES_DIR, filename);
    const raw = fs.readFileSync(filepath, 'utf8');
    const { data } = matter(raw);

    const fail = (msg: string): never => {
      throw new Error(`content/guides/${filename}: ${msg}`);
    };

    if (typeof data.id !== 'string') fail('missing string field "id"');
    if (typeof data.number !== 'number') fail('missing number field "number"');
    if (!VALID_SECTIONS.includes(data.section)) {
      fail(`field "section" must be one of ${VALID_SECTIONS.join(', ')}, got ${String(data.section)}`);
    }
    if (typeof data.title !== 'string') fail('missing string field "title"');
    if (typeof data.promise !== 'string') fail('missing string field "promise"');
    if (!isStringArray(data.howTo)) fail('field "howTo" must be a string array');
    if (typeof data.commonMistake !== 'string') fail('missing string field "commonMistake"');
    if (data.gearNote !== undefined && typeof data.gearNote !== 'string') {
      fail('optional field "gearNote" must be a string when present');
    }
    if (typeof data.videoSlug !== 'string') fail('missing string field "videoSlug"');
    if (typeof data.youtubeId !== 'string') {
      fail('missing string field "youtubeId" (use empty string for placeholder)');
    }
    if (typeof data.videoDescription !== 'string') fail('missing string field "videoDescription"');
    if (!isTagArray(data.tags)) {
      fail(`field "tags" must be an array of ${VALID_TAGS.join(' | ')}`);
    }
    if (!isAnimationKey(data.animationKey)) {
      fail(`unknown animationKey "${String(data.animationKey)}"`);
    }

    return {
      id: data.id,
      number: data.number,
      section: data.section as GuideSection,
      title: data.title,
      promise: data.promise,
      howTo: data.howTo as readonly string[],
      commonMistake: data.commonMistake,
      ...(data.gearNote ? { gearNote: data.gearNote as string } : {}),
      videoSlug: data.videoSlug,
      youtubeId: data.youtubeId,
      videoDescription: data.videoDescription,
      tags: data.tags as readonly Tag[],
      animationKey: data.animationKey,
    };
  });

  return parsed.sort((a, b) => {
    const sectionDelta = VALID_SECTIONS.indexOf(a.section) - VALID_SECTIONS.indexOf(b.section);
    if (sectionDelta !== 0) return sectionDelta;
    return a.number - b.number;
  });
}

export const allGuides = loadGuides();

export type Section = {
  id: GuideSection;
  eyebrow: string;
  title: string;
  italic: string;
  guides: readonly GuideData[];
};

export const sections: readonly Section[] = [
  {
    id: 'basics',
    eyebrow: 'Cena A',
    title: 'O básico',
    italic: 'bem feito.',
    guides: allGuides.filter((g) => g.section === 'basics'),
  },
  {
    id: 'intentional',
    eyebrow: 'Cena B',
    title: 'Faça parecer',
    italic: 'intencional.',
    guides: allGuides.filter((g) => g.section === 'intentional'),
  },
  {
    id: 'aesthetics',
    eyebrow: 'Para profissionais de estética',
    title: 'Antes e depois',
    italic: 'com integridade.',
    guides: allGuides.filter((g) => g.section === 'aesthetics'),
  },
  {
    id: 'art',
    eyebrow: 'Para artistas e galerias',
    title: 'Reprodução de obras',
    italic: 'em alta resolução.',
    guides: allGuides.filter((g) => g.section === 'art'),
  },
];

export function guideMatchesFilter(
  guide: { tags: readonly Tag[] },
  filter: FilterTag,
): boolean {
  return filter === 'all' || guide.tags.includes(filter);
}

export const tagCounts: Record<FilterTag, number> = {
  all: allGuides.length,
  geral: allGuides.filter((g) => g.tags.includes('geral')).length,
  estetico: allGuides.filter((g) => g.tags.includes('estetico')).length,
  'edição': allGuides.filter((g) => g.tags.includes('edição')).length,
  arte: allGuides.filter((g) => g.tags.includes('arte')).length,
};
