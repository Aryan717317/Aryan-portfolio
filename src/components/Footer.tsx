export default function Footer() {
    return (
        <footer className="py-8" style={{ borderTop: '3px solid var(--color-steel-800)', background: 'var(--color-steel-950)', color: 'var(--color-steel-400)' }}>
            <div className="max-w-[1400px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="font-heading font-black text-2xl uppercase" style={{ color: 'var(--color-steel-200)' }}>
                    Aryan.
                </div>
                <p className="font-mono text-xs uppercase tracking-widest">
                    © 2026 / Made with Brutalism
                </p>
            </div>
        </footer>
    );
}
