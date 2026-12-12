import { Briefcase, Code2, FolderGit2, Award, PenLine } from 'lucide-react';
import { certifications } from '@/data/certifications';
import { totalArticles } from '@/data/articles.json';

const stats = [
    { label: 'Years Experience', value: '2+', icon: Briefcase },
    { label: 'Technologies', value: '15+', icon: Code2 },
    { label: 'Projects Built', value: '5+', icon: FolderGit2 },
    { label: 'Certifications', value: certifications.length, icon: Award },
    { label: 'Articles Written', value: totalArticles, icon: PenLine },
];

export function Stats() {
    return (
        <dl className="flex flex-wrap justify-center gap-y-6 border-b bg-surface/60 px-2 py-7 sm:py-9">
            {stats.map(({ label, value, icon: Icon }) => (
                <div key={label} className="flex w-1/3 flex-col items-center gap-1 px-1 text-center sm:w-1/5 sm:border-l sm:first:border-0">
                    <dt className="text-xs text-balance text-muted sm:text-sm">{label}</dt>
                    <dd className="order-first text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl">
                        <Icon className="mx-auto mb-2 size-5 text-accent" />
                        {value}
                    </dd>
                </div>
            ))}
        </dl>
    );
}
