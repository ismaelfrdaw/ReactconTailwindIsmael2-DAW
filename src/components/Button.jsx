import React from 'react';
import clsx from 'clsx';

export default function Button({ variant = 'primary', className, disabled, children, ...props }) {
    const baseStyles = 'px-4 py-2 rounded-lg font-medium transition duration-200 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer';

    const variants = {
        primary: 'bg-red-600 hover:bg-black text-white focus:ring-red-500 dark:bg-red-700 dark:hover:bg-white dark:hover:text-black',
        secondary: 'bg-black text-white hover:bg-red-600 focus:ring-gray-900 dark:bg-gray-800 dark:hover:bg-red-600 dark:text-gray-100 border border-transparent dark:border-red-900/50',
        danger: 'bg-white border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white dark:bg-transparent dark:border-red-500 dark:text-red-500 dark:hover:bg-red-500 dark:hover:text-white',
    };

    return (
        <button
            className={clsx(baseStyles, variants[variant], className)}
            disabled={disabled}
            {...props}
        >
            {children}
        </button>
    );
}
