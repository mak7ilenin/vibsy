import LoginDialog from '@/features/auth/ui/LoginDialog';
import ProfileButton from '@/features/profile/ui/ProfileButton';

export default function AuthButton() {
    // TODO: check for authorization
    const isAuth = false;

    return !isAuth ? <LoginDialog /> : <ProfileButton />
}
