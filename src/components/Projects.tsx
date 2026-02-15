'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const PROJECTS = [
    { title: 'AI Job Recommendation', desc: 'BERT + Cosine Match', tech: ['Python', 'TF', 'BERT', 'React', 'AWS'], github: 'https://github.com/Aryan717317/Job-Recommendation-System' },
    { title: 'AI-ATS Resume Screener', desc: 'NLP Parser, SpaCy', tech: ['Python', 'SpaCy', 'BERT', 'Lambda'], github: 'https://github.com/Aryan717317/AI-ATS' },
    { title: 'EEG Emotion Detection', desc: 'Signal Proc., Deep Learning', tech: ['Python', 'TF', 'Signal Proc.'], github: 'https://github.com/Aryan717317/Speech-Based-Emotion-Recognition-Using-Multimodal-Deep-Learning' },
    { title: 'Synoptic AI', desc: 'Multi-Agent Orchestrator', tech: ['Python', 'Agents', 'Orchestration'], github: 'https://github.com/Aryan717317/Synoptic-AI' },
    { title: 'CineMatch', desc: 'Movie Rec. Engine', tech: ['React', 'APIs'], github: 'https://github.com/Aryan717317/CineMatch' },
    { title: 'Disease Prediction', desc: 'Random Forest, SQL', tech: ['Python', 'sklearn', 'SQL'], github: 'https://github.com/Aryan717317/AI-Parkinson-Detection-Random-Forest-with-Optimization' },
];

export default function Projects() {
    const ref = useRef<HTMLElement>(null);
    const inView = useInView(ref, { once: true, margin: '-80px' });

    return (
        <section ref={ref} id="projects" className="py-24 px-6 md:px-10"
            style={{ borderTop: '3px solid var(--color-steel-950)', background: 'var(--color-steel-50)' }}>
            <div className="max-w-[1200px] mx-auto">
                <h2 className="text-h1 mb-16 uppercase" style={{ fontSize: 'clamp(2.5rem,6vw,5rem)', textDecoration: 'underline', textDecorationThickness: '4px', textUnderlineOffset: '8px', textDecorationColor: 'var(--color-steel-400)' }}>
                    Selected Works
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {PROJECTS.map((project, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 50 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: i * 0.1 }}
                            className="brutal-box p-6 flex flex-col justify-between h-full transition-colors duration-200"
                            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--color-steel-200)'; }}
                            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#fff'; }}
                        >
                            <div>
                                <div className="flex justify-between items-start mb-4">
                                    <h3 className="font-heading text-2xl font-bold leading-tight uppercase" style={{ color: 'var(--color-steel-950)' }}>
                                        {project.title}
                                    </h3>
                                    <a href={project.github} target="_blank"
                                        className="p-2 transition-transform hover:scale-110"
                                        style={{ background: 'var(--color-steel-700)', color: '#fff' }}>
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                                    </a>
                                </div>
                                <p className="font-mono text-sm font-bold mb-6 pb-4"
                                    style={{ borderBottom: '2px solid var(--color-steel-300)', color: 'var(--color-steel-600)' }}>
                                    {project.desc}
                                </p>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {project.tech.map((t) => (
                                    <span key={t} className="text-xs font-mono font-bold uppercase px-2 py-0.5"
                                        style={{ border: '1px solid var(--color-steel-400)', color: 'var(--color-steel-700)', background: 'var(--color-steel-100)' }}>
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
