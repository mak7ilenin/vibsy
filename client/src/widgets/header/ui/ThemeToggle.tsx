import { useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/shared/lib/theme/useTheme';
import { Button } from '@/shared/ui/button';
import { cn } from '@/shared/lib/utils';

type ThemeMode = 'light' | 'dark';

export default function ThemeToggle() {
    const { theme, setTheme } = useTheme();
    const isDark = theme === 'dark';

    const [isAnimating, setIsAnimating] = useState(false);
    const [fromTheme, setFromTheme] = useState<ThemeMode>(isDark ? 'dark' : 'light');

    const handleToggle = () => {
        if (isAnimating) return;

        const currentTheme: ThemeMode = isDark ? 'dark' : 'light';
        const nextTheme: ThemeMode = currentTheme === 'dark' ? 'light' : 'dark';

        setFromTheme(currentTheme);
        setIsAnimating(true);

        setTheme(nextTheme);
    };

    const finishAnimation = () => setIsAnimating(false);

    const MoonIcon = <Moon size={18} />;
    const SunIcon = <Sun size={18} />;

    const isDarkToLight = fromTheme === 'dark';

    const currentIcon = isDarkToLight ? MoonIcon : SunIcon;
    const nextIcon = isDarkToLight ? SunIcon : MoonIcon;
    const staticIcon = isDark ? MoonIcon : SunIcon;

    return (
        <Button
            variant='secondary'
            size='lg'
            onClick={handleToggle}
            className='relative overflow-hidden px-3.25 md:px-5'
        >
            <span className="relative block h-full w-5 shrink-0 overflow-hidden">
                {!isAnimating ? (
                    <span className="absolute inset-0 flex items-center justify-center">
                        {staticIcon}
                    </span>
                ) : (
                    <>
                        <span
                            className={cn(
                                'theme-icon',
                                isDarkToLight
                                    ? 'theme-icon-current-dark-to-light'
                                    : 'theme-icon-current-light-to-dark'
                            )}
                        >
                            {currentIcon}
                        </span>

                        <span
                            onAnimationEnd={finishAnimation}
                            className={cn(
                                'theme-icon',
                                isDarkToLight
                                    ? 'theme-icon-next-dark-to-light'
                                    : 'theme-icon-next-light-to-dark'
                            )}
                        >
                            {nextIcon}
                        </span>
                    </>
                )}
            </span>

            <span className="hidden select-none text-xs font-bold uppercase tracking-[0.2em] md:inline">
                {isDark ? 'Dark Mode' : 'Light Mode'}
            </span>
        </Button>
    );
}