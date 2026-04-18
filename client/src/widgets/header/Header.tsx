import ThemeToggle from "@/features/theme/ThemeToggle";
import logo from '@/shared/assets/logo.svg';

export default function Header() {
    return (
        <header className="flex justify-between h-28">
            <div className="transition-transform ease-in-out duration-250 will-change-transform hover:scale-[1.05] hover:rotate-3">
                <img src={logo} alt="logo" className="size-full cursor-pointer" />
            </div>

            <div className="flex items-center">
                <ThemeToggle />
            </div>
        </header>
    )
}
