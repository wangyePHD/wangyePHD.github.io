'use client';

import { useEffect, useState } from 'react';
import { Monitor, Moon, Sun } from 'lucide-react';
import { resolveTheme, useThemeStore } from '@/lib/stores/themeStore';
import { useMessages } from '@/lib/i18n/useMessages';

const icons = { system: Monitor, light: Sun, dark: Moon };

export function ThemeToggle() {
  const { theme, setTheme } = useThemeStore();
  const [mounted, setMounted] = useState(false);
  const labels = useMessages().theme;
  useEffect(() => setMounted(true), []);
  const current = mounted ? theme : 'system';
  const Icon = icons[current];
  const title = `${labels.currentTheme}: ${labels[current]}. ${labels.cycleTheme}.`;

  function toggleTheme() {
    const effective = mounted ? resolveTheme(theme) : 'light';
    setTheme(effective === 'dark' ? 'light' : 'dark');
  }

  return (
    <button type="button" className="flex h-10 w-8 items-center justify-center hover:text-accent"
      onClick={toggleTheme} title={title} aria-label={title}>
      <Icon size={17} aria-hidden="true" />
    </button>
  );
}
