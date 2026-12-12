import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Github } from 'lucide-react';
import { getProjectCase } from '@/data/projects';

const featured = [
    {
        slug: 'nextnews',
        description: 'Real-time news aggregation with AI-powered summarization using Groq and LLaMA models.',
        tech: 'Next.js, NewsAPI, Groq, LLaMA, shadcn/ui',
    },
    {
        slug: 'carpool',
        description: 'Dynamic carpool web application with route visualization using Leaflet maps.',
        tech: 'AngularJS, Node.js, Express.js, MongoDB, Leaflet',
    },
];

export function Projects() {
    return (
        <section id="projects" className="section">
            <h2 className="section-title">Projects</h2>
            <div className="grid gap-5 sm:grid-cols-2">
                {featured.map(({ slug, description, tech }) => {
                    const project = getProjectCase(slug);
                    if (!project) return null;
                    return (
                        <article key={slug} className="card group relative flex flex-col">
                            <div className="relative aspect-video overflow-hidden rounded-t-2xl">
                                <Image src={project.image} alt="" fill sizes="(min-width: 896px) 396px, (min-width: 640px) 45vw, 95vw"
                                    className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" />
                            </div>
                            <div className="flex flex-1 flex-col p-5">
                                <h3 className="mb-2 text-xl">{project.title}</h3>
                                <p className="mb-4 text-sm leading-relaxed text-muted">{description}</p>
                                <p className="mb-4 font-mono text-xs leading-relaxed text-muted">{tech}</p>
                                <div className="mt-auto flex items-center justify-between border-t pt-2 text-sm font-medium">
                                    <Link href={`/projects/${slug}`} className="flex items-center gap-2 py-3 text-accent after:absolute after:inset-0 hover:underline">
                                        Case study<span className="sr-only"> for {project.title}</span>
                                        <ArrowRight className="size-4" />
                                    </Link>
                                    <a href={project.github} target="_blank" rel="noopener noreferrer"
                                        className="relative flex items-center gap-2 py-3 hover:text-accent">
                                        <Github className="size-4" />
                                        Code<span className="sr-only"> for {project.title}</span>
                                    </a>
                                </div>
                            </div>
                        </article>
                    );
                })}
            </div>
            <div className="mt-6 text-center">
                <Link href="/projects" className="action">
                    View project catalog <ArrowRight className="size-4" />
                </Link>
            </div>
        </section>
    );
}
