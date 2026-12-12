import { Mail, Linkedin, Github, Globe, MapPin, ArrowUpRight } from 'lucide-react';
import { email, github, linkedin, siteUrl } from '@/data/links';

const socials = [
    { name: 'GitHub', url: github, icon: Github },
    { name: 'LinkedIn', url: linkedin, icon: Linkedin },
    { name: 'Portfolio', url: process.env.NEXT_PUBLIC_PORTFOLIO_URL || siteUrl, icon: Globe },
];

export function Contact() {
    return (
        <section id="contact" className="section grid items-start gap-8 md:grid-cols-2 md:gap-12">
            <div>
                <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-teal-500/10 px-3 py-1.5 text-xs font-medium text-accent">
                    <span className="size-2 rounded-full bg-teal-500" />
                    Available for new projects
                </p>
                <h2 className="mb-4 text-3xl font-semibold sm:text-4xl">
                    Let’s work together on your next big thing.
                </h2>
                <p className="mb-6 text-muted">
                    Interested in collaborating or just want to say hi?
                    My inbox is always open. Whether you have a question or just want to connect,
                    I’ll try my best to get back to you!
                </p>
                <p className="flex items-center gap-3 text-sm">
                    <MapPin className="size-4 text-accent" />
                    {process.env.NEXT_PUBLIC_LOCATION || 'Ahmedabad, Gujarat, India'}
                </p>
                {email && (
                    <a href={`mailto:${email}`} className="mt-3 inline-flex items-center gap-3 text-sm wrap-anywhere hover:text-accent hover:underline">
                        <Mail className="size-4 shrink-0 text-accent" />
                        {email}
                    </a>
                )}
            </div>
            <div className="rounded-2xl border bg-surface p-5 sm:p-6">
                <h3 className="mb-4 text-xl">Connect with me</h3>
                {socials.map(({ name, url, icon: Icon }) => (
                    <a key={name} href={url} target="_blank" rel="noopener noreferrer"
                        className="group flex items-center gap-3 border-t py-4 text-sm font-medium transition-colors hover:text-accent">
                        <Icon className="size-5 text-accent" />
                        {name}
                        <ArrowUpRight className="ml-auto size-4 transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
                    </a>
                ))}
                {email && (
                    <a href={`mailto:${email}`} className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-foreground py-3 font-medium text-background hover:opacity-90">
                        Send a Message <Mail className="size-4" />
                    </a>
                )}
            </div>
        </section>
    );
}
