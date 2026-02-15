'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface TextRevealProps {
    children: string;
    className?: string;
    delay?: number;
    duration?: number;
    as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span';
    stagger?: number;
    trigger?: boolean;
}

export default function TextReveal({
    children,
    className = '',
    delay = 0,
    duration = 0.8,
    as: Tag = 'span',
    stagger = 0.03,
    trigger = true,
}: TextRevealProps) {
    const containerRef = useRef<HTMLElement>(null);

    useEffect(() => {
        if (!trigger || !containerRef.current) return;

        const spans = containerRef.current.querySelectorAll('.char-mask-inner');

        gsap.fromTo(
            spans,
            { y: '110%', rotate: 5 },
            {
                y: '0%',
                rotate: 0,
                duration,
                stagger,
                delay,
                ease: 'power3.out',
            }
        );
    }, [trigger, delay, duration, stagger]);

    // Split text into words, then characters wrapped in mask spans
    const words = children.split(' ');

    return (
        <Tag ref={containerRef as React.Ref<never>} className={`inline-block ${className}`}>
            {words.map((word, wi) => (
                <span key={wi} className="inline-block whitespace-nowrap">
                    {word.split('').map((char, ci) => (
                        <span key={ci} className="text-mask inline-block overflow-hidden">
                            <span className="char-mask-inner inline-block" style={{ transform: 'translateY(110%)' }}>
                                {char}
                            </span>
                        </span>
                    ))}
                    {wi < words.length - 1 && <span className="inline-block">&nbsp;</span>}
                </span>
            ))}
        </Tag>
    );
}
