import ThemeToggle from "@/widgets/header/ui/ThemeToggle";
import LogoIcon from "@/widgets/header/ui/LogoIcon";
import LoginButton from "@/features/auth/ui/LoginButton";
import ProfileButton from "@/features/profile/ui/ProfileButton";

export default function Header() {
    const isAuth = false;

    return (
        <header className="flex justify-between h-38 gap-5">
            <div className="relative max-w-40 min-w-23 flex place-items-center">
                <LogoIcon />
            </div>

            <div className="flex gap-2 sm:gap-4">
                <div className="flex items-center">
                    <ThemeToggle />
                </div>

                <div className='flex place-items-center'>
                    {!isAuth ? <LoginButton /> : <ProfileButton />}
                </div>
            </div>
        </header>
    )
}
