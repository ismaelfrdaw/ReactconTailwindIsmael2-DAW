import React from 'react';
import Button from './Button';

export default function LoginForm() {
    return (
        <div className="bg-white dark:bg-black p-10 rounded-[32px] shadow-2xl w-full max-w-md mx-auto border-8 border-gray-100 dark:border-red-950/20">
            <div className="text-center mb-10">
                <h2 className="text-4xl font-black text-black dark:text-white uppercase tracking-tighter italic">Acceso <span className="text-red-600">Pro</span></h2>
                <p className="text-gray-500 dark:text-red-900/60 font-bold mt-2 text-sm uppercase tracking-widest">Identificación Ismael 2ºDAW</p>
            </div>

            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-3">
                    <label className="block text-xs font-black text-black dark:text-red-500 uppercase tracking-[0.2em]">Email Personal</label>
                    <input
                        type="email"
                        className="w-full px-6 py-4 border-4 border-gray-100 dark:border-red-900/20 rounded-2xl focus:ring-0 focus:border-red-600 outline-none transition-all bg-gray-50 dark:bg-red-950/10 text-black dark:text-white font-bold placeholder-gray-300"
                        placeholder="ismo@daw.com"
                    />
                </div>
                <div className="space-y-3">
                    <label className="block text-xs font-black text-black dark:text-red-500 uppercase tracking-[0.2em]">Clave de Seguridad</label>
                    <input
                        type="password"
                        className="w-full px-6 py-4 border-4 border-gray-100 dark:border-red-900/20 rounded-2xl focus:ring-0 focus:border-red-600 outline-none transition-all bg-gray-50 dark:bg-red-950/10 text-black dark:text-white font-bold placeholder-gray-300"
                        placeholder="••••••••"
                    />
                </div>

                {/* Error message simulated */}
                <div className="p-4 bg-red-600 text-white rounded-2xl text-xs font-black uppercase tracking-widest flex items-center justify-center gap-3 animate-pulse">
                    <svg className="w-5 h-5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    Error de Conexión (Modo Ismael)
                </div>

                <Button variant="primary" className="w-full py-5 rounded-[24px] uppercase font-black tracking-widest text-lg shadow-lg shadow-red-600/20" type="submit">
                    Entrar al Sistema
                </Button>
            </form>
        </div>
    );
}
