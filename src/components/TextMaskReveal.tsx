'use client';

import { useRef, useCallback, useEffect } from 'react';

interface TextMaskRevealProps {
    /** Default (bottom) layer content */
    children: React.ReactNode;
    /** Content shown inside the mask circle on hover */
    revealContent: React.ReactNode;
    /** Mask circle radius in px */
    maskSize?: number;
    /** Background color of the mask circle */
    maskColor?: string;
    className?: string;
}

/**
 * minhpham.design-style cursor mask reveal.
 *
 * Two layers of content sit on top of each other. A large colored circle
 * follows the cursor and clips the top (reveal) layer, so hovering shows
 * alternate text through the circle.  A small dot trails the cursor.
 *
 * Uses raw DOM + rAF for 60 fps performance (no React re-renders).
 */
export default function TextMaskReveal({
    children,
    revealContent,
    maskSize = 300,
    maskColor = 'var(--color-steel-500)',
    className = '',
}: TextMaskRevealProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const revealRef = useRef<HTMLDivElement>(null);
    const dotRef = useRef<HTMLDivElement>(null);
    const mouse = useRef({ x: -500, y: -500 });
    const smooth = useRef({ x: -500, y: -500 });
    const raf = useRef<number>(0);
    const hovered = useRef(false);
    const currentSize = useRef(0);
    const firstMove = useRef(true);

    /* ── animation loop ── */
    const animate = useCallback(() => {
        // Lerp position
        smooth.current.x += (mouse.current.x - smooth.current.x) * 0.25;
        smooth.current.y += (mouse.current.y - smooth.current.y) * 0.25;

        // Lerp mask size
        const target = hovered.current ? maskSize : 0;
        currentSize.current += (target - currentSize.current) * 0.25;

        const x = smooth.current.x;
        const y = smooth.current.y;
        const r = currentSize.current;

        if (revealRef.current) {
            revealRef.current.style.clipPath = `circle(${r}px at ${x}px ${y}px)`;
        }
        if (dotRef.current) {
            dotRef.current.style.transform = `translate(${x - 6}px, ${y - 6}px) scale(${hovered.current ? 1 : 0})`;
        }

        raf.current = requestAnimationFrame(animate);
    }, [maskSize]);

    useEffect(() => {
        raf.current = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(raf.current);
    }, [animate]);

    /* ── handlers ── */
    const handleMouseMove = useCallback((e: React.MouseEvent) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        mouse.current.x = x;
        mouse.current.y = y;

        // On first move, snap instantly (no lerp from -500,-500)
        if (firstMove.current) {
            smooth.current.x = x;
            smooth.current.y = y;
            firstMove.current = false;
        }
    }, []);

    const handleMouseEnter = useCallback(() => { hovered.current = true; }, []);
    const handleMouseLeave = useCallback(() => { hovered.current = false; }, []);

    return (
        <div
            ref={containerRef}
            className={`relative overflow-hidden cursor-none ${className}`}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            {/* ── Default layer (always visible) ── */}
            <div className="relative z-10 pointer-events-none select-none">
                {children}
            </div>

            {/* ── Reveal layer (clipped by cursor circle) ── */}
            <div
                ref={revealRef}
                className="absolute inset-0 z-20 pointer-events-none select-none"
                style={{ clipPath: 'circle(0px at -500px -500px)', backgroundColor: maskColor }}
            >
                {revealContent}
            </div>

            {/* ── Cursor dot ── */}
            <div
                ref={dotRef}
                className="absolute top-0 left-0 z-30 pointer-events-none rounded-full"
                style={{
                    width: 12,
                    height: 12,
                    backgroundColor: maskColor,
                    transform: 'translate(-500px, -500px) scale(0)',
                    transition: 'transform 0.15s ease-out',
                    willChange: 'transform',
                }}
            />
        </div>
    );
}
