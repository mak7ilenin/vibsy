import ProfileButton from "@/features/profile/ProfileButton";
import Logo from "@/shared/ui/Logo";
import ThemeToggle from "@/widgets/header/ui/ThemeToggle";

export default function Header() {
    return (
        <header className="flex justify-between h-38">
            <div className="relative max-w-40 min-w-25 flex place-items-center">
                <Logo />
            </div>

            <div className="flex gap-4">
                <div className="flex items-center">
                    <ThemeToggle />
                </div>

                <div className='flex items-center justify-center'>
                    <ProfileButton />
                </div>
            </div>
        </header>
    )
}
