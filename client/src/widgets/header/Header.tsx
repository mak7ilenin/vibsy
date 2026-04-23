import AuthButton from "@/widgets/header/ui/AuthButton";
import ThemeToggle from "@/widgets/header/ui/ThemeToggle";
import LogoIcon from "@/widgets/header/ui/LogoIcon";

export default function Header() {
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
                    <AuthButton />
                </div>
            </div>
        </header>
    )
}
