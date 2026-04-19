import { CircleUserRound, LogIn } from 'lucide-react';

export default function ProfileButton() {
    // TODO: check for authorization
    const isAuth = false;

    return (
        <div className='flex items-center justify-center'>
            {!isAuth ? (
                <button className="
                    btn bg-primary rounded-full uppercase text-white text-sm tracking-[0.1rem] px-7
                    flex place-items-center gap-2
                    shadow-(--shadow-primary-btn)
                ">
                    Sign in
                    <LogIn size={18} />
                </button>
            ) : (
                <CircleUserRound
                    size={32} strokeWidth={1.5}
                    className="
                        text-(--surface-secondary-btn-text) 
                        transition-all 
                        cursor-pointer
                        hover:scale-[1.05] 
                        hover:text-primary
                    "
                />
            )}
        </div>
    );
}
