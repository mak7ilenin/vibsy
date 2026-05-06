import { Link } from 'react-router';
import { cn } from '@/shared/lib/utils';

import { Button } from '@/shared/ui/button';
import hero from '@/shared/assets/hero.png';
import DecorativeEl from '@/shared/assets/decorative-el-2.svg?react';

import Header from '@/widgets/header/Header';

export default function WelcomePage() {
    return (
        <div className="relative min-h-screen overflow-hidden">
            <div className="relative z-10 mx-auto w-full max-w-6xl px-7 sm:px-16">
                <Header />
                <WelcomeBlock />
            </div>

            <HeroVisual />
        </div>
    )
}

function WelcomeBlock() {
    return (
        <main className="flex justify-center lg:justify-start items-center gap-12 mt-20 lg:mt-10">
            <div className="w-full flex flex-col items-start sm:max-lg:items-center">
                <p className="mb-3! text-xs font-semibold uppercase tracking-[0.22em] text-left xs:text-sm xs:text-center lg:text-left">
                    Real people. Real vibes.
                </p>

                <h1 className="
                        text-6xl font-extrabold text-left leading-[0.95] tracking-tight 
                        sm:text-8xl sm:text-center lg:text-left
                    ">
                    Chat.
                    <br />
                    <span className="text-primary">Vibe.</span>
                    <br />
                    Connect.
                </h1>

                <p
                    className="
                        mt-4! max-w-md 
                        font-light text-left text-base leading-6
                        lg:max-w-xs sm:text-center lg:text-left sm:text-lg
                    "
                >
                    Not just another chat app. Find your people, match your{" "}
                    <span className="font-semibold text-primary">vibe</span>, and talk like you
                    actually mean it.
                </p>

                <div className="w-full mt-7 flex xs:max-lg:justify-center">
                    <Button
                        asChild
                        variant='accent'
                        size='xl'
                        className="
                            text-base sm:text-lg uppercase font-bold tracking-[0.05rem] 
                            w-full max-w-md sm:max-w-2xs
                        "
                    >
                        <Link to={'/sign-up'}>Start your vibe</Link>
                    </Button>
                </div>
            </div>

            <div className="hidden lg:flex place-items-center min-w-115 max-w-full">
                <img
                    src={hero}
                    alt="Hero"
                    className='w-full drop-shadow-black/40 drop-shadow-2xl hue-rotate-317'
                />
            </div>
        </main>
    );
}

function HeroVisual() {
    return (
        <div
            aria-hidden="true"
            className="
                hidden pointer-events-none absolute right-0 -bottom-3/7 z-0 rotate-45
                w-4xl lg:w-[49vw] sm:block lg:top-1/5 lg:rotate-0 lg:bottom-0
            "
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