import { CircleUserRound, LogIn } from 'lucide-react';

export default function ActionButton() {
    // TODO: check for authorization
    const isAuth = false;

    return (
        <div className='flex items-center justify-center'>
            {!isAuth ? (
                <button className="
                    btn bg-primary uppercase text-white text-sm tracking-[0.1rem] sm:px-7
                    flex place-items-center gap-2
                    shadow-(--shadow-primary-btn)
                ">
                    <span className='hidden sm:block'>Sign in</span>
                    <LogIn size={18} />
                </button>
            ) : (
                <CircleUserRound
                    size={48} strokeWidth={1.2}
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
