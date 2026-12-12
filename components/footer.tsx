import { Heart } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
    return (
        <footer className="px-6 py-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                <p>
                    <span className="opacity-50">© {new Date().getFullYear()} Satpalsinh Rana. All rights reserved.</span>
                    <Link href="/about" className="ml-2 opacity-50 hover:opacity-100 hover:text-teal-500">
                        About
                    </Link>
                </p>
                <p className="flex items-center gap-1 opacity-50">
                    Built with <Heart className="w-3 h-3 text-teal-500 fill-teal-500" /> using Next.js
                </p>
            </div>
        </footer>
    );
}
