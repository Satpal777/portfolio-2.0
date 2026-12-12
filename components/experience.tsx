import { Calendar, MapPin } from 'lucide-react';

const experiences = [
    {
        title: 'Software Engineer',
        company: 'Asite Solutions Pvt. Ltd.',
        location: 'Ahmedabad, Gujarat',
        period: 'June 2023 – Present',
        projects: [
            {
                name: 'Desktop Application Development',
                tech: 'Angular 17+, Electron.js, Node.js, RxJS, SQLite',
                highlights: [
                    'Developed and maintained a cross-platform desktop application built with Electron.js and Angular, providing secure file handling and seamless cloud synchronization',
                    'Implemented RxJS for reactive programming, enabling real-time state updates and event handling throughout the UI',
                    'Upgraded UI from Angular 12 to Angular 17+ with lazy loading for routing, improving performance and maintainability',
                    'Designed reusable Angular components and services, leveraging dependency injection for scalable architecture',
                    'Optimized asynchronous workflows for database operations, API requests, and file I/O using Node.js',
                    'Wrote unit tests for Angular components using Jasmine and for the main process using Jest',
                    'Integrated Windows API for native file operations and built Node.js native C++ addons for performance-critical modules',
                ],
            },
            {
                name: 'Web Application Development',
                tech: 'Angular 12+, RxJS, TypeScript',
                highlights: [
                    'Developed and maintained reusable Angular components for document management and visualization',
                    'Upgraded legacy Angular modules to Angular 17 and integrated components into existing application',
                    'Implemented Angular reactive forms, routing, and lazy data loading',
                    'Contributed to UI/UX improvements through component reusability and modular design patterns',
                ],
            },
        ],
    },
];

export function Experience() {
    return (
        <section id="experience" className="section">
            <h2 className="section-title">Experience</h2>
            <div className="space-y-8">
                {experiences.map((exp, idx) => (
                    <div key={idx}>
                        <div className="mb-6">
                            <h3 className="text-lg sm:text-xl font-medium mb-1">{exp.title}</h3>
                            <div className="flex flex-col flex-wrap sm:flex-row sm:items-center gap-2 text-sm text-muted">
                                <span className="font-medium">{exp.company}</span>
                                <span className="hidden sm:inline">•</span>
                                <span className="flex items-center gap-1">
                                    <MapPin className="w-3.5 h-3.5" />
                                    {exp.location}
                                </span>
                                <span className="hidden sm:inline">•</span>
                                <span className="flex items-center gap-1">
                                    <Calendar className="w-3.5 h-3.5" />
                                    {exp.period}
                                </span>
                            </div>
                        </div>

                        <div className="space-y-6">
                            {exp.projects.map((project, pIdx) => (
                                <div key={pIdx} className="border-l-2 border-teal-500/40 pl-4 sm:pl-6">
                                    <h4 className="font-medium mb-1">{project.name}</h4>
                                    <p className="text-sm text-muted mb-3 font-mono">{project.tech}</p>
                                    <ul className="space-y-2 text-sm leading-relaxed text-muted">
                                        {project.highlights.map((highlight, hIdx) => (
                                            <li key={hIdx} className="flex gap-2">
                                                <span aria-hidden="true" className="text-accent text-xs mt-1 flex-shrink-0">✦</span>
                                                <span>{highlight}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
