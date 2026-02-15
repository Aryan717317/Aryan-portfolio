'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const REPOS = [
    'Finance-Dashboard-demo', 'LinkedIn-AI-Genie', 'GPS-Navigator',
    'Navigation-Route-Planner', 'WhatsApp-Bot', 'AI-IEEE-Formatter',
    'OpsBoard', 'Muse', 'VectoreHire',
];

export default function Contributions() {
    const ref = useRef<HTMLElement>(null);
    const inView = useInView(ref, { once: true, margin: '-80px' });

    return (
        <section ref={ref} id="contributions" className="py-24 px-6 md:px-10 bg-white"
            style={{ borderTop: '3px solid var(--color-steel-950)' }}>
            <div className="max-w-[1200px] mx-auto">
                <h2 className="text-h1 mb-12 uppercase" style={{ fontSize: 'clamp(2.5rem,6vw,5rem)', color: 'var(--color-steel-950)' }}>
                    Open Source
                </h2>

                <div style={{ border: '3px solid var(--color-steel-950)' }}>
                    {REPOS.map((repo, i) => (
                        <motion.a
                            key={repo}
                            href={`https://github.com/Aryan717317/${repo}`}
                            target="_blank"
                            initial={{ opacity: 0, x: -20 }}
                            animate={inView ? { opacity: 1, x: 0 } : {}}
                            transition={{ delay: i * 0.05 }}
                            className="block p-6 transition-colors group relative overflow-hidden"
                            style={{ borderBottom: i < REPOS.length - 1 ? '3px solid var(--color-steel-950)' : 'none' }}
                            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--color-steel-600)'; e.currentTarget.style.color = '#fff'; }}
                            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = 'var(--color-steel-950)'; }}
                        >
                            <div className="flex justify-between items-center relative z-10">
                                <span className="font-mono text-xl md:text-2xl font-bold uppercase group-hover:indent-4 transition-all duration-200">
                                    {repo}
                                </span>
                                <svg className="w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity transform -rotate-45 group-hover:rotate-0 duration-300"
                                    fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3">
                                    <path d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </div>
                        </motion.a>
                    ))}
                </div>
            </div>
        </section>
    );
}
