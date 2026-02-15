'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export default function Contact() {
    const ref = useRef<HTMLElement>(null);
    const inView = useInView(ref, { once: true });

    return (
        <section ref={ref} id="contact" className="py-32 px-6 flex flex-col items-center text-center"
            style={{ borderTop: '3px solid var(--color-steel-950)', background: 'var(--color-steel-950)', color: 'var(--color-steel-100)' }}>

            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={inView ? { opacity: 1, scale: 1 } : {}}>
                <h2 className="text-h1 leading-[0.8] mb-8" style={{ fontSize: 'clamp(3rem,10vw,8rem)', color: 'var(--color-steel-50)' }}>
                    LET&apos;S<br />BUILD<br /><span style={{ color: 'var(--color-steel-400)' }}>SOMETHING.</span>
                </h2>

                <p className="font-mono text-xl mb-12 max-w-md mx-auto" style={{ color: 'var(--color-steel-300)' }}>
                    Open for internships and collaborations.
                </p>

                <a href="mailto:ar22073yan@gmail.com"
                    className="inline-flex items-center justify-center text-2xl px-10 py-5 font-bold uppercase transition-all duration-200"
                    style={{
                        background: 'var(--color-steel-500)',
                        color: '#fff',
                        border: '3px solid var(--color-steel-300)',
                        boxShadow: '6px 6px 0px 0px var(--color-steel-700)',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.transform = 'translate(2px,2px)'; e.currentTarget.style.boxShadow = '2px 2px 0px 0px var(--color-steel-700)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.transform = 'translate(0,0)'; e.currentTarget.style.boxShadow = '6px 6px 0px 0px var(--color-steel-700)'; }}
                >
                    SAY HELLO
                </a>

                <div className="mt-20 flex gap-8 justify-center">
                    {[
                        { label: 'GitHub', href: 'https://github.com/Aryan717317' },
                        { label: 'LinkedIn', href: 'https://linkedin.com/in/aryan-bharat-kumar' },
                        { label: 'Email', href: 'mailto:ar22073yan@gmail.com' },
                        { label: 'Resume', href: '/Aryanbkumar_Resume.pdf' },
                    ].map((link) => (
                        <a key={link.label} href={link.href} target="_blank"
                            className="font-bold uppercase tracking-widest transition-all"
                            style={{ color: 'var(--color-steel-400)', borderBottom: '2px solid transparent' }}
                            onMouseEnter={(e) => { e.currentTarget.style.borderBottomColor = 'var(--color-steel-400)'; e.currentTarget.style.color = 'var(--color-steel-200)'; }}
                            onMouseLeave={(e) => { e.currentTarget.style.borderBottomColor = 'transparent'; e.currentTarget.style.color = 'var(--color-steel-400)'; }}
                        >
                            {link.label}
                        </a>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
