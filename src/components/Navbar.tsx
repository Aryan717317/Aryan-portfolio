'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Open Source', href: '#contributions' },
    { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);

    const scrollTo = (href: string) => {
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
        setMobileOpen(false);
    };

    return (
        <>
            <nav className="fixed top-0 left-0 right-0 z-50"
                style={{
                    background: 'rgba(22, 39, 54, 0.65)',
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                }}>
                <div className="w-full max-w-[1400px] mx-auto px-6 py-4 flex items-center justify-between">

                    {/* Logo */}
                    <a href="#home" onClick={(e) => { e.preventDefault(); scrollTo('#home'); }}
                        className="text-3xl font-black tracking-tighter uppercase italic px-2 transition-colors"
                        style={{ color: 'var(--color-steel-50)' }}>
                        AB<span style={{ color: 'var(--color-steel-400)' }}>.</span>
                    </a>

                    {/* Desktop Nav */}
                    <ul className="hidden md:flex items-center gap-8">
                        {NAV_LINKS.map((link) => (
                            <li key={link.name}>
                                <a href={link.href}
                                    onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                                    className="nav-link text-base md:text-lg font-semibold transition-colors"
                                    style={{ color: 'var(--color-steel-300)' }}
                                    onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-steel-50)'}
                                    onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-steel-300)'}
                                >
                                    {link.name}
                                </a>
                            </li>
                        ))}
                    </ul>

                    {/* Resume */}
                    <div className="flex items-center gap-4">
                        <a href="/Aryanbkumar_Resume.pdf" target="_blank"
                            className="hidden md:inline-flex brutal-btn-accent text-base py-2.5 px-6 font-bold">
                            Resume
                        </a>

                        {/* Hamburger */}
                        <button onClick={() => setMobileOpen(!mobileOpen)}
                            className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 transition-colors"
                            style={{ border: '3px solid var(--color-steel-400)', background: 'transparent' }}>
                            <span className={`w-6 h-[3px] transition-all ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`}
                                style={{ backgroundColor: 'var(--color-steel-300)' }} />
                            <span className={`w-6 h-[3px] transition-all ${mobileOpen ? 'opacity-0' : ''}`}
                                style={{ backgroundColor: 'var(--color-steel-300)' }} />
                            <span className={`w-6 h-[3px] transition-all ${mobileOpen ? '-rotate-45 -translate-y-2.5' : ''}`}
                                style={{ backgroundColor: 'var(--color-steel-300)' }} />
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile overlay */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'tween', duration: 0.3 }}
                        className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8"
                        style={{ background: 'var(--color-steel-950)', borderLeft: '3px solid var(--color-steel-700)' }}
                    >
                        {NAV_LINKS.map((link) => (
                            <a key={link.name} href={link.href}
                                onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                                className="text-4xl font-black uppercase tracking-tighter px-4 py-2 transition-colors"
                                style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-steel-200)' }}
                                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--color-steel-500)'; e.currentTarget.style.color = '#fff'; }}
                                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = 'var(--color-steel-200)'; }}
                            >
                                {link.name}
                            </a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
