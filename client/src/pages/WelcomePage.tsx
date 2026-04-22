import hero from '@/shared/assets/hero.png';

export default function WelcomePage() {
    return (
        <main className="flex-1 flex flex-col lg:flex-row">
            <div className="h-fit flex items-center gap-12 mt-20 sm:justify-center lg:mt-10 lg:flex-row">
                <div className="relative w-full flex flex-col items-start sm:items-center lg:items-stretch sm:w-md">
                    <p className="mb-3! text-sm font-semibold uppercase tracking-[0.22em] text-left sm:text-center lg:text-left">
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
                        <button className="btn btn-primary h-14 flex-1 bg-primary px-7 sm:flex-initial">
                            Start your vibe
                        </button>

                        <button className="btn btn-secondary h-14 px-7 flex-1 sm:flex-initial hover:bg-secondary/20 hover:border-primary-foreground/50">
                            See how it works
                        </button>
                    </div>
                </div>

                <div className="hidden lg:flex place-items-center w-120">
                    <img
                        src={hero}
                        alt="Hero"
                        className='w-full drop-shadow-black/40 drop-shadow-2xl hue-rotate-317'
                    />
                </div>
            </div>
        </main>
    )
}
