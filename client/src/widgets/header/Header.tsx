import ActionButton from "@/widgets/header/ui/ActionButton";
import Logo from "@/shared/ui/Logo";
import ThemeToggle from "@/widgets/header/ui/ThemeToggle";

export default function Header() {
    return (
        <header className="flex justify-between h-38 gap-5">
            <div className="relative max-w-40 min-w-23 flex place-items-center">
                <Logo />
            </div>

            <div className="flex gap-2 sm:gap-4">
                <div className="flex items-center">
                    <ThemeToggle />
                </div>

                <div className='flex items-center justify-center'>
                    <ActionButton />
                </div>
            </div>
        </header>
    )
}
