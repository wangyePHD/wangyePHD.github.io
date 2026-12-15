'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useMessages } from '@/lib/i18n/useMessages';

export interface NewsItem {
  date: string;
  content: string;
}

interface NewsProps {
  items: NewsItem[];
  title?: string;
  limit?: number;
}

export default function News({ items, title, limit = 4 }: NewsProps) {
  const { home } = useMessages();
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      <h2 className="section-title">{title || home.news}</h2>
      <ul className="space-y-2.5 text-sm">
        {(expanded ? items : items.slice(0, limit)).map((item) => (
          <li key={item.date + item.content} className="grid grid-cols-[4.25rem_1fr] gap-2">
            <time dateTime={item.date} className="text-neutral-500 tabular-nums text-[0.875rem] leading-6">
              {item.date.replace('-', '.')}
            </time>
            <span>{item.content}</span>
          </li>
        ))}
      </ul>
      {items.length > limit && (
        <button type="button" className="inline-flex items-center gap-1 text-sm mt-3 py-1 text-accent" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
          {expanded ? home.fewerNews : home.earlierNews}
          <ChevronDown size={15} className={expanded ? 'rotate-180' : ''} aria-hidden="true" />
        </button>
      )}
    </>
  );
}
