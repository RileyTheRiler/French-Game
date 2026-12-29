import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../ui/Button';
import LanguageSwitcher from '../LanguageSwitcher';

export const GameLayout = ({
    title,
    subtitle,
    onBack,
    children,
    headerRight
}) => {
    const reduceMotion = useReducedMotion();
    return (
        <div className="collection-page min-h-screen flex flex-col p-4 md:p-8 max-w-7xl mx-auto w-full">
            {/* Header */}
            <motion.header
                initial={reduceMotion ? false : { y: -8 }}
                animate={{ y: 0 }}
                className="flex flex-wrap items-center justify-between gap-y-3 mb-5 sm:mb-8"
                role="banner"
            >
                <div className="flex items-center gap-2 sm:gap-4 min-w-0">
                    {onBack && (
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={onBack}
                            className="rounded-full p-2 h-10 w-10 shrink-0"
                            aria-label="Go back to previous page"
                        >
                            <ArrowLeft size={20} aria-hidden="true" />
                        </Button>
                    )}
                    <div className="min-w-0 [overflow-wrap:anywhere]">
                        <h1 className="text-xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-pink-400">
                            {title}
                        </h1>
                        {subtitle && <p className="text-slate-400 text-sm hidden md:block">{subtitle}</p>}
                    </div>
                </div>

                <nav className="contents sm:flex flex-wrap items-center gap-2 sm:gap-4 ml-auto" aria-label="Page actions">
                    {/* Always show Language Switcher */}
                    <LanguageSwitcher />
                    {headerRight}
                </nav>
            </motion.header>

            {/* Main Content Area */}
            <main id="main-content" className="flex-1 relative" role="main" tabIndex={-1}>
                {children}
            </main>
        </div>
    );
};
