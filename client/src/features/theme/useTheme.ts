import { useEffect, useState } from 'react';

export function useTheme() {
    const getSystemTheme = () =>
        window.matchMedia('(prefers-color-scheme: dark)').matches
            ? 'dark'
            : 'light';

    const [theme, setTheme] = useState<'dark' | 'light'>(() => {
        return (
            (localStorage.getItem('theme') as 'dark' | 'light') ||
            getSystemTheme()
        );
    });

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

    return { theme, setTheme };
}