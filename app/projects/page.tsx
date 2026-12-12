import { Fragment } from 'react';
import { ArrowLeft, ArrowUpRight, Github, Play } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import * as motion from 'framer-motion/client';
import { projectCases } from '@/data/projects';
import { CatalogIndex, CopyNpmCommand } from './catalog-controls';

const index = projectCases.map(({ slug, title, color }, i) => ({
    slug,
    title: title.split(' — ')[0],
    color,
    num: String(i + 1).padStart(2, '0'),
}));

export default function ProjectsShowcase() {
    return (
        <div className="min-h-screen bg-[#050505] text-white [--accent:#5eead4]">
            <div aria-hidden="true" className="pointer-events-none fixed inset-0 bg-[linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] bg-size-[40px_40px] opacity-[0.035]" />
            <header className="sticky top-0 z-50 flex items-center justify-between border-b border-white/10 bg-[#050505]/95 px-5 py-3 backdrop-blur-md md:px-10">
                <Link href="/" aria-label="Satpalsinh Rana home" className="font-pixel text-2xl tracking-tighter hover:text-accent">ŘSS</Link>
                <Link href="/" className="flex items-center gap-2 py-2 font-mono text-xs tracking-widest text-zinc-300 uppercase hover:text-accent">
                    <ArrowLeft className="size-4" /> Back to home
                </Link>
            </header>

            <CatalogIndex projects={index} />

            <main id="main" tabIndex={-1} className="relative px-4 sm:px-8 xl:pr-64">
                <div className="flex min-h-[42svh] flex-col items-center justify-center gap-5 py-16 text-center">
                    <h1 className="text-5xl font-bold tracking-tighter uppercase sm:text-7xl lg:text-8xl">Selected work</h1>
                    <a href={`#${index[0].slug}`} className="py-2 font-mono text-xs tracking-widest text-zinc-400 uppercase hover:text-white">
                        Scroll down to explore ↓
                    </a>
                </div>

                {projectCases.map((project, i) => (
                    <Fragment key={project.slug}>
                        <div id={project.slug} />
                        <article className="catalog-card relative mx-auto max-w-6xl py-4 sm:py-6">
                            <div className="grid overflow-hidden rounded-2xl border border-white/15 bg-zinc-950 shadow-2xl lg:min-h-[70svh] lg:grid-cols-2 md:rounded-[2rem]">
                                <div className="relative isolate min-h-52 overflow-hidden sm:min-h-80">
                                    <motion.div className="project-image absolute inset-0 -z-10" whileHover={{ scale: 1.035 }} transition={{ duration: 0.45 }}>
                                        <Image
                                            src={project.image}
                                            alt={`${project.title} project preview`}
                                            fill
                                            sizes="(min-width: 1440px) 576px, (min-width: 1024px) 50vw, 100vw"
                                            className="object-cover"
                                            loading={i === 0 ? 'eager' : 'lazy'}
                                        />
                                    </motion.div>
                                    <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-zinc-950 via-transparent to-zinc-950/40 lg:bg-linear-to-l" />
                                    <div className="relative flex flex-wrap gap-2 p-4 sm:p-6">
                                        {project.tech.map((tag) => (
                                            <span key={tag} className="rounded-full border border-white/20 bg-black/75 px-3 py-1 font-mono text-xs">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex min-w-0 flex-col justify-center p-5 sm:p-8 lg:p-10">
                                    <div className="mb-4 flex items-center gap-4 font-mono text-3xl tracking-tighter sm:text-4xl" style={{ color: project.color }}>
                                        {index[i].num}
                                        <div className="h-px flex-1 bg-white/15" />
                                    </div>
                                    <h2 className="mb-4 text-3xl font-bold tracking-tight wrap-anywhere sm:text-4xl lg:text-5xl">
                                        {index[i].title}
                                    </h2>
                                    <p className="mb-7 max-w-lg text-sm leading-relaxed text-zinc-300 lg:text-base">{project.description}</p>
                                    <div className="flex flex-wrap gap-2.5">
                                        <Link href={`/projects/${project.slug}`} className="catalog-action bg-white text-black hover:bg-teal-200">
                                            Case study <span className="sr-only">for {project.title}</span><ArrowUpRight className="size-4" />
                                        </Link>
                                        {project.liveUrl && (
                                            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="catalog-action">
                                                Live demo <ArrowUpRight className="size-4" />
                                            </a>
                                        )}
                                        {project.videoUrl && (
                                            <a href={project.videoUrl} target="_blank" rel="noopener noreferrer" className="catalog-action bg-red-700 hover:bg-red-800">
                                                <Play className="size-4 fill-current" /> Watch video
                                            </a>
                                        )}
                                        <a href={project.github} target="_blank" rel="noopener noreferrer" className="catalog-action">
                                            <Github className="size-4" />
                                            {project.githubBackend && !project.npmCommand ? 'Frontend' : 'Source'}
                                        </a>
                                        {project.githubBackend && (
                                            <a href={project.githubBackend} target="_blank" rel="noopener noreferrer" className="catalog-action">
                                                <Github className="size-4" />{project.npmCommand ? 'Docs source' : 'Backend'}
                                            </a>
                                        )}
                                        {project.npmCommand && <CopyNpmCommand command={project.npmCommand} />}
                                    </div>
                                </div>
                            </div>
                        </article>
                    </Fragment>
                ))}
            </main>
            <footer className="relative flex min-h-[50svh] flex-col items-center justify-center gap-5 px-6 text-center">
                <h2 className="text-5xl font-bold tracking-tighter uppercase md:text-8xl">Thank you</h2>
                <p className="font-mono text-sm tracking-widest text-zinc-400 uppercase">For exploring the catalog</p>
            </footer>
        </div>
    );
}
