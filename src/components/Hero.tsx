'use client';

import { motion } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import TextMaskReveal from './TextMaskReveal';

/* ── Terminal typing data ── */
const TERMINAL_LINES: { prefix: string; cmd: string; delay: number; color?: string }[] = [
    { prefix: '❯', cmd: 'neofetch --aryan', delay: 300 },
    { prefix: ' ', cmd: '', delay: 100 },
    { prefix: ' ', cmd: '┌──────────────────────────────────────┐', delay: 80, color: 'var(--color-steel-600)' },
    { prefix: ' ', cmd: '│  ARYAN B. KUMAR                      │', delay: 80, color: 'var(--color-steel-200)' },
    { prefix: ' ', cmd: '│  AI & Machine Learning Engineer       │', delay: 80, color: 'var(--color-steel-400)' },
    { prefix: ' ', cmd: '└──────────────────────────────────────┘', delay: 80, color: 'var(--color-steel-600)' },
    { prefix: ' ', cmd: '', delay: 100 },
    { prefix: ' ', cmd: 'OS       → Windows 11 Pro', delay: 60, color: 'var(--color-steel-400)' },
    { prefix: ' ', cmd: 'Editor   → VS Code + Copilot', delay: 60, color: 'var(--color-steel-400)' },
    { prefix: ' ', cmd: 'Shell    → PowerShell 7', delay: 60, color: 'var(--color-steel-400)' },
    { prefix: ' ', cmd: 'Lang     → Python, TypeScript, C++', delay: 60, color: 'var(--color-steel-400)' },
    { prefix: ' ', cmd: '', delay: 100 },
    { prefix: '❯', cmd: 'cat about.md', delay: 400 },
    { prefix: ' ', cmd: '📍 India', delay: 80, color: 'var(--color-steel-400)' },
    { prefix: ' ', cmd: '🎓 B.Tech CSE (AI & ML)', delay: 80, color: 'var(--color-steel-400)' },
    { prefix: ' ', cmd: '🔬 Research: Computer Vision & NLP', delay: 80, color: 'var(--color-steel-400)' },
    { prefix: ' ', cmd: '🚀 Building AI-powered products', delay: 80, color: 'var(--color-steel-400)' },
    { prefix: ' ', cmd: '', delay: 100 },
    { prefix: '❯', cmd: 'gh stats --short', delay: 400 },
    { prefix: ' ', cmd: '★ 10+ repos  ⑂ 6+ contribs  ▲ 200+ commits', delay: 100, color: 'var(--color-steel-300)' },
    { prefix: ' ', cmd: '', delay: 80 },
    { prefix: '❯', cmd: '', delay: 0 },
];

function HeroTerminal() {
    const [visibleLines, setVisibleLines] = useState(0);
    const timeoutsRef = useRef<NodeJS.Timeout[]>([]);

    useEffect(() => {
        let totalDelay = 1400;
        TERMINAL_LINES.forEach((line, i) => {
            totalDelay += line.delay;
            const t = setTimeout(() => setVisibleLines(i + 1), totalDelay);
            timeoutsRef.current.push(t);
            totalDelay += 50;
        });
        return () => timeoutsRef.current.forEach(clearTimeout);
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-12 right-6 md:right-10 z-[50] w-[400px] md:w-[460px] hidden lg:block pointer-events-none"
        >
            {/* Shadow */}
            <div className="absolute inset-0 translate-x-2 translate-y-2"
                style={{ background: 'var(--color-steel-800)', border: '2px solid var(--color-steel-700)' }} />

            {/* Terminal window */}
            <div className="relative" style={{ border: '2px solid var(--color-steel-600)', background: 'var(--color-steel-950)' }}>
                {/* Title bar */}
                <div className="flex items-center justify-between px-4 py-2.5 font-mono text-[11px] uppercase tracking-widest"
                    style={{ borderBottom: '2px solid var(--color-steel-800)' }}>
                    <div className="flex items-center gap-3">
                        <div className="flex gap-2">
                            <span className="w-3 h-3 rounded-full" style={{ background: '#FF5F57' }} />
                            <span className="w-3 h-3 rounded-full" style={{ background: '#FEBC2E' }} />
                            <span className="w-3 h-3 rounded-full" style={{ background: '#28C840' }} />
                        </div>
                        <span style={{ color: 'var(--color-steel-300)' }}>aryan@portfolio</span>
                    </div>
                    <span style={{ color: 'var(--color-steel-600)' }}>zsh</span>
                </div>

                {/* Terminal body */}
                <div className="px-4 py-3 overflow-hidden" style={{ maxHeight: 400 }}>
                    <div className="space-y-0.5">
                        {TERMINAL_LINES.map((line, i) => (
                            <div
                                key={i}
                                className="font-mono text-[11px] md:text-xs flex gap-0 leading-relaxed"
                                style={{
                                    opacity: i < visibleLines ? 1 : 0,
                                    transform: i < visibleLines ? 'translateY(0)' : 'translateY(4px)',
                                    transition: 'opacity 0.2s ease, transform 0.2s ease',
                                    minHeight: line.cmd === '' ? 10 : undefined,
                                }}
                            >
                                <span style={{
                                    color: line.prefix === '❯'
                                        ? 'var(--color-steel-500)'
                                        : 'transparent',
                                    flexShrink: 0,
                                    width: 18,
                                }}>
                                    {line.prefix}
                                </span>
                                <span style={{
                                    color: line.color || (line.prefix === '❯'
                                        ? 'var(--color-steel-200)'
                                        : 'var(--color-steel-400)'),
                                    whiteSpace: 'pre',
                                }}>
                                    {line.cmd}
                                    {i === TERMINAL_LINES.length - 1 && i < visibleLines && (
                                        <span className="inline-block w-2 h-3.5 ml-0.5 animate-pulse"
                                            style={{ background: 'var(--color-steel-400)', verticalAlign: 'text-bottom' }} />
                                    )}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Status bar */}
                <div className="flex items-center justify-between px-4 py-1.5 font-mono text-[10px] uppercase tracking-widest"
                    style={{ borderTop: '2px solid var(--color-steel-800)', color: 'var(--color-steel-600)' }}>
                    <span>utf-8</span>
                    <span>ln {Math.min(visibleLines, TERMINAL_LINES.length)}/{TERMINAL_LINES.length}</span>
                    <span>zsh 5.9</span>
                </div>
            </div>
        </motion.div>
    );
}

/* ── Stats bar ── */
function StatsBar() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="absolute bottom-16 left-6 md:left-10 z-[50] hidden lg:flex flex-col gap-6 pointer-events-none"
        >
            {[
                { label: 'Projects', value: '10+' },
                { label: 'Tech Stack', value: '15+' },
                { label: 'Open Source', value: '6+' },
            ].map((stat, i) => (
                <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.4 + i * 0.15, duration: 0.5 }}
                    className="flex flex-col"
                >
                    <span className="font-heading text-3xl font-black" style={{ color: '#fff' }}>
                        {stat.value}
                    </span>
                    <span className="font-mono text-xs uppercase tracking-widest" style={{ color: 'var(--color-steel-200)' }}>
                        {stat.label}
                    </span>
                </motion.div>
            ))}
        </motion.div>
    );
}

/* ── Main Hero ── */
export default function Hero() {
    const lineStyle = 'font-heading font-black uppercase leading-[0.95] tracking-tight text-center';
    const heroFontSize = { fontSize: 'clamp(3.5rem, 10vw, 9rem)' };

    return (
        <section id="home" className="relative overflow-hidden"
            style={{ background: 'var(--color-steel-900)' }}>

            <TextMaskReveal
                maskSize={320}
                maskColor="var(--color-steel-500)"
                className="min-h-screen flex items-center justify-center"
                revealContent={
                    <div className="min-h-screen flex flex-col items-center justify-center px-6"
                        style={{ background: 'var(--color-steel-500)' }}>
                        <p className="font-mono text-2xl font-bold uppercase tracking-[0.3em] mb-8"
                            style={{ color: 'var(--color-steel-950)' }}>
                            Aryan B. Kumar
                        </p>
                        <div className="flex flex-col items-center gap-1">
                            <h1 className={lineStyle} style={{ ...heroFontSize, color: 'var(--color-steel-100)' }}>I Turn</h1>
                            <h1 className={lineStyle} style={{ ...heroFontSize, color: 'var(--color-steel-950)' }}>Data</h1>
                            <h1 className={lineStyle} style={{ ...heroFontSize, color: 'var(--color-steel-950)' }}>Into</h1>
                            <h1 className={lineStyle} style={{ ...heroFontSize, color: 'var(--color-steel-100)' }}>Intelligence.</h1>
                        </div>
                    </div>
                }
            >
                <div className="min-h-screen flex flex-col items-center justify-center px-6"
                    style={{ background: 'var(--color-steel-900)' }}>
                    <motion.p
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                        className="font-mono text-2xl font-bold uppercase tracking-[0.3em] mb-8"
                        style={{ color: 'var(--color-steel-400)' }}
                    >
                        Aryan B. Kumar
                    </motion.p>
                    <div className="flex flex-col items-center gap-1">
                        {[
                            { text: 'I Make', color: 'var(--color-steel-200)' },
                            { text: 'Machines', color: 'var(--color-steel-500)' },
                            { text: 'Think.', color: 'var(--color-steel-500)' },
                        ].map((line, i) => (
                            <motion.h1
                                key={i}
                                initial={{ opacity: 0, y: 60 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 + i * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                                className={lineStyle}
                                style={{ ...heroFontSize, color: line.color }}
                            >
                                {line.text}
                            </motion.h1>
                        ))}
                    </div>
                </div>
            </TextMaskReveal>

            {/* Floating terminal console — bottom right */}
            <HeroTerminal />

            {/* Stats — bottom left */}
            <StatsBar />

            {/* Scroll indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-30 pointer-events-none">
                <span className="font-mono text-xs font-bold uppercase tracking-widest"
                    style={{ color: 'var(--color-steel-600)' }}>Scroll</span>
                <div className="w-[3px] h-10 animate-bounce"
                    style={{ backgroundColor: 'var(--color-steel-600)' }} />
            </div>
        </section>
    );
}
