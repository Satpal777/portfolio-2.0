import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Github, Play, Terminal } from 'lucide-react';
import { projectCases, getProjectCase } from '@/data/projects';
import { PageShell } from '@/components/page-shell';
import { siteUrl } from '@/data/links';

export function generateStaticParams() {
    return projectCases.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const { slug } = await params;
    const project = getProjectCase(slug);
    if (!project) return {};

    const title = `${project.title} — Case Study`;
    const description = `${project.tagline}. Built by Satpalsinh Rana with ${project.tech.slice(0, 4).join(', ')}. Architecture, highlights and source code.`;

    return {
        title,
        description,
        alternates: { canonical: `/projects/${project.slug}` },
        openGraph: {
            title: `${title} | Satpalsinh Rana`,
            description,
            url: `/projects/${project.slug}`,
            images: [{ url: project.image, alt: project.title }],
        },
    };
}

export default async function ProjectCasePage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const project = getProjectCase(slug);
    if (!project) notFound();

    const breadcrumbJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
            { '@type': 'ListItem', position: 2, name: 'Projects', item: `${siteUrl}/projects` },
            { '@type': 'ListItem', position: 3, name: project.title, item: `${siteUrl}/projects/${project.slug}` },
        ],
    };

    const creativeWorkJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'SoftwareSourceCode',
        name: project.title,
        description: project.tagline,
        codeRepository: project.github,
        keywords: project.tech,
        image: `${siteUrl}${project.image}`,
        video: project.videoUrl && {
            '@type': 'VideoObject',
            name: `${project.title} — Demo`,
            description: project.tagline,
            url: project.videoUrl,
        },
        author: { '@type': 'Person', name: 'Satpalsinh Rana', url: siteUrl },
        url: `${siteUrl}/projects/${project.slug}`,
    };

    const others = projectCases.filter((p) => p.slug !== project.slug).slice(0, 3);

    return (
        <PageShell>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(creativeWorkJsonLd) }}
            />
            <div className="section">
                {/* Breadcrumb */}
                <nav className="mb-8 flex flex-wrap items-center gap-2 text-sm text-muted" aria-label="Breadcrumb">
                    <Link href="/" className="hover:text-accent hover:underline">Home</Link>
                    <span>/</span>
                    <Link href="/projects" className="hover:text-accent hover:underline">Projects</Link>
                    <span>/</span>
                    <span aria-current="page">{project.title}</span>
                </nav>

                <h1 className="text-3xl sm:text-4xl font-medium mb-2 leading-tight">{project.title}</h1>
                <p className="text-lg text-muted mb-8">{project.tagline}</p>

                {/* Cover image */}
                <div
                    className="relative w-full aspect-video rounded-xl overflow-hidden border mb-10"
                >
                    <Image
                        src={project.image}
                        alt={`${project.title} project preview`}
                        fill
                        className="object-cover"
                        sizes="(min-width: 896px) 816px, 95vw"
                        preload
                    />
                </div>

                {/* Overview */}
                <section className="mb-10">
                    <h2 className="text-xl font-medium mb-4">Overview</h2>
                    <div className="space-y-4 text-sm sm:text-base opacity-80 leading-relaxed">
                        {project.overview.map((paragraph, i) => (
                            <p key={i}>{paragraph}</p>
                        ))}
                    </div>
                </section>

                {/* Tech stack */}
                <section className="mb-10">
                    <h2 className="text-xl font-medium mb-4">Tech Stack</h2>
                    <div className="flex flex-wrap gap-2">
                        {project.tech.map((t) => (
                            <span
                                key={t}
                                className="rounded-lg border bg-surface px-3 py-1.5 text-sm"
                            >
                                {t}
                            </span>
                        ))}
                    </div>
                </section>

                {/* Highlights */}
                <section className="mb-10">
                    <h2 className="text-xl font-medium mb-4">Highlights</h2>
                    <ul className="space-y-2 text-sm sm:text-base opacity-80">
                        {project.highlights.map((h, i) => (
                            <li key={i} className="flex gap-2">
                                <span aria-hidden="true" className="text-accent text-xs mt-1.5 flex-shrink-0">✦</span>
                                <span>{h}</span>
                            </li>
                        ))}
                    </ul>
                </section>

                {/* Links */}
                <section className="mb-12 flex flex-wrap gap-3">
                    {project.liveUrl && (
                        <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="action bg-foreground text-background hover:text-background hover:opacity-90"
                        >
                            Live Demo <ArrowUpRight className="w-4 h-4" />
                        </a>
                    )}
                    {project.videoUrl && (
                        <a
                            href={project.videoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="action"
                        >
                            <Play className="w-4 h-4" /> Watch Video
                        </a>
                    )}
                    <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="action"
                    >
                        <Github className="w-4 h-4" />
                        {project.githubBackend && !project.npmCommand ? 'Frontend Source' : 'Source Code'}
                    </a>
                    {project.githubBackend && (
                        <a
                            href={project.githubBackend}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="action"
                        >
                            <Github className="w-4 h-4" /> {project.npmCommand ? 'Docs Source' : 'Backend Source'}
                        </a>
                    )}
                    {project.npmCommand && (
                        <span
                            className="inline-flex items-center gap-2 rounded-xl border px-3 py-2 font-mono text-sm wrap-anywhere"
                        >
                            <Terminal className="w-4 h-4 opacity-50" /> {project.npmCommand}
                        </span>
                    )}
                </section>

                {/* More case studies — internal linking */}
                <section className="border-t pt-8">
                    <h2 className="text-xl font-medium mb-4">More Case Studies</h2>
                    <div className="space-y-3">
                        {others.map((p) => (
                            <Link
                                key={p.slug}
                                href={`/projects/${p.slug}`}
                                className="block group"
                            >
                                <span className="text-sm font-medium group-hover:text-accent transition-colors">
                                    {p.title}
                                </span>
                                <span className="text-sm text-muted"> — {p.tagline}</span>
                            </Link>
                        ))}
                    </div>
                    <div className="mt-6">
                        <Link
                            href="/projects"
                            className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-accent transition-colors"
                        >
                            <ArrowLeft className="w-3.5 h-3.5" /> Full project catalog
                        </Link>
                    </div>
                </section>
            </div>
        </PageShell>
    );
}
