'use client';

import Image from 'next/image';
import { CheckCircle2, X, ZoomIn } from 'lucide-react';
import { useState, useRef } from 'react';
import { certifications } from '@/data/certifications';

export function Certifications() {
    const [selectedCert, setSelectedCert] = useState<typeof certifications[0] | null>(null);
    const dialog = useRef<HTMLDialogElement>(null);

    return (
        <section id="certifications" className="section">
            <h2 className="section-title">Certifications</h2>
            <div className="grid gap-5 sm:grid-cols-2">
                {certifications.map((cert) => (
                    <article id={cert.id} key={cert.id} className="card group relative p-5 sm:p-6">
                        <CheckCircle2 className="mb-4 size-6 text-accent" />
                        <h3 className="mb-1 text-lg">
                            <button
                                className="text-left transition-colors after:absolute after:inset-0 group-hover:text-accent"
                                aria-haspopup="dialog"
                                onClick={() => {
                                    setSelectedCert(cert);
                                    dialog.current?.showModal();
                                }}
                            >
                                <span className="sr-only">View certificate for </span>{cert.title}
                                <ZoomIn className="absolute top-6 right-6 size-5 text-muted group-hover:text-accent" />
                            </button>
                        </h3>
                        <p className="mb-3 text-sm font-medium text-accent">{cert.issuer}</p>
                        <p className="text-sm leading-relaxed text-muted">{cert.description}</p>
                    </article>
                ))}
            </div>
            <dialog
                ref={dialog}
                aria-label={selectedCert?.title ?? 'Certificate preview'}
                className="w-[calc(100%-2rem)] max-w-5xl"
                onClose={() => setSelectedCert(null)}
                onClick={(event) => {
                    if (event.target === event.currentTarget) event.currentTarget.close();
                }}
            >
                <div className="flex items-center justify-between gap-4 border-b py-2 pr-2 pl-5">
                    <p className="font-medium">{selectedCert?.title}</p>
                    <button className="icon-button shrink-0" onClick={() => dialog.current?.close()} aria-label="Close certificate">
                        <X className="size-5" />
                    </button>
                </div>
                {selectedCert && (
                    <div className="relative h-[70dvh]">
                        <Image src={`/${selectedCert.id}.jpg`} alt={`${selectedCert.title} — ${selectedCert.issuer}`}
                            fill sizes="(min-width: 1024px) 1024px, 100vw" className="object-contain" />
                    </div>
                )}
            </dialog>
        </section>
    );
}
