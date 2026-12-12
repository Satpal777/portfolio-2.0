import { projectCases } from '@/data/projects';
import { Footer } from './footer';
import { Header } from './header';

const projects = projectCases.map(({ title, tagline, tech, slug }) => ({
    title,
    section: 'Projects',
    content: `${tagline} · ${tech.join(', ')}`,
    href: `/projects/${slug}`,
}));

export function PageShell({ children }: { children: React.ReactNode }) {
    return (
        <div className="page-shell">
            <Header projects={projects} />
            <main id="main" tabIndex={-1}>{children}</main>
            <Footer />
        </div>
    );
}
