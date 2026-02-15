'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const TIMELINE = [
    { title: 'B.E. Computer Science Engineering', org: 'Chandigarh University', location: 'Mohali, Punjab', period: '2022-2026', detail: 'CGPA: 8.5', type: 'EDU' },
    { title: 'Higher Secondary (Class 12)', org: 'International Indian School', location: 'Dammam, KSA', period: '2021-2022', detail: '91.6%', type: 'EDU' },
];

const CERTS = ['Oracle OCI GenAI Pro', 'Azure AI-900', 'Applied ML (UMich)', 'GitHub Foundations', 'Big Data (UCSD)'];

export default function Experience() {
    const ref = useRef<HTMLElement>(null);
    const inView = useInView(ref, { once: true, margin: '-80px' });

    return (
        <section ref={ref} id="experience" className="py-24 px-6 md:px-10 bg-white"
            style={{ borderTop: '3px solid var(--color-steel-950)' }}>
            <div className="max-w-[1200px] mx-auto">

                <div className="mb-20">
                    <span className="px-3 py-1 font-mono text-sm font-bold uppercase tracking-widest inline-block mb-4"
                        style={{ background: 'var(--color-steel-600)', color: '#fff' }}>
                        02_Track_Record
                    </span>
                    <h2 className="text-h1" style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', color: 'var(--color-steel-950)' }}>
                        EDUCATION & CREDENTIALS
                    </h2>
                </div>

                <div className="grid gap-8 mb-20">
                    {TIMELINE.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={inView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ delay: i * 0.1 }}
                            className="brutal-box p-0 flex flex-col md:flex-row"
                        >
                            <div className="p-6 md:w-48 flex-shrink-0 flex flex-col justify-between font-mono"
                                style={{ background: 'var(--color-steel-700)', color: 'var(--color-steel-100)' }}>
                                <span className="text-xl font-bold">{item.period}</span>
                                <span className="text-sm opacity-80">{item.type}</span>
                            </div>
                            <div className="p-6 flex-grow" style={{ borderTop: '3px solid var(--color-steel-950)', borderLeft: 'none' }}>
                                <h3 className="text-2xl font-bold mb-1 uppercase" style={{ color: 'var(--color-steel-950)' }}>{item.title}</h3>
                                <p className="font-mono text-sm mb-4" style={{ color: 'var(--color-steel-600)' }}>{item.org} | {item.location}</p>
                                <div className="inline-block px-3 py-1 text-sm font-bold"
                                    style={{ border: '2px solid var(--color-steel-500)', boxShadow: '2px 2px 0px 0px var(--color-steel-500)', color: 'var(--color-steel-700)' }}>
                                    {item.detail}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Certs Ticker */}
                <div className="overflow-hidden py-4" style={{ border: '3px solid var(--color-steel-950)', background: 'var(--color-steel-300)' }}>
                    <div className="whitespace-nowrap animate-[ticker_20s_linear_infinite] inline-block font-mono font-bold text-xl uppercase"
                        style={{ color: 'var(--color-steel-950)' }}>
                        {CERTS.map(c => <span key={c} className="mx-8">• {c}</span>)}
                        {CERTS.map(c => <span key={c + 'dup'} className="mx-8">• {c}</span>)}
                        {CERTS.map(c => <span key={c + 'dup2'} className="mx-8">• {c}</span>)}
                    </div>
                </div>
            </div>
        </section>
    );
}
