import React from 'react';
import Button from './Button';

export default function UserCard({ user }) {
    const { name, email, role, avatar } = user || {
        name: 'LABEL LABEL',
        email: 'user@example.com',
        role: 'Unknown Role',
        avatar: null
    };

    return (
        <div className="group bg-white dark:bg-black rounded-3xl shadow-2xl hover:shadow-red-500/10 transition-all duration-300 p-8 flex flex-col md:flex-row items-center gap-8 max-w-sm md:max-w-2xl mx-auto border-4 border-gray-100 dark:border-red-900/20 hover:border-red-600 dark:hover:border-red-600">
            <div className="relative">
                {avatar ? (
                    <img
                        src={avatar}
                        alt={name}
                        className="size-32 rounded-3xl object-cover border-4 border-white dark:border-red-600 shadow-xl transition-transform group-hover:scale-105"
                    />
                ) : (
                    <div className="size-32 rounded-3xl bg-gray-100 dark:bg-red-950/20 border-4 border-white dark:border-red-600 shadow-xl transition-transform group-hover:scale-105 flex items-center justify-center">
                        <svg className="size-16 text-gray-400 dark:text-red-900/40" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
                        </svg>
                    </div>
                )}
                <div className="absolute -bottom-2 -right-2 bg-red-600 text-white text-[10px] font-black px-2 py-1 rounded-lg uppercase tracking-widest">PRO</div>
            </div>
            <div className="flex flex-col items-center md:items-start text-center md:text-left flex-1 space-y-2">
                <h3 className="text-2xl font-black text-black dark:text-white uppercase tracking-tight">{name}</h3>
                <p className="text-red-600 dark:text-red-500 font-black text-sm uppercase tracking-widest">{role}</p>
                <p className="text-gray-400 dark:text-gray-500 text-xs font-mono">{email}</p>
                <div className="pt-4">
                    <Button variant="primary" className="px-8 py-3 rounded-2xl">Contactar</Button>
                </div>
            </div>
        </div>
    );
}
