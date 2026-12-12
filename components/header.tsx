'use client';

import { useActiveSection } from './use-active-section';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Github, Briefcase, FolderGit2, Newspaper, Award, Mail } from 'lucide-react';
import { github } from '@/data/links';
import { ThemeToggle } from './theme-toggle';
import { SearchModal, type SearchResult } from './search-modal';

const navLinks = [
    { id: 'experience', label: 'Experience', icon: Briefcase },
    { id: 'projects', label: 'Projects', icon: FolderGit2 },
    { id: 'articles', label: 'Articles', icon: Newspaper },
    { id: 'certifications', label: 'Certs', icon: Award },
    { id: 'contact', label: 'Contact', icon: Mail },
];

const sectionIds = navLinks.map(({ id }) => id);

export function Header({ projects }: { projects: SearchResult[] }) {
    const pathname = usePathname();
    const section = useActiveSection(pathname === '/' ? sectionIds : null);
    const active = pathname === '/' ? section : pathname.split('/')[1];

    return (
        <header className="sticky top-0 z-50 flex items-center justify-between border-b bg-background/95 px-4 py-2.5 sm:px-6">
            <Link href="/#main" aria-label="Satpalsinh Rana home" className="font-pixel text-2xl tracking-tighter transition-colors hover:text-accent">
                ŘSS
            </Link>
            <nav aria-label="Main" className="fixed inset-x-0 bottom-0 flex justify-around border-t bg-background/95 pb-[env(safe-area-inset-bottom)] text-muted backdrop-blur-md md:static md:items-center md:gap-4 md:border-0 md:bg-transparent md:pb-0 lg:gap-6">
                <Link href="/about" aria-current={active === 'about' ? 'page' : undefined}
                    className="hidden py-2 text-sm font-medium transition-colors hover:text-accent aria-[current=page]:text-accent md:block">
                    About
                </Link>
                {navLinks.map(({ id, label, icon: Icon }) => (
                    <Link
                        key={id}
                        href={`/#${id}`}
                        aria-current={active === id ? 'location' : undefined}
                        className="relative flex min-h-14 focus-visible:outline-offset-[-3px] flex-1 flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors after:absolute after:top-0 after:h-0.5 after:w-8 hover:text-accent aria-[current=location]:text-accent aria-[current=location]:after:bg-teal-500 md:min-h-11 md:text-sm md:after:top-auto md:after:bottom-0 md:after:w-full"
                    >
                        <Icon className="size-5 md:hidden" />
                        {label}
                    </Link>
                ))}
            </nav>
            <div className="flex items-center">
                <SearchModal projects={projects} />
                <a href={github} aria-label="GitHub" target="_blank" rel="noopener noreferrer" className="icon-button">
                    <Github className="size-[18px]" />
                </a>
                <ThemeToggle />
            </div>
        </header>
    );
}
