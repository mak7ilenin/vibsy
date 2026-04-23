import Header from '@/widgets/header/Header';
import WelcomeHeroVisual from '@/features/welcome/WelcomeHeroVisual';
import WelcomeBlock from '@/features/welcome/WelcomeBlock';

export default function WelcomePage() {
    return (
        <div className="relative min-h-screen overflow-hidden">
            <div className="relative z-10 mx-auto w-full max-w-6xl px-7 sm:px-16">
                <Header />
                <WelcomeBlock />
            </div>

            <WelcomeHeroVisual />
        </div>
    )
}
