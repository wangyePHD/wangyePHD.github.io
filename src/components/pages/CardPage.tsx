'use client';

import { useId, useState } from 'react';
import Image from 'next/image';
import { ChevronDown } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import type { CardPageConfig } from '@/types/page';
import styles from './Timeline.module.css';

export default function CardPage({ config, embedded = false }: { config: CardPageConfig; embedded?: boolean }) {
  const Heading = embedded ? 'h2' : 'h1';
  const id = useId();
  const [detail, setDetail] = useState<{ index: number; above: boolean; hover: boolean } | null>(null);

  function show(index: number, trigger: HTMLElement, hover = false) {
    // Keep the panel clear of the sticky navigation and the viewport edge.
    const { top, bottom } = trigger.getBoundingClientRect();
    setDetail({ index, above: top > 250 && window.innerHeight - bottom < 190, hover });
  }

  return (
    <div>
      <Heading className="section-title mb-0">{config.title}</Heading>
      {config.description && <div className="prose-copy mt-3"><ReactMarkdown>{config.description}</ReactMarkdown></div>}
      <ol className={styles.timeline}
        onKeyDown={event => { if (event.key === 'Escape') setDetail(null); }}
        onBlur={event => {
          if (!event.currentTarget.contains(event.relatedTarget)) setDetail(null);
        }}>
        {config.items.map((item, index) => {
          const open = detail?.index === index;
          const panelId = `${id}-${index}`;
          return (
            <li key={item.date} className={styles.stop}
              onPointerLeave={event => {
                if (event.pointerType === 'mouse' && open && detail.hover) setDetail(null);
              }}>
              <button type="button" className={styles.trigger} aria-expanded={open} aria-controls={panelId}
                onPointerEnter={event => {
                  if (event.pointerType === 'mouse' && window.matchMedia('(hover: hover)').matches) {
                    show(index, event.currentTarget, true);
                  }
                }}
                onFocus={event => {
                  if (event.currentTarget.matches(':focus-visible')) show(index, event.currentTarget);
                }}
                onClick={event => open && !detail.hover ? setDetail(null) : show(index, event.currentTarget)}>
                {item.image && <Image width={42} height={42} src={item.image} alt="" className={styles.logo} />}
                <span className={styles.marker} aria-hidden="true" />
                <span className={styles.name}>{item.title}</span>
                <span className={styles.date}>{item.date?.replace(' - ', ' – ')}</span>
                <ChevronDown className={styles.chevron} size={16} aria-hidden="true" />
              </button>
              <div id={panelId} hidden={!open} className={styles.detail} data-above={detail?.above}>
                {item.team && <strong className="block">{item.team}</strong>}
                {item.subtitle && <span className="block">{item.subtitle}</span>}
                {item.content && <ReactMarkdown>{item.content}</ReactMarkdown>}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
