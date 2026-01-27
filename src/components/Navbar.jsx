import React, { useState, useEffect } from 'react';

export default function Navbar() {
    const [darkMode, setDarkMode] = useState(false);

    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [darkMode]);

    return (
        <nav className="fixed top-0 left-0 right-0 bg-white/90 dark:bg-black/90 backdrop-blur-md border-b border-gray-200 dark:border-red-900/30 z-50 transition-colors duration-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    {/* Logo Section */}
                    <div className="flex items-center gap-8">
                        <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer group">
                            <div className="w-8 h-8 bg-black dark:bg-red-600 rounded-lg flex items-center justify-center transition-transform group-hover:rotate-12">
                                <span className="text-white font-bold text-lg">I</span>
                            </div>
                            <span className="font-black text-xl tracking-tighter text-black dark:text-white uppercase">
                                Ismael <span className="text-red-600">2ºDAW</span>
                            </span>
                        </div>

                        {/* Desktop Menu */}
                        <div className="hidden md:flex space-x-1">
                            {['Dashboard', 'Equipos', 'Proyectos'].map((item) => (
                                <a
                                    key={item}
                                    href="#"
                                    className="text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-500 px-4 py-2 rounded-lg text-sm font-bold transition-all hover:bg-red-50 dark:hover:bg-red-950/30"
                                >
                                    {item}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Actions Section */}
                    <div className="flex items-center gap-4">
                        {/* Dark Mode Toggle */}
                        <button
                            onClick={() => setDarkMode(!darkMode)}
                            className="p-2 rounded-xl bg-gray-100 dark:bg-red-950/20 text-gray-900 dark:text-red-500 hover:scale-110 active:scale-95 transition-all duration-200 border border-transparent dark:border-red-900/50 shadow-sm"
                            aria-label="Toggle Dark Mode"
                        >
                            {darkMode ? (
                                <svg className="w-5 h-5 font-bold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M16.95 16.95l.707.707M7.05 7.05l.707.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
                                </svg>
                            ) : (
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                                </svg>
                            )}
                        </button>

                        {/* Mobile Menu Button */}
                        <div className="md:hidden">
                            <button className="text-gray-900 dark:text-red-500 p-2">
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}
