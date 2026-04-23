import { Link } from 'react-router';
import LogoIcon from '@/shared/assets/logo-text.svg?react';

export default function Logo() {
    return (
        <Link to='/' className="
            group duration-400 transition-transform will-change-transform 
            hover:scale-[1.05] hover:rotate-3 
            cursor-pointer
        ">
            <LogoIcon className="logo w-full h-fit" />
            <div className="
                size-full blur-xl opacity-30 absolute top-0 scale-x-115
                duration-400 group-hover:scale-140 group-hover:opacity-15
                bg-[linear-gradient(94deg,rgba(251,78,179,1)_25%,rgba(211,82,231,1)_35%,rgba(168,85,247,1)_75%,rgba(96,165,250,1)_100%)]
            ">
            </div>
        </Link>
    )
}
