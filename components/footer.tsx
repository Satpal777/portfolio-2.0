import Link from 'next/link';
import { Heart } from 'lucide-react';

export function Footer() {
    return (
        <footer className="flex flex-col items-center justify-between gap-3 px-5 py-6 text-xs text-muted sm:flex-row sm:px-10">
            <p>© {new Date().getFullYear()} Satpalsinh Rana. All rights reserved.</p>
            <Link href="/about" className="py-2 hover:text-accent hover:underline">About</Link>
            <p className="flex items-center gap-1">
                Built with <Heart aria-label="love" role="img" className="size-3 fill-accent text-accent" /> using Next.js
            </p>
        </footer>
    );
}
