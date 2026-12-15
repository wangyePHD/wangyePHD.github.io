'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react';
import { Menu, X } from 'lucide-react';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import LanguageToggle from '@/components/ui/LanguageToggle';
import type { SiteConfig } from '@/lib/config';
import { useLocaleStore } from '@/lib/stores/localeStore';
import { useMessages } from '@/lib/i18n/useMessages';
import type { I18nRuntimeConfig } from '@/types/i18n';

interface NavigationProps {
  items: SiteConfig['navigation'];
  enableOnePageMode?: boolean;
  i18n: I18nRuntimeConfig;
  itemsByLocale?: Record<string, SiteConfig['navigation']>;
}

export default function Navigation({ items, enableOnePageMode, i18n, itemsByLocale }: NavigationProps) {
  const pathname = usePathname();
  const locale = useLocaleStore((state) => state.locale);
  const { navigation } = useMessages();
  const links = itemsByLocale?.[locale] || items;
  const [active, setActive] = useState('about');

  useEffect(() => {
    if (!enableOnePageMode || pathname !== '/') return;
    const sections = links.flatMap(({ target }) => document.getElementById(target) || []);
    const update = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const visible = sections.filter(section => section.getBoundingClientRect().top <= 130);
      setActive((atEnd ? sections : visible).at(-1)?.id || 'about');
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [enableOnePageMode, links, pathname]);

  function renderLinks(close?: () => void) {
    return links.map(item => {
      const anchor = enableOnePageMode && item.type !== 'link';
      const current = anchor && pathname === '/' ? active === item.target : pathname === item.href;
      return (
        <a key={item.target} href={anchor ? `/#${item.target}` : item.href}
          aria-current={current ? 'location' : undefined} onClick={() => close?.()}
          className="py-2 hover:text-accent aria-[current=location]:text-accent">
          {item.title}
        </a>
      );
    });
  }

  return (
    <Disclosure as="nav" className="sticky top-0 z-20 bg-background text-sm text-neutral-600">
      {({ open, close }) => (
        <div className="site-width border-b border-neutral-200">
          <div className="flex items-center justify-between min-h-14 md:min-h-16">
            <div className="hidden md:flex gap-x-6 lg:gap-x-8">{renderLinks()}</div>
            <DisclosureButton className="flex items-center gap-2 py-2 md:hidden">
              {open ? <X size={18} /> : <Menu size={18} />}
              {navigation.menu}
            </DisclosureButton>
            <div className="flex items-center gap-1 md:gap-2">
              <LanguageToggle i18n={i18n} />
              <ThemeToggle />
            </div>
          </div>
          <DisclosurePanel className="flex flex-col pb-3 md:hidden">{renderLinks(close)}</DisclosurePanel>
        </div>
      )}
    </Disclosure>
  );
}
