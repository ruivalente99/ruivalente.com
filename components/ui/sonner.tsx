'use client';

import * as React from 'react';
import { useTheme } from 'next-themes';
import { Toaster as Sonner, type ToasterProps } from 'sonner';

const DARK_THEMES = new Set(['dark', 'dark-side', 'dracula', 'cyberpunk', 'forest', 'terminal']);
const LIGHT_THEMES = new Set(['light', 'retro', 'sunset', 'pink']);

function Toaster({ ...props }: ToasterProps) {
  const { theme = 'system' } = useTheme();

  const sonnerTheme: ToasterProps['theme'] = DARK_THEMES.has(theme)
    ? 'dark'
    : LIGHT_THEMES.has(theme)
      ? 'light'
      : 'system';

  return (
    <Sonner
      theme={sonnerTheme}
      className="toaster group lowercase"
      position="bottom-right"
      style={
        {
          '--normal-bg': 'hsl(var(--popover))',
          '--normal-text': 'hsl(var(--popover-foreground))',
          '--normal-border': 'hsl(var(--border))',
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          toast:
            'group toast rounded-xl border border-border/80 bg-popover/95 backdrop-blur-md text-popover-foreground shadow-lg lowercase',
          description: 'text-muted-foreground lowercase',
          actionButton: 'bg-primary text-primary-foreground lowercase',
          cancelButton: 'bg-muted text-muted-foreground lowercase',
        },
      }}
      {...props}
    />
  );
}

export { Toaster };
