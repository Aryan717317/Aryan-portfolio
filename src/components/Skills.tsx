'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const SKILLS = [
    {
        name: 'Python',
        desc: 'Primary language for AI/ML pipelines, data processing, and backend APIs.',
        color: '#3776AB',
        icon: (
            <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
                <path d="M23.87 4C13.22 4 14 8.33 14 8.33l.02 4.49h10.1v1.35H9.73S4 13.37 4 24.05s5 10.3 5 10.3h2.98v-4.96S11.7 24 17.22 24h9.5s5.16.08 5.16-4.99V10.2S32.61 4 23.87 4zM18.1 7.53a1.67 1.67 0 110 3.34 1.67 1.67 0 010-3.34z" fill="#3776AB" />
                <path d="M24.13 44c10.65 0 9.87-4.33 9.87-4.33l-.02-4.49h-10.1v-1.35h14.39S44 34.63 44 23.95s-5-10.3-5-10.3h-2.98v4.96s.28 5.39-5.24 5.39h-9.5s-5.16-.08-5.16 4.99v8.82S15.39 44 24.13 44zm5.77-3.53a1.67 1.67 0 110-3.34 1.67 1.67 0 010 3.34z" fill="#FFD43B" />
            </svg>
        ),
    },
    {
        name: 'TensorFlow',
        desc: 'Deep learning framework for building and training neural networks at scale.',
        color: '#FF6F00',
        icon: (
            <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
                <path d="M24 4L6 14v20l8 4.6V23.4l10-5.8 10 5.8v15.2l-6-3.5V28l-4 2.3v9.1L18 36v6.6L24 46l18-10V16L24 4z" fill="#FF6F00" />
                <path d="M30 23.4v15.2l-6-3.5V28l-4 2.3v9.1l10 5.6 8-4.6V20.4l-8 3z" fill="#FF6F00" opacity="0.7" />
            </svg>
        ),
    },
    {
        name: 'PyTorch',
        desc: 'Dynamic computation graphs for rapid prototyping and research experimentation.',
        color: '#EE4C2C',
        icon: (
            <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
                <path d="M24 4l-12 8v6l12-8 12 8v16l-12 8-12-8v-6l12 8 12-8V16L24 8 12 16v16l12 8" stroke="#EE4C2C" strokeWidth="3" fill="none" />
                <circle cx="30" cy="12" r="2.5" fill="#EE4C2C" />
            </svg>
        ),
    },
    {
        name: 'React',
        desc: 'Component-driven UI development for interactive, responsive web applications.',
        color: '#61DAFB',
        icon: (
            <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
                <circle cx="24" cy="24" r="4" fill="#61DAFB" />
                <ellipse cx="24" cy="24" rx="20" ry="8" stroke="#61DAFB" strokeWidth="2" fill="none" />
                <ellipse cx="24" cy="24" rx="20" ry="8" stroke="#61DAFB" strokeWidth="2" fill="none" transform="rotate(60 24 24)" />
                <ellipse cx="24" cy="24" rx="20" ry="8" stroke="#61DAFB" strokeWidth="2" fill="none" transform="rotate(120 24 24)" />
            </svg>
        ),
    },
    {
        name: 'AWS Cloud',
        desc: 'EC2, S3, Lambda & SageMaker for deploying scalable ML infrastructure.',
        color: '#FF9900',
        icon: (
            <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
                <path d="M14 28c0 3 2.5 5 6 5.5-.5.8-1 2-1 3.5h-4c-1 0-2-.5-2.5-1.5-.7-1.2-1.5-2-2.5-2.2v-.6c1.5 0 3 1.3 3.7 2.8.3.6.7.8 1.3.8H19c0-1.5.5-2.5 1-3" stroke="#FF9900" strokeWidth="2" />
                <path d="M8 22s0-12 16-12 16 12 16 12" stroke="#FF9900" strokeWidth="3" strokeLinecap="round" fill="none" />
                <path d="M12 26s0-8 12-8 12 8 12 8" stroke="#FF9900" strokeWidth="2" strokeLinecap="round" fill="none" />
                <path d="M4 32l6-3 6 3 6-3 6 3 6-3 6 3 6-3" stroke="#FF9900" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            </svg>
        ),
    },
    {
        name: 'Docker',
        desc: 'Containerization for reproducible ML environments and microservice deployment.',
        color: '#2496ED',
        icon: (
            <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
                <rect x="18" y="12" width="5" height="5" rx="0.5" stroke="#2496ED" strokeWidth="1.5" />
                <rect x="24" y="12" width="5" height="5" rx="0.5" stroke="#2496ED" strokeWidth="1.5" />
                <rect x="12" y="18" width="5" height="5" rx="0.5" stroke="#2496ED" strokeWidth="1.5" />
                <rect x="18" y="18" width="5" height="5" rx="0.5" stroke="#2496ED" strokeWidth="1.5" />
                <rect x="24" y="18" width="5" height="5" rx="0.5" stroke="#2496ED" strokeWidth="1.5" />
                <rect x="12" y="24" width="5" height="5" rx="0.5" stroke="#2496ED" strokeWidth="1.5" />
                <rect x="18" y="24" width="5" height="5" rx="0.5" stroke="#2496ED" strokeWidth="1.5" />
                <rect x="24" y="24" width="5" height="5" rx="0.5" stroke="#2496ED" strokeWidth="1.5" />
                <rect x="30" y="18" width="5" height="5" rx="0.5" stroke="#2496ED" strokeWidth="1.5" />
                <path d="M6 26c0 0 2-10 18-10s14 4 16 6c0 0-3-2-6-2-1 0-2.5.3-3 1 0 0 .5-2-4-3" stroke="#2496ED" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                <path d="M40 22c2 1 4 4 4 7s-2 6-6 8c-4 3-12 4-18 3S6 36 4 32" stroke="#2496ED" strokeWidth="2" strokeLinecap="round" fill="none" />
            </svg>
        ),
    },
    {
        name: 'OpenCV',
        desc: 'Computer vision library for image processing, object detection, and video analysis.',
        color: '#5C3EE8',
        icon: (
            <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
                <circle cx="16" cy="30" r="8" stroke="#FF0000" strokeWidth="3" fill="none" />
                <circle cx="32" cy="30" r="8" stroke="#00AA00" strokeWidth="3" fill="none" />
                <circle cx="24" cy="16" r="8" stroke="#0000FF" strokeWidth="3" fill="none" />
            </svg>
        ),
    },
    {
        name: 'Next.js',
        desc: 'Full-stack React framework for server-side rendering and static generation.',
        color: '#000000',
        icon: (
            <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
                <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="2" />
                <path d="M18 32V16l16 20" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M32 16v10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
        ),
    },
    {
        name: 'Git & GitHub',
        desc: 'Version control, CI/CD workflows, and open-source collaboration at scale.',
        color: '#F05032',
        icon: (
            <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
                <path d="M44.3 22.3L25.7 3.7a2.4 2.4 0 00-3.4 0L18 8l4.3 4.3a2.8 2.8 0 013.6 3.6l4.1 4.1a2.85 2.85 0 11-1.7 1.6l-3.8-3.8v10.1a2.85 2.85 0 11-2.3-.1v-10.2a2.85 2.85 0 01-1.5-3.7L16.4 10 3.7 22.6a2.4 2.4 0 000 3.4l18.6 18.6a2.4 2.4 0 003.4 0L44.3 25.7a2.4 2.4 0 000-3.4z" fill="#F05032" />
            </svg>
        ),
    },
];

export default function Skills() {
    const ref = useRef<HTMLElement>(null);
    const inView = useInView(ref, { once: true, margin: '-80px' });

    return (
        <section ref={ref} className="py-24 px-6 md:px-10 bg-white"
            style={{ borderTop: '3px solid var(--color-steel-950)' }}>
            <div className="max-w-[1200px] mx-auto">

                {/* Header */}
                <div className="text-center mb-16">
                    <span className="px-4 py-1.5 font-mono text-sm font-bold uppercase tracking-widest inline-block mb-6"
                        style={{ background: 'var(--color-steel-500)', color: '#fff', border: '2px solid var(--color-steel-950)' }}>
                        Tech Arsenal
                    </span>
                    <h2 className="text-h1 uppercase" style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', color: 'var(--color-steel-950)' }}>
                        Built With
                    </h2>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0"
                    style={{ border: '3px solid var(--color-steel-950)' }}>
                    {SKILLS.map((skill, i) => (
                        <motion.div
                            key={skill.name}
                            initial={{ opacity: 0, y: 30 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: i * 0.06, duration: 0.4 }}
                            className="p-8 flex flex-col gap-4 transition-colors duration-200 cursor-default group"
                            style={{
                                borderRight: (i + 1) % 3 !== 0 ? '3px solid var(--color-steel-950)' : 'none',
                                borderBottom: i < SKILLS.length - 3 ? '3px solid var(--color-steel-950)' : 'none',
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = 'var(--color-steel-50)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = 'transparent';
                            }}
                        >
                            {/* Icon */}
                            <div className="w-14 h-14 flex items-center justify-center"
                                style={{ border: '2px solid var(--color-steel-300)', color: skill.color }}>
                                {skill.icon}
                            </div>

                            {/* Name */}
                            <h3 className="font-mono text-lg font-bold uppercase tracking-wider"
                                style={{ color: 'var(--color-steel-950)' }}>
                                {skill.name}
                            </h3>

                            {/* Description */}
                            <p className="font-body text-sm leading-relaxed"
                                style={{ color: 'var(--color-steel-600)' }}>
                                {skill.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
