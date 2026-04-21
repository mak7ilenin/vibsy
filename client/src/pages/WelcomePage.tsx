import hero from '@/shared/assets/hero.png';

export default function WelcomePage() {

    return (
        <section className="relative flex flex-1 items-center">
            <div className="grid w-full items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(420px,560px)]">
                <div className="relative z-10 max-w-xl">
                    <p className="mb-3! text-sm font-semibold uppercase tracking-[0.22em]">
                        Real people. Real vibes.
                    </p>

                    <h1 className="text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
                        Chat.
                        <br />
                        <span className="text-primary">Vibe.</span>
                        <br />
                        Connect.
                    </h1>

                    <p className="mt-4! max-w-lg text-lg leading-8 sm:text-xl">
                        Not just another chat app. Find your people, match your{" "}
                        <span className="font-semibold text-primary">vibe</span>, and talk like you
                        actually mean it.
                    </p>

                    <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
                        <button className="btn h-14 rounded-2xl bg-primary px-7 text-primary-foreground">
                            Start your vibe
                        </button>

                        <button className="btn h-14 rounded-2xl border border-white/10 bg-white/5 px-7 font-medium text-foreground/85 backdrop-blur-sm hover:bg-white/10">
                            See how it works
                        </button>
                    </div>
                </div>

                <div className="relative w-full h-105 sm:h-125 lg:h-155">
                    <div className="absolute size-155 flex place-items-center -right-50">
                        <img
                            src={hero}
                            alt="Hero"
                            className='z-10'
                        />

                        <div className="absolute size-full rounded-full bg-primary/20 blur-3xl" />
                        <div className="absolute -right-5 top-30 size-125 rounded-full bg-primary/20" />
                    </div>
                </div>
            </div>
        </section>
    )
}
