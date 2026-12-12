'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { flushSync } from 'react-dom';

export function ThemeToggle() {
    const { resolvedTheme, setTheme } = useTheme();

    function toggle(button: HTMLButtonElement) {
        const next = resolvedTheme === 'dark' ? 'light' : 'dark';
        if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            setTheme(next);
            return;
        }

        const rect = button.getBoundingClientRect();
        const { style } = document.documentElement;
        style.setProperty('--theme-x', `${rect.left + rect.width / 2}px`);
        style.setProperty('--theme-y', `${rect.top + rect.height / 2}px`);
        document.startViewTransition(() => flushSync(() => setTheme(next)));
    }

    return (
        <button onClick={(event) => toggle(event.currentTarget)} className="icon-button" aria-label="Toggle color theme">
            <Sun className="hidden size-5 dark:block" />
            <Moon className="size-5 dark:hidden" />
        </button>
    );
}
