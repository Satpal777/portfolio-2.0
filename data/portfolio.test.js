import { expect, test } from 'bun:test';
import { existsSync } from 'node:fs';
import { certifications } from './certifications';
import { projectCases } from './projects';

test('project and certificate navigation targets have unique IDs and local images', () => {
    const ids = new Set();
    for (const project of projectCases) {
        ids.add(project.slug);
        expect(existsSync(`public${project.image}`)).toBe(true);
        expect(project.liveUrl).not.toBe(project.github);
    }
    for (const cert of certifications) {
        ids.add(cert.id);
        expect(existsSync(`public/${cert.id}.jpg`)).toBe(true);
    }
    expect(ids.size).toBe(projectCases.length + certifications.length);
});
