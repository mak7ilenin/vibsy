import { useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/app/providers/theme/useTheme';
import { Button } from '@/shared/ui/button';

type ThemeMode = 'light' | 'dark';

export default function ThemeToggle() {
    const { theme, setTheme } = useTheme();
    const isDark = theme === 'dark';

    const [isAnimating, setIsAnimating] = useState(false);
    const [showEntering, setShowEntering] = useState(false);

    const [fromTheme, setFromTheme] = useState<ThemeMode>(isDark ? 'dark' : 'light');

    const handleToggle = () => {
        if (isAnimating) return;

        const root = document.documentElement;
        const currentTheme: ThemeMode = isDark ? 'dark' : 'light';
        const nextTheme: ThemeMode = currentTheme === 'dark' ? 'light' : 'dark';

        setFromTheme(currentTheme);
        setIsAnimating(true);
        setShowEntering(false);

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                setShowEntering(true);
                root.classList.add('theme-transition');
            });
        });

        setTimeout(() => {
            setTheme(nextTheme);
        }, 220);

        setTimeout(() => {
            setIsAnimating(false);
            setShowEntering(false);
            root.classList.remove('theme-transition');
        }, 700);
    };

    const animatingDarkToLight = fromTheme === 'dark';

    const staticIcon = isDark ? <Moon size={18} /> : <Sun size={18} />;
    const currentAnimatedIcon = fromTheme === 'dark' ? <Moon size={18} /> : <Sun size={18} />;
    const nextAnimatedIcon = fromTheme === 'dark' ? <Sun size={18} /> : <Moon size={18} />;

    const iconClass = `theme-icon absolute inset-0 flex items-center justify-center
                        transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]`;

    const currentExitClass = animatingDarkToLight
        ? '-translate-y-7 opacity-0 rotate-180'
        : 'translate-y-7 opacity-0 rotate-380';

    const nextEnterStartClass = animatingDarkToLight
        ? 'translate-y-7 opacity-0 rotate-180'
        : '-translate-y-7 opacity-0 rotate-260';

    return (
        <Button
            variant='secondary'
            size='lg'
            onClick={handleToggle}
            className='relative px-3.25 md:px-5 overflow-hidden'
        >
            <span className="relative block h-full w-5 shrink-0 overflow-hidden">
                {!isAnimating ? (
                    <span className="absolute inset-0 flex items-center justify-center">
                        {staticIcon}
                    </span>
                ) : (
                    <>
                        <span className={`${iconClass} ${currentExitClass}`}>
                            {currentAnimatedIcon}
                        </span>

                        <span className={`
                            ${iconClass} 
                            ${showEntering ? 'translate-y-0 opacity-100 rotate-[-180]' : nextEnterStartClass}
                        `}>
                            {nextAnimatedIcon}
                        </span>
                    </>
                )}
            </span>

            <span className="hidden md:inline text-xs font-bold uppercase tracking-[0.2em] select-none">
                {isDark ? 'Dark Mode' : 'Light Mode'}
            </span>
        </Button>
    );
}