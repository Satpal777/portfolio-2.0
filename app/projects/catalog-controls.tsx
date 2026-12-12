'use client';

import { useMemo, useState } from 'react';
import { useActiveSection } from '@/components/use-active-section';
import { Copy, Check } from 'lucide-react';

interface IndexEntry {
    slug: string;
    title: string;
    num: string;
    color: string;
}

export function CatalogIndex({ projects }: { projects: IndexEntry[] }) {
    const ids = useMemo(() => projects.map(({ slug }) => slug), [projects]);
    const active = useActiveSection(ids) || ids[0];

    return (
        <nav aria-label="Selected work" className="fixed top-1/2 right-6 z-20 hidden max-h-[75svh] w-52 -translate-y-1/2 overflow-auto rounded-2xl border border-white/10 bg-zinc-950 p-4 font-mono text-xs tracking-wider text-zinc-400 uppercase xl:block">
            {projects.map(({ slug, title, color, num }) => (
                <a key={slug} href={`#${slug}`} aria-current={active === slug ? 'location' : undefined}
                    style={{ borderColor: active === slug ? color : 'transparent' }}
                    className="flex items-center gap-4 rounded-md border-l-2 px-3 py-3 transition-colors hover:text-white aria-[current=location]:bg-white/10 aria-[current=location]:text-white">
                    <span>{num}</span>
                    {title}
                </a>
            ))}
        </nav>
    );
}

export function CopyNpmCommand({ command }: { command: string }) {
    const [status, setStatus] = useState('');

    async function copy() {
        try {
            await navigator.clipboard.writeText(command);
            setStatus('Copied');
        } catch {
            setStatus('Could not copy. Select the command to copy it manually.');
        }
    }

    return (
        <div className="max-w-full">
            <button className="catalog-action max-w-full select-text" onClick={copy} aria-label={`Copy ${command}`}>
                <code className="text-left tracking-normal wrap-anywhere normal-case">{command}</code>
                {status === 'Copied' ? <Check className="size-4 text-accent" /> : <Copy className="size-4" />}
            </button>
            <p role="status" className={status === 'Copied' ? 'sr-only' : 'text-sm text-zinc-300'}>{status}</p>
        </div>
    );
}
