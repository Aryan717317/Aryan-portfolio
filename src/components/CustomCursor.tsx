'use client';

import { useEffect, useRef, useCallback } from 'react';

/**
 * Custom cursor: small center dot + outer ring.
 * Over clickable elements the ring expands, dot scales down, and the ring
 * morphs to a rounded square. Pure DOM + rAF for 60 fps.
 */
export default function CustomCursor() {
    const dotRef = useRef<HTMLDivElement>(null);
    const ringRef = useRef<HTMLDivElement>(null);
    const labelRef = useRef<HTMLDivElement>(null);
    const mouse = useRef({ x: -100, y: -100 });
    const dotPos = useRef({ x: -100, y: -100 });
    const ringPos = useRef({ x: -100, y: -100 });
    const hovering = useRef(false);
    const hidden = useRef(false);
    const currentLabel = useRef('');
    const raf = useRef(0);

    /* ── Animation loop ── */
    const animate = useCallback(() => {
        // Dot follows mouse tightly
        dotPos.current.x += (mouse.current.x - dotPos.current.x) * 0.35;
        dotPos.current.y += (mouse.current.y - dotPos.current.y) * 0.35;

        // Ring lags behind slightly
        ringPos.current.x += (mouse.current.x - ringPos.current.x) * 0.15;
        ringPos.current.y += (mouse.current.y - ringPos.current.y) * 0.15;

        if (dotRef.current) {
            const dotScale = hidden.current ? 0 : hovering.current ? 0.5 : 1;
            dotRef.current.style.transform =
                `translate(${dotPos.current.x}px, ${dotPos.current.y}px) translate(-50%, -50%) scale(${dotScale})`;
        }

        if (ringRef.current) {
            const ringScale = hidden.current ? 0 : hovering.current ? 1.8 : 1;
            const borderRadius = hovering.current ? '12px' : '50%';
            ringRef.current.style.transform =
                `translate(${ringPos.current.x}px, ${ringPos.current.y}px) translate(-50%, -50%) scale(${ringScale})`;
            ringRef.current.style.borderRadius = borderRadius;
            ringRef.current.style.borderColor = hovering.current
                ? 'var(--color-steel-400)'
                : 'var(--color-steel-500)';
        }

        if (labelRef.current) {
            labelRef.current.style.transform =
                `translate(${ringPos.current.x}px, ${ringPos.current.y}px) translate(-50%, -50%)`;
            labelRef.current.style.opacity = hovering.current && currentLabel.current ? '1' : '0';
        }

        raf.current = requestAnimationFrame(animate);
    }, []);

    useEffect(() => {
        raf.current = requestAnimationFrame(animate);

        const onMouseMove = (e: MouseEvent) => {
            mouse.current.x = e.clientX;
            mouse.current.y = e.clientY;
        };

        const onMouseEnterWindow = () => { hidden.current = false; };
        const onMouseLeaveWindow = () => { hidden.current = true; };

        /* ── Track hover on interactive elements ── */
        const onMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            const interactive = target.closest('a, button, [role="button"], input, textarea, select, [data-cursor-hover]');
            if (interactive) {
                hovering.current = true;
                currentLabel.current = interactive.getAttribute('data-cursor-label') || '';
                if (labelRef.current) labelRef.current.textContent = currentLabel.current;
            }
        };

        const onMouseOut = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            const interactive = target.closest('a, button, [role="button"], input, textarea, select, [data-cursor-hover]');
            if (interactive) {
                hovering.current = false;
                currentLabel.current = '';
                if (labelRef.current) labelRef.current.textContent = '';
            }
        };

        window.addEventListener('mousemove', onMouseMove, { passive: true });
        document.addEventListener('mouseenter', onMouseEnterWindow);
        document.addEventListener('mouseleave', onMouseLeaveWindow);
        document.addEventListener('mouseover', onMouseOver, { passive: true });
        document.addEventListener('mouseout', onMouseOut, { passive: true });

        return () => {
            cancelAnimationFrame(raf.current);
            window.removeEventListener('mousemove', onMouseMove);
            document.removeEventListener('mouseenter', onMouseEnterWindow);
            document.removeEventListener('mouseleave', onMouseLeaveWindow);
            document.removeEventListener('mouseover', onMouseOver);
            document.removeEventListener('mouseout', onMouseOut);
        };
    }, [animate]);

    /* Don't render on touch devices */
    if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
        return null;
    }

    return (
        <>
            {/* Dot */}
            <div
                ref={dotRef}
                className="fixed top-0 left-0 z-[9999] pointer-events-none"
                style={{
                    width: 8,
                    height: 8,
                    backgroundColor: 'var(--color-steel-300)',
                    borderRadius: '50%',
                    transition: 'background-color 0.2s, width 0.2s, height 0.2s',
                    willChange: 'transform',
                    mixBlendMode: 'difference',
                }}
            />

            {/* Ring */}
            <div
                ref={ringRef}
                className="fixed top-0 left-0 z-[9998] pointer-events-none"
                style={{
                    width: 36,
                    height: 36,
                    border: '2px solid var(--color-steel-500)',
                    borderRadius: '50%',
                    transition: 'border-color 0.25s, border-radius 0.3s ease, transform 0.08s linear',
                    willChange: 'transform, border-radius',
                }}
            />

            {/* Optional label (appears on elements with data-cursor-label) */}
            <div
                ref={labelRef}
                className="fixed top-0 left-0 z-[9999] pointer-events-none font-mono text-[10px] font-bold uppercase tracking-widest"
                style={{
                    color: 'var(--color-steel-400)',
                    opacity: 0,
                    transition: 'opacity 0.2s',
                    willChange: 'transform',
                    marginTop: 40,
                }}
            />
        </>
    );
}
