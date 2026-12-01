"use client"

import Link from 'next/link';
import { sneaker } from '@lucide/lab';
import { Icon, Menu, X, Moon, Sun } from 'lucide-react';
import { useState } from 'react';
import Container from './Container';
import { useTheme } from './ThemeProvider';
import { useLang } from './LanguageProvider';
import { useTranslation } from '@/app/lib/translations';

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const { theme, toggleTheme } = useTheme();
    const { lang, toggleLang } = useLang();
    const tr = useTranslation(lang);

    const navLinks = [
        { label: tr.nav.heartRate, href: '/tepove-zony' },
        { label: tr.nav.equipment, href: '/vybaveni' },
        { label: tr.nav.contact, href: '/kontakt' },
    ];

    return (
        <header className="w-full bg-foreground border-b border-black/5 dark:border-white/5 sticky top-0 z-50 backdrop-blur-sm">
            <Container>
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2">
                        <Icon iconNode={sneaker} className="w-9 h-9 text-blue" strokeWidth={2} />
                        <span className="text-xl font-bold text-black tracking-tight">Runiq</span>
                    </Link>

                    {/* Desktop nav */}
                    <nav className="flex items-center gap-8 max-md:hidden">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="relative text-black font-medium pb-1 group transition-colors hover:text-blue"
                            >
                                {link.label}
                                <span className="absolute left-0 bottom-0 w-full h-0.5 bg-blue transition-transform duration-300 origin-left scale-x-0 group-hover:scale-x-100" />
                            </Link>
                        ))}
                    </nav>

                    <div className="flex items-center gap-2">
                        {/* Language toggle */}
                        <button
                            onClick={toggleLang}
                            aria-label={lang === 'cs' ? tr.header.toEnglish : tr.header.toCzech}
                            title={lang === 'cs' ? tr.header.toEnglish : tr.header.toCzech}
                            className="flex items-center justify-center w-10 h-10 rounded-xl cursor-pointer select-none active:scale-95 transition-transform"
                        >
                            <span className="text-base font-semibold text-gray dark:text-black">
                                {lang === 'cs' ? 'EN' : 'CZ'}
                            </span>
                        </button>

                        {/* Dark mode toggle */}
                        <button
                            onClick={toggleTheme}
                            aria-label={theme === 'dark' ? tr.header.toLight : tr.header.toDark}
                            className="flex items-center justify-center w-10 h-10 rounded-xl text-black cursor-pointer active:scale-95 transition-transform"
                        >
                            {theme === 'dark' ? (
                                <Sun className="w-7 h-7 text-blue" strokeWidth={2} />
                            ) : (
                                <Moon className="w-7 h-7 text-black" strokeWidth={2} />
                            )}
                        </button>

                        {/* Mobile hamburger */}
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="hidden max-md:flex items-center justify-center w-10 h-10 rounded-xl cursor-pointer text-black active:scale-95 transition-transform"
                            aria-label={tr.header.toggleMenu}
                        >
                            {isOpen ? (
                                <X className="w-7 h-7" />
                            ) : (
                                <Menu className="w-7 h-7" />
                            )}
                        </button>
                    </div>
                </div>

                {/* Mobile menu */}
                {isOpen && (
                    <div className="hidden max-md:block absolute right-4 top-16 bg-foreground border border-black/8 dark:border-white/8 rounded-xl shadow-xl z-50 min-w-35 overflow-hidden mt-2">
                        <nav className="flex flex-col p-2">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="px-4 py-2 text-sm text-black font-medium hover:bg-black/5 dark:hover:bg-white/5 hover:text-blue transition-colors rounded-lg"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </nav>
                    </div>
                )}
            </Container>
        </header>
    );
}