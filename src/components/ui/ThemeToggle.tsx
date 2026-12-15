'use client';

import { useEffect, useState } from 'react';
import { Monitor, Moon, Sun } from 'lucide-react';
import { useThemeStore } from '@/lib/stores/themeStore';
import { useMessages } from '@/lib/i18n/useMessages';

const nextTheme = { system: 'light', light: 'dark', dark: 'system' } as const;
const icons = { system: Monitor, light: Sun, dark: Moon };

export function ThemeToggle() {
  const { theme, setTheme } = useThemeStore();
  const [mounted, setMounted] = useState(false);
  const labels = useMessages().theme;
  useEffect(() => setMounted(true), []);
  const current = mounted ? theme : 'system';
  const Icon = icons[current];
  const title = `${labels.currentTheme}: ${labels[current]}. ${labels.cycleTheme}.`;
  return (
    <button type="button" className="flex h-10 w-8 items-center justify-center hover:text-accent"
      onClick={() => setTheme(nextTheme[current])} title={title} aria-label={title}>
      <Icon size={17} aria-hidden="true" />
    </button>
  );
}
