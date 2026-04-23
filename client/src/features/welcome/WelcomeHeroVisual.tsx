import { cn } from '@/shared/lib/utils';

import DecorativeEl from '@/shared/assets/decorative-el-2.svg?react';

export default function WelcomeHeroVisual() {
    return (
        <div
            className="
                hidden pointer-events-none absolute right-0 -bottom-3/7 z-0 rotate-45
                w-4xl lg:w-[49vw] sm:block lg:top-1/5 lg:rotate-0 lg:bottom-0
            "
            aria-hidden="true"
        >
            <DecorativeEl
                className={cn(
                    'h-full w-auto max-w-none translate-x-[16%] scale-[1.35] translate-y-[5%] origin-bottom-right lg:scale-[1.2]',
                    'dark:text-primary/30 text-primary/15 lg:text-primary/50'
                )}
            />
        </div>
    );
}