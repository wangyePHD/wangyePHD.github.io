'use client';

import Profile from '@/components/home/Profile';
import About from '@/components/home/About';
import SelectedPublications from '@/components/home/SelectedPublications';
import News, { NewsItem } from '@/components/home/News';
import PublicationsList from '@/components/publications/PublicationsList';
import TextPage from '@/components/pages/TextPage';
import CardPage from '@/components/pages/CardPage';
import type { SiteConfig } from '@/lib/config';
import { Publication } from '@/types/publication';
import { CardPageConfig, PublicationPageConfig, TextPageConfig } from '@/types/page';
import { useLocaleStore } from '@/lib/stores/localeStore';

interface SectionConfig {
  id: string;
  type: 'markdown' | 'publications' | 'list';
  title?: string;
  source?: string;
  filter?: string;
  limit?: number;
  content?: string;
  publications?: Publication[];
  items?: NewsItem[];
}

type PageData =
  | { type: 'about'; id: string; sections: SectionConfig[] }
  | { type: 'publication'; id: string; config: PublicationPageConfig; publications: Publication[] }
  | { type: 'text'; id: string; config: TextPageConfig; content: string }
  | { type: 'card'; id: string; config: CardPageConfig };

export interface HomePageLocaleData {
  author: SiteConfig['author'];
  social: SiteConfig['social'];
  enableOnePageMode?: boolean;
  pagesToShow: PageData[];
}

interface HomePageClientProps {
  dataByLocale: Record<string, HomePageLocaleData>;
  defaultLocale: string;
}

export default function HomePageClient({ dataByLocale, defaultLocale }: HomePageClientProps) {
  const locale = useLocaleStore((state) => state.locale);
  const fallback = dataByLocale[defaultLocale] || Object.values(dataByLocale)[0];
  const data = dataByLocale[locale] || fallback;

  if (!data) {
    return null;
  }

  return (
    <div className="homepage">
      {data.pagesToShow.map((page) => (
        <section key={page.id} id={page.id} className={page.type === 'about' ? 'intro' : 'home-section'}>
          {page.type === 'about' && page.sections.map((section) => {
            switch (section.type) {
              case 'markdown':
                if (section.id === 'bio') {
                  return (
                    <Profile key={section.id} author={data.author} social={data.social}>
                      <About content={section.content || ''} />
                    </Profile>
                  );
                }
                return (
                  <section id={section.id} key={section.id}>
                    <About content={section.content || ''} title={section.title} />
                  </section>
                );
              case 'publications':
                return (
                  <SelectedPublications key={section.id} publications={section.publications || []}
                    title={section.title} enableOnePageMode={data.enableOnePageMode} />
                );
              case 'list':
                return (
                  <section id={section.id} key={section.id}>
                    <News items={section.items || []} title={section.title} limit={section.limit} />
                  </section>
                );
            }
          })}
          {page.type === 'publication' && <PublicationsList config={page.config} publications={page.publications} embedded />}
          {page.type === 'text' && <TextPage config={page.config} content={page.content} embedded />}
          {page.type === 'card' && <CardPage config={page.config} embedded />}
        </section>
      ))}
    </div>
  );
}
