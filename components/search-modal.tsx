'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { certifications } from '@/data/certifications';
import { Search, X } from 'lucide-react';

export interface SearchResult {
    title: string;
    section: string;
    content: string;
    href: string;
}

const sections: SearchResult[] = [
    {
        title: 'About Satpalsinh Rana',
        section: 'About',
        content: 'Software Engineer, Ahmedabad, Gujarat, India',
        href: '/about',
    },
    {
        title: 'Experience & Work History',
        section: 'Experience',
        content: 'Asite Solutions, Desktop and Web Application Development, Angular, Electron.js, Node.js, RxJS',
        href: '/#experience',
    },
    {
        title: 'Technical Skills',
        section: 'Skills',
        content: 'JavaScript, TypeScript, Python, Angular, React.js, Next.js, RxJS, NgRx, HTML5, CSS3, Tailwind CSS, Node.js, Express.js, SQLite, MongoDB, Electron.js',
        href: '/#skills',
    },
    {
        title: 'Project catalog',
        section: 'Projects',
        content: 'Explore all projects and case studies',
        href: '/projects',
    },
    {
        title: 'Latest Articles',
        section: 'Articles',
        content: 'Blog posts on JavaScript internals and system design',
        href: '/#articles',
    },
    {
        title: 'B.E. in Information Technology',
        section: 'Education',
        content: 'Government Engineering College, Modasa',
        href: '/#education',
    },
    ...certifications.map(({ title, issuer, description, id }) => ({
        title,
        section: 'Certifications',
        content: `${issuer} · ${description}`,
        href: `/#${id}`,
    })),
    {
        title: 'Frequently Asked Questions',
        section: 'FAQ',
        content: 'Background, projects and availability',
        href: '/#faq',
    },
    {
        title: 'Contact & Collaboration',
        section: 'Contact',
        content: 'Email, LinkedIn, GitHub, open to new projects',
        href: '/#contact',
    },
];

export function SearchModal({ projects }: { projects: SearchResult[] }) {
    const dialog = useRef<HTMLDialogElement>(null);
    const [query, setQuery] = useState('');
    const term = query.trim().toLowerCase();
    const results = term ? [...sections, ...projects].filter(({ title, section, content }) =>
        `${title} ${section} ${content}`.toLowerCase().includes(term)
    ) : [];

    useEffect(() => {
        function handleShortcut(event: KeyboardEvent) {
            if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k' && !document.querySelector('dialog:modal')) {
                event.preventDefault();
                dialog.current?.showModal();
            }
        }
        window.addEventListener('keydown', handleShortcut);
        return () => window.removeEventListener('keydown', handleShortcut);
    }, []);

    function navigate(event: React.KeyboardEvent<HTMLDialogElement>) {
        if (!results.length || event.nativeEvent.isComposing) return;
        const items = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('input, a'));
        const index = items.findIndex((item) => item === event.target);
        if (index < 0) return;
        if (event.key === 'Enter' && index === 0) {
            items[1].click();
        }
        if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
        event.preventDefault();
        const next = index + (event.key === 'ArrowDown' ? 1 : -1);
        items[(next + items.length) % items.length].focus();
    }

    return (
        <>
            <button
                onClick={() => dialog.current?.showModal()}
                className="icon-button md:mr-1 md:h-9 md:w-auto md:gap-2 md:border md:bg-surface md:px-3"
                aria-label="Search portfolio"
                aria-keyshortcuts="Control+k Meta+k"
                aria-haspopup="dialog"
            >
                <Search className="size-[18px] md:size-4" />
                <kbd className="hidden text-xs text-muted md:inline">Ctrl K</kbd>
            </button>
            <dialog
                ref={dialog}
                aria-label="Search portfolio"
                className="mt-[10dvh] w-[calc(100%-2rem)] max-w-xl"
                onKeyDown={navigate}
                onClose={() => setQuery('')}
                onClick={(event) => {
                    if (event.target === event.currentTarget) event.currentTarget.close();
                }}
            >
                <div className="flex items-center gap-3 border-b px-4 py-3">
                    <Search className="size-5 text-muted" />
                    <input
                        type="text"
                        enterKeyHint="search"
                        aria-label="Search portfolio"
                        placeholder="Search portfolio…"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        className="min-w-0 flex-1 rounded-sm bg-transparent p-1 text-base"
                    />
                    <button className="icon-button" onClick={() => dialog.current?.close()} aria-label="Close search">
                        <X className="size-5" />
                    </button>
                </div>
                <div className="max-h-[50dvh] overflow-y-auto">
                    <p role="status" className={results.length ? 'sr-only' : 'px-4 py-8 text-center text-sm text-muted wrap-anywhere'}>
                        {!term ? 'Start typing to search…' : results.length ? `${results.length} results` : `No results found for “${query}”`}
                    </p>
                    {results.map((result) => (
                        <Link
                            key={result.href}
                            href={result.href}
                            onClick={() => dialog.current?.close()}
                            className="block border-b px-4 py-3 transition-colors last:border-b-0 hover:bg-teal-500/10 focus-visible:bg-teal-500/10 focus-visible:outline-offset-[-3px]"
                        >
                            <span className="flex items-center justify-between gap-3 font-medium">
                                {result.title}
                                <span className="text-xs text-accent">{result.section}</span>
                            </span>
                            <span className="block truncate text-sm text-muted">{result.content}</span>
                        </Link>
                    ))}
                </div>
                <div className="flex justify-between border-t px-4 py-3 text-xs text-muted">
                    <span>Esc to close</span>
                    <span>↑↓ to navigate</span>
                </div>
            </dialog>
        </>
    );
}
