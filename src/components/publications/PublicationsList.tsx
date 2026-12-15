'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Search, X } from 'lucide-react';
import type { Publication } from '@/types/publication';
import type { PublicationPageConfig } from '@/types/page';
import { useMessages } from '@/lib/i18n/useMessages';
import FormattedBibTeXText from './FormattedBibTeXText';

interface PublicationsListProps {
  config: PublicationPageConfig;
  publications: Publication[];
  embedded?: boolean;
}

function PublicationRow({ pub }: { pub: Publication }) {
  const { publications: labels } = useMessages();
  const [expanded, setExpanded] = useState(false);
  const doiUrl = pub.doi && `https://doi.org/${pub.doi}`;
  const titleUrl = doiUrl || pub.arxivUrl || pub.pdfUrl || pub.projectUrl;
  const title = <FormattedBibTeXText nodes={pub.titleNodes} fallback={pub.title} />;
  const resources = [
    [labels.paper, pub.pdfUrl || doiUrl || pub.arxivUrl], [labels.project, pub.projectUrl],
    [labels.dataset, pub.datasetUrl], [labels.demo, pub.demoUrl], [labels.code, pub.code],
  ];
  const venue = pub.journal || pub.conference;

  return (
    <article className="grid gap-4 sm:grid-cols-[20%_1fr] sm:gap-7 lg:gap-9">
      {pub.preview && (
        <div className="relative h-36 sm:h-32">
          <Image src={`/papers/${pub.preview}`} alt={pub.title} fill className="object-contain" />
        </div>
      )}
      <div className="min-w-0 text-sm sm:col-start-2">
        <h4 className="font-semibold text-primary text-[1.05rem] leading-snug text-pretty">
          {titleUrl ? <a className="hover:text-accent" href={titleUrl} target="_blank" rel="noopener noreferrer">{title}</a> : title}
        </h4>
        <p className="mt-1 text-neutral-600">
          {pub.authors.map((author, index) => (
            <span key={index}>
              <span className={`whitespace-nowrap ${author.isHighlighted ? 'font-semibold text-primary' : ''}`}>
                {author.name}{author.isCoAuthor && <sup>*</sup>}{author.isCorresponding && <sup>†</sup>}
                {index < pub.authors.length - 1 && ','}
              </span>
              {index < pub.authors.length - 1 && ' '}
            </span>
          ))}
        </p>
        <p className="mt-1">
          <em>{venue ? `${venue} ${pub.year}` : labels.types[pub.type]}</em>
          {pub.contribNote && <span className="text-neutral-500"> · {pub.contribNote}</span>}
        </p>
        <div className="publication-links">
          {resources.map(([label, href]) => href && (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer">{label}</a>
          ))}
          {(pub.abstract || pub.description) && (
            <button type="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
              {pub.abstract ? labels.abstract : labels.summary}
            </button>
          )}
        </div>
        {expanded && <p className="publication-data">{pub.abstract || pub.description}</p>}
      </div>
    </article>
  );
}

export default function PublicationsList({ config, publications, embedded = false }: PublicationsListProps) {
  const { publications: labels, common } = useMessages();
  const [showFilters, setShowFilters] = useState(false);
  const [query, setQuery] = useState('');
  const [year, setYear] = useState('');
  const [type, setType] = useState('');
  const Heading = embedded ? 'h2' : 'h1';
  const years = Array.from(new Set(publications.map(pub => pub.year))).sort((a, b) => b - a);
  const types = Array.from(new Set(publications.map(pub => pub.type))).sort();
  const term = query.trim().toLowerCase();
  const results = publications.filter(pub => {
    if (year && pub.year !== Number(year)) return false;
    if (type && type !== pub.type) return false;
    return [pub.title, pub.journal, pub.conference, ...pub.authors.map(author => author.name)]
      .some(value => value?.toLowerCase().includes(term));
  });

  function toggleFilters() {
    setShowFilters(!showFilters);
    setQuery('');
    setYear('');
    setType('');
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
        <Heading className="section-title mb-0 md:text-3xl">{config.title}</Heading>
        <button type="button" className="flex items-center gap-1.5 text-sm text-neutral-600 hover:text-accent" onClick={toggleFilters} aria-expanded={showFilters}>
          {showFilters ? <X size={16} /> : <Search size={16} />} {labels.filters}
        </button>
      </div>
      {config.description && <p className="mb-4">{config.description}</p>}
      {showFilters && (
        <div className="grid grid-cols-2 sm:grid-cols-[1fr_auto_auto] gap-3 mb-6 text-sm *:border-b *:border-neutral-200 *:py-2 *:min-w-0 *:bg-background">
          <input type="search" aria-label={labels.searchPlaceholder} placeholder={labels.searchPlaceholder}
            className="col-span-2 sm:col-span-1" value={query} onChange={event => setQuery(event.target.value)} />
          <select aria-label={labels.year} value={year} onChange={event => setYear(event.target.value)}>
            <option value="">{labels.year}: {common.all}</option>
            {years.map(item => <option key={item}>{item}</option>)}
          </select>
          <select aria-label={labels.type} value={type} onChange={event => setType(event.target.value)}>
            <option value="">{labels.type}: {common.all}</option>
            {types.map(item => <option key={item} value={item}>{labels.types[item]}</option>)}
          </select>
        </div>
      )}
      <div className="space-y-10">
        {years.map(groupYear => {
          const papers = results.filter(pub => pub.year === groupYear);
          if (!papers.length) return null;
          return (
            <section key={groupYear} aria-label={String(groupYear)}>
              <h3 className="mb-5 flex items-center gap-4 font-serif text-xl text-neutral-600 after:flex-1 after:border-t after:border-neutral-200">
                {groupYear}
              </h3>
              <div className="space-y-8">
                {papers.map(pub => <PublicationRow key={pub.id} pub={pub} />)}
              </div>
            </section>
          );
        })}
        {!results.length && <p role="status" className="text-neutral-500">{labels.noResults}</p>}
      </div>
    </div>
  );
}
