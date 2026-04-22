import {
    Dialog,
    DialogContent,
    DialogTrigger,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/shared/ui/dialog"
import { LogIn } from 'lucide-react'
import { Button } from "@/shared/ui/button";
import LoginForm from '@/features/auth/ui/LoginForm';

export default function LoginDialog() {
    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant='primary' size='lg' className="uppercase tracking-[0.1rem] px-3.75 sm:px-7">
                    <span className='hidden sm:block'>Sign in</span>
                    <LogIn size={18} />
                </Button>
            </DialogTrigger>

            <DialogContent className="sm:max-w-sm">
                <DialogHeader>
                    <DialogTitle className="font-bold text-2xl">Sign in</DialogTitle>
                    <DialogDescription>
                        Enter your email and password to sign in to your account.
                    </DialogDescription>
                </DialogHeader>

                <LoginForm />
            </DialogContent>
        </Dialog>
    )
}
