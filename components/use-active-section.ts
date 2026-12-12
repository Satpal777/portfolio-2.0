import { useEffect, useState } from 'react';

export function useActiveSection(ids: string[] | null) {
    const [active, setActive] = useState('');

    useEffect(() => {
        if (!ids?.length) return;

        const update = () => {
            const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 10;
            const offset = Math.max(88, window.innerHeight * 0.35);
            const current = ids.findLast((id) => {
                const element = document.getElementById(id);
                return element && element.getBoundingClientRect().top <= offset;
            });
            setActive(atEnd ? ids[ids.length - 1] : current ?? '');
        };

        const frame = requestAnimationFrame(update);
        window.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('scroll', update);
            window.removeEventListener('resize', update);
        };
    }, [ids]);

    return active;
}
