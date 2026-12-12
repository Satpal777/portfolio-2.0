import Image from 'next/image';
import Link from 'next/link';
import { Mail, Linkedin, Github } from 'lucide-react';
import { email, github, linkedin } from '@/data/links';

export function Hero() {
    return (
        <section className="relative isolate overflow-hidden border-b px-4 py-14 text-center sm:py-20">
            <div aria-hidden="true" className="pixel-sky absolute inset-0 -z-10 opacity-15" />
            <svg aria-hidden="true" viewBox="0 0 128 20" preserveAspectRatio="none" shapeRendering="crispEdges"
                className="absolute inset-x-0 bottom-0 -z-10 h-20 w-full fill-current text-teal-600 sm:h-32 dark:text-teal-400">
                <path opacity=".10" d="M0 4h4V2h5v2h3v2h2v2h3v2h6V9h5v2h3v2h4v2h8v2h12v1h22v-2h7v-2h6v-2h4V9h4V7h4V5h5v2h3v2h6V7h4V4h5V2h3v18H0Z" />
                <path opacity=".16" d="M0 8h6v2h4v2h6v2h5v2h9v1h7v1h9v1h42v-1h6v-2h4v-2h7v-2h8v-1h5V9h5V7h5v13H0Z" />
                <path opacity=".28" d="M0 13h4v1h4v2h5v1h8v1h5v1h9v1H0ZM128 12h-4v2h-4v1h-6v2h-6v1h-5v1h-6v1h31Z" />
            </svg>
            <Link href="/about" aria-label="About Satpalsinh Rana"
                className="hero-mark group relative mb-5 inline-block font-pixel text-7xl leading-none tracking-tighter sm:text-8xl">
                <span aria-hidden="true" className="block transition-opacity group-hover:opacity-0 group-focus-visible:opacity-0">ŘSS</span>
                <Image src="/pixel-smile.svg" alt="" width={160} height={160}
                    className="absolute top-1/2 left-1/2 size-36 -translate-1/2 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 sm:size-44" />
            </Link>
            <h1 className="text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">Satpalsinh Rana</h1>
            <p className="mt-2 text-lg text-muted sm:text-xl">Software Engineer</p>
            <div className="mt-7 flex flex-wrap justify-center gap-2 sm:gap-3">
                {email && <a href={`mailto:${email}`} className="action"><Mail className="size-4" />Email</a>}
                <a href={linkedin} target="_blank" rel="noopener noreferrer" className="action">
                    <Linkedin className="size-4" />LinkedIn
                </a>
                <a href={github} target="_blank" rel="noopener noreferrer" className="action">
                    <Github className="size-4" />GitHub
                </a>
            </div>
        </section>
    );
}
