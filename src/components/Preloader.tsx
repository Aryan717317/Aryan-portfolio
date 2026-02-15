'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

export default function Preloader({ onComplete }: { onComplete: () => void }) {
    const [isExiting, setIsExiting] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const pathRefs = useRef<(SVGPathElement | null)[]>([]);
    const barRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const paths = pathRefs.current.filter(Boolean) as SVGPathElement[];

        paths.forEach((path) => {
            const len = path.getTotalLength();
            gsap.set(path, { strokeDasharray: len, strokeDashoffset: len, opacity: 1 });
        });

        const tl = gsap.timeline({
            onComplete: () => {
                gsap.delayedCall(0.5, () => {
                    setIsExiting(true);
                    gsap.delayedCall(0.8, onComplete);
                });
            },
        });

        if (barRef.current) {
            tl.to(barRef.current, { width: '100%', duration: 2.2, ease: 'power2.inOut' }, 0);
        }

        let offset = 0;
        paths.forEach((path) => {
            const len = path.getTotalLength();
            const dur = Math.max(0.18, len / 280);
            tl.to(path, { strokeDashoffset: 0, duration: dur, ease: 'power2.inOut' }, offset);
            offset += dur * 0.55;
        });

        return () => { tl.kill(); };
    }, [onComplete]);

    return (
        <div
            ref={containerRef}
            className={`fixed inset-0 z-[9999] flex items-center justify-center transition-transform duration-700 ease-[cubic-bezier(0.87,0,0.13,1)] ${isExiting ? '-translate-y-full' : 'translate-y-0'}`}
            style={{ background: 'var(--color-steel-950)' }}
        >
            <div className="relative flex flex-col items-center gap-10">
                <svg viewBox="0 0 600 140" className="w-[85vw] max-w-[700px] h-auto"
                    xmlns="http://www.w3.org/2000/svg" fill="none" preserveAspectRatio="xMidYMid meet">

                    {/* h */}
                    <path ref={(el) => { pathRefs.current[0] = el; }} opacity="0"
                        d="M 20 20 L 20 110 M 20 60 C 25 40, 50 35, 55 50 C 58 58, 57 75, 57 110"
                        stroke="var(--color-steel-400)" strokeWidth="5" strokeLinecap="square" strokeLinejoin="miter" />
                    {/* e */}
                    <path ref={(el) => { pathRefs.current[1] = el; }} opacity="0"
                        d="M 72 70 L 105 70 C 105 50, 95 42, 87 42 C 76 42, 70 52, 70 65 C 70 85, 80 95, 95 92 C 100 90, 105 85, 107 80"
                        stroke="var(--color-steel-400)" strokeWidth="5" strokeLinecap="square" strokeLinejoin="miter" />
                    {/* l */}
                    <path ref={(el) => { pathRefs.current[2] = el; }} opacity="0"
                        d="M 120 20 L 120 110"
                        stroke="var(--color-steel-300)" strokeWidth="5" strokeLinecap="square" />
                    {/* l */}
                    <path ref={(el) => { pathRefs.current[3] = el; }} opacity="0"
                        d="M 138 20 L 138 110"
                        stroke="var(--color-steel-300)" strokeWidth="5" strokeLinecap="square" />
                    {/* o */}
                    <path ref={(el) => { pathRefs.current[4] = el; }} opacity="0"
                        d="M 170 68 C 170 45, 155 42, 155 65 C 155 90, 170 95, 178 80 C 184 68, 178 42, 168 45"
                        stroke="var(--color-steel-200)" strokeWidth="5" strokeLinecap="square" strokeLinejoin="miter" />
                    {/* w */}
                    <path ref={(el) => { pathRefs.current[5] = el; }} opacity="0"
                        d="M 220 45 L 232 110 L 250 55 L 268 110 L 280 45"
                        stroke="var(--color-steel-400)" strokeWidth="5" strokeLinecap="square" strokeLinejoin="miter" />
                    {/* o */}
                    <path ref={(el) => { pathRefs.current[6] = el; }} opacity="0"
                        d="M 315 68 C 315 45, 300 42, 300 65 C 300 90, 315 95, 323 80 C 329 68, 323 42, 313 45"
                        stroke="var(--color-steel-200)" strokeWidth="5" strokeLinecap="square" strokeLinejoin="miter" />
                    {/* r */}
                    <path ref={(el) => { pathRefs.current[7] = el; }} opacity="0"
                        d="M 340 45 L 340 110 M 340 65 C 345 48, 355 42, 368 45"
                        stroke="var(--color-steel-300)" strokeWidth="5" strokeLinecap="square" strokeLinejoin="miter" />
                    {/* l */}
                    <path ref={(el) => { pathRefs.current[8] = el; }} opacity="0"
                        d="M 380 20 L 380 110"
                        stroke="var(--color-steel-300)" strokeWidth="5" strokeLinecap="square" />
                    {/* d */}
                    <path ref={(el) => { pathRefs.current[9] = el; }} opacity="0"
                        d="M 415 65 C 415 45, 400 42, 398 60 C 396 78, 403 95, 415 90 C 420 87, 418 70, 415 65 M 418 20 L 418 110"
                        stroke="var(--color-steel-400)" strokeWidth="5" strokeLinecap="square" strokeLinejoin="miter" />
                    {/* ! stem */}
                    <path ref={(el) => { pathRefs.current[10] = el; }} opacity="0"
                        d="M 445 30 L 445 85"
                        stroke="var(--color-steel-200)" strokeWidth="5" strokeLinecap="square" />
                    {/* ! dot */}
                    <path ref={(el) => { pathRefs.current[11] = el; }} opacity="0"
                        d="M 445 102 C 447 100, 449 102, 447 104 C 445 106, 443 104, 445 102"
                        stroke="var(--color-steel-200)" strokeWidth="5" strokeLinecap="square" strokeLinejoin="miter" />
                </svg>

                {/* Loading bar */}
                <div className="w-56 h-4 p-[2px]" style={{ border: '2px solid var(--color-steel-600)' }}>
                    <div ref={barRef} className="h-full" style={{ width: '0%', backgroundColor: 'var(--color-steel-400)' }} />
                </div>

                <p className="font-mono text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--color-steel-500)' }}>
                    Initializing Protocol...
                </p>
            </div>
        </div>
    );
}
