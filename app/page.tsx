import { Hero } from './components/Hero';
import { Footer } from './components/Footer';
import { FilterShell } from './components/FilterShell';
import { SideNav } from './components/SideNav';
import { TechniqueCard } from './components/TechniqueCard';
import { SectionHeader } from './components/SectionHeader';
import { CheatSheet } from './components/CheatSheet';
import { BotoxDeepDive } from './components/BotoxDeepDive';
import { allGuides, sections, tagCounts, type Tag } from '@/lib/guides';

const GUIDE_TAG_MAP: Readonly<Record<string, readonly Tag[]>> = Object.fromEntries(
  allGuides.map((g) => [g.id, g.tags]),
);

export default function Page() {
  const navGroups = sections.map((s) => ({
    label: s.title,
    items: s.guides,
  }));

  return (
    <main>
      <Hero />
      <FilterShell guideTagMap={GUIDE_TAG_MAP} counts={tagCounts}>
        <div className="container-page grid grid-cols-1 gap-16 pb-24 lg:grid-cols-[220px_1fr] lg:gap-20">
          <SideNav ariaLabel="Índice dos guias" groups={navGroups} resumaoHref="#resumao" />
          <div className="min-w-0 space-y-32">
            {sections.map((section) => {
              const sectionTags = Array.from(
                new Set(section.guides.flatMap((g) => g.tags)),
              );
              return (
                <section
                  key={section.id}
                  data-tag={sectionTags.join(' ') || undefined}
                  aria-labelledby={`section-${section.id}`}
                >
                  <h2 id={`section-${section.id}`} className="sr-only">
                    {section.title}
                  </h2>
                  <SectionHeader
                    eyebrow={section.eyebrow}
                    title={section.title}
                    italic={section.italic}
                  />
                  <div>
                    {section.guides.map((g) =>
                      g.id === 'padronizacao' ? (
                        <TechniqueCard key={g.id} guide={g}>
                          <BotoxDeepDive />
                        </TechniqueCard>
                      ) : (
                        <TechniqueCard key={g.id} guide={g} />
                      ),
                    )}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
        <CheatSheet
          id="resumao"
          eyebrow="Resumão"
          title="Os guias,"
          italic="em uma linha cada."
          items={allGuides}
        />
      </FilterShell>
      <Footer />
    </main>
  );
}
