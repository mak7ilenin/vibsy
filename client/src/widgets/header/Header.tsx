import ThemeToggle from "@/widgets/header/ui/ThemeToggle";
import LogoIcon from "@/widgets/header/ui/LogoIcon";
import LoginButton from "@/widgets/header/ui/LoginButton";
import ProfileButton from "@/widgets/header/ui/ProfileButton";

export default function Header() {
    const isAuth = false;

    return (
        <header className="flex justify-between pt-5 h-20 sm:h-38 sm:p-0 gap-5">
            <div className="relative w-32 sm:w-40 xl:w-48 flex place-items-center">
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
