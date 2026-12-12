import { GraduationCap, Award } from 'lucide-react';

export function Education() {
    return (
        <section id="education" className="section">
            <h2 className="section-title">Education</h2>
            <div className="space-y-4">
                <div className="flex items-start gap-4">
                    <GraduationCap className="w-5 h-5 mt-1 text-muted" />
                    <div className="flex-1">
                        <h3 className="text-lg font-medium mb-1">B.E. in Information Technology</h3>
                        <p className="text-sm text-muted mb-2">Government Engineering College, Modasa</p>
                        <p className="text-sm text-muted">2019 – 2023</p>
                    </div>
                </div>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pl-9 text-sm">
                    <div className="flex items-center gap-2">
                        <Award className="w-4 h-4 text-muted" />
                        <span className="text-muted">CPI: <span className="font-medium">8.78</span></span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Award className="w-4 h-4 text-muted" />
                        <span className="text-muted">CGPA: <span className="font-medium">8.66</span></span>
                    </div>
                </div>
            </div>
        </section>
    );
}
