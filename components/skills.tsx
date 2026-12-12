export function Skills() {
    const skills = {
        'Programming Languages': ['JavaScript', 'TypeScript', 'Python'],
        'Frontend': ['Angular', 'React.js', 'Next.js', 'RxJS', 'NgRx', 'HTML5', 'CSS3', 'Tailwind CSS'],
        'Backend & Databases': ['Node.js', 'Express.js', 'SQLite', 'MongoDB'],
        'Desktop Development': ['Electron.js'],
    };

    return (
        <section id="skills" className="section">
            <h2 className="section-title">Technical Skills</h2>
            <div className="space-y-6">
                {Object.entries(skills).map(([category, items]) => (
                    <div key={category}>
                        <h3 className="text-sm font-medium mb-3 text-muted">{category}</h3>
                        <div className="flex flex-wrap gap-2">
                            {items.map((skill) => (
                                <span
                                    key={skill}
                                    className="rounded-lg border bg-surface px-3 py-1.5 text-sm"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
