import { PageShell } from '@/components/page-shell';
import { Hero } from '@/components/hero';
import { Experience } from '@/components/experience';
import { Skills } from '@/components/skills';
import { Projects } from '@/components/projects';
import { Articles } from '@/components/articles';
import { Education } from '@/components/education';
import { Certifications } from '@/components/certifications';
import { Contact } from '@/components/contact';
import { Stats } from '@/components/stats';
import { FAQ } from '@/components/faq';

export default function Home() {
  return (
    <PageShell>
      <Hero />
      <Stats />
      <Experience />
      <Skills />
      <Projects />
      <Articles />
      <Education />
      <Certifications />
      <FAQ />
      <Contact />
    </PageShell>
  );
}
