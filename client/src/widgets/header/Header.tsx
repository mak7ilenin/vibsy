import { Link, useOutletContext } from 'react-router';
import { LogIn, User } from "lucide-react";

import { Button } from "@/shared/ui/button";
import LogoIcon from '@/shared/assets/logo-text.svg?react';

import { useAuth } from '@/app/providers/auth';
import ThemeToggle from "./ui/ThemeToggle";

export default function Header() {
    const { isAuthenticated } = useAuth();

    return (
        <header className="flex justify-between pt-5 h-20 sm:h-38 sm:p-0 gap-5">
            <div className="relative w-32 sm:w-40 xl:w-48 flex place-items-center">
                <Logo />
            </div>

            <div className="flex gap-2 sm:gap-4">
                <div className="flex items-center">
                    <ThemeToggle />
                </div>

                <div className='flex place-items-center'>
                    {!isAuthenticated ? <LoginButton /> : <ProfileButton />}
                </div>
            </div>
        </header>
    )
}

function Logo() {
    return (
        <Link
            to='/'
            className="
                group 
                transition! will-change-transform 
                hover:scale-[1.05] hover:rotate-1 
            "
        >
            <LogoIcon className="w-full h-fit" />
            <div className="
                size-full scale-x-110
                blur-xl opacity-25 
                absolute top-0 
                transition! group-hover:scale-120 group-hover:opacity-15
                bg-[linear-gradient(94deg,rgba(251,78,179,1)_25%,rgba(211,82,231,1)_35%,rgba(168,85,247,1)_75%,rgba(96,165,250,1)_100%)]
            ">
            </div>
        </Link>
    )
}

function LoginButton() {
    const { openLogin } = useOutletContext<{ openLogin: () => void }>();

    return (
        <Button
            variant="primary"
            size="lg"
            className="px-3.75 uppercase tracking-[0.1rem] xs:px-7"
            onClick={openLogin}
        >
            <span className="hidden xs:block">Sign in</span>
            <LogIn size={18} />
        </Button>
    )
}

function ProfileButton() {
    return (
        <Button variant='secondary' size='icon-lg' className='group' >
            <User
                strokeWidth={2}
                className="
                    w-full
                    transition-all 
                    group-hover:text-primary
                "
            />
        </Button>
    )
}