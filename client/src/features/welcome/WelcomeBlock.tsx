import { Link, useOutletContext } from 'react-router';

import { Button } from '@/shared/ui/button';
import hero from '@/shared/assets/hero.png';

export default function WelcomeBlock() {
    const { openLogin } = useOutletContext<{ openLogin: () => void }>();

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

                <p className="
                        mt-4! max-w-md 
                        font-light text-left text-base leading-6
                        lg:max-w-xs sm:text-center lg:text-left sm:text-lg
                    ">
                    Not just another chat app. Find your people, match your{" "}
                    <span className="font-semibold text-primary">vibe</span>, and talk like you
                    actually mean it.
                </p>

                <div className="w-full mt-7 flex flex-col gap-4 xs:flex-row xs:max-lg:justify-center">
                    <Button
                        asChild
                        variant='accent'
                        size='xl'
                        className='
                                text-base sm:text-lg uppercase font-bold tracking-[0.05rem] 
                                sm:w-full sm:max-w-sm xs:max-sm:flex-1'
                    >
                        <Link to={'/sign-up'}>Start your vibe</Link>
                    </Button>

                    <Button
                        asChild
                        variant='secondary'
                        size='xl'
                        className='xs:max-sm:flex-1'
                        onClick={openLogin}
                    >
                        Sign in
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
    )
}