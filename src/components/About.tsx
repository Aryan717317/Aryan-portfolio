'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const SKILLS = [
    { category: 'AI / ML Frameworks', items: ['TensorFlow', 'Keras', 'PyTorch', 'Scikit-learn', 'SpaCy', 'NLTK', 'Hugging Face'] },
    { category: 'Languages', items: ['Python', 'C/C++', 'JavaScript', 'Java', 'SQL'] },
    { category: 'Deep Learning', items: ['CNN', 'RNN', 'LSTM', 'BERT', 'Transformers', 'Computer Vision', 'NLP'] },
    { category: 'Data Science', items: ['Pandas', 'NumPy', 'SciPy', 'Matplotlib', 'Seaborn', 'Statistical Analysis'] },
    { category: 'MLOps & Cloud', items: ['AWS (EC2, S3, Lambda)', 'Docker', 'FastAPI', 'Flask', 'REST APIs', 'GitHub'] },
];

export default function About() {
    const ref = useRef<HTMLElement>(null);
    const inView = useInView(ref, { once: true, margin: '-80px' });

    return (
        <section ref={ref} id="about" className="py-24 px-6 md:px-10"
            style={{ borderTop: '3px solid var(--color-steel-950)', background: 'var(--color-steel-50)' }}>
            <div className="max-w-[1200px] mx-auto">
                <div className="grid md:grid-cols-[1fr_2fr] gap-12 items-start">

                    {/* Header */}
                    <div className="md:sticky md:top-24">
                        <motion.div initial={{ x: -30, opacity: 0 }} animate={inView ? { x: 0, opacity: 1 } : {}} transition={{ duration: 0.5 }}>
                            <span className="px-3 py-1 font-mono text-sm font-bold uppercase tracking-widest inline-block mb-4"
                                style={{ background: 'var(--color-steel-500)', color: '#fff' }}>
                                01_About
                            </span>
                            <h2 className="text-h1 leading-[0.9]" style={{ fontSize: 'clamp(3rem,6vw,5rem)', color: 'var(--color-steel-950)' }}>
                                TURNING<br />Data<br />INTO<br /><span style={{ color: 'var(--color-steel-500)' }}>Force.</span>
                            </h2>
                        </motion.div>
                    </div>

                    {/* Content */}
                    <div>
                        <motion.p
                            initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.2, duration: 0.5 }}
                            className="font-body text-xl md:text-2xl leading-relaxed font-medium mb-16 pl-6"
                            style={{ borderLeft: '3px solid var(--color-steel-400)', color: 'var(--color-steel-800)' }}
                        >
                            AI & ML-focused CSE student with strong foundations in data science, linear algebra,
                            and statistical modeling. Proficient in Python, JavaScript, and C++ with hands-on
                            experience developing and deploying end-to-end AI/ML solutions.
                        </motion.p>

                        {/* Skills Grid */}
                        <div className="grid grid-cols-1 gap-6">
                            {SKILLS.map((skill, i) => (
                                <motion.div
                                    key={skill.category}
                                    initial={{ opacity: 0, x: 50 }}
                                    animate={inView ? { opacity: 1, x: 0 } : {}}
                                    transition={{ delay: 0.3 + i * 0.1, duration: 0.4 }}
                                    className="brutal-box p-6"
                                >
                                    <h3 className="font-mono font-bold uppercase tracking-widest mb-4 pb-2 inline-block"
                                        style={{ borderBottom: '2px solid var(--color-steel-400)', color: 'var(--color-steel-700)' }}>
                                        {skill.category}
                                    </h3>
                                    <div className="flex flex-wrap gap-2">
                                        {skill.items.map((item) => (
                                            <span key={item}
                                                className="px-3 py-1.5 text-sm font-bold cursor-default transition-colors"
                                                style={{ border: '2px solid var(--color-steel-800)', color: 'var(--color-steel-950)' }}
                                                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--color-steel-500)'; e.currentTarget.style.color = '#fff'; }}
                                                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = 'var(--color-steel-950)'; }}
                                            >
                                                {item}
                                            </span>
                                        ))}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
