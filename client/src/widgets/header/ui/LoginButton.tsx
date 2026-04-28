import { Button } from "@/shared/ui/button";
import { LogIn } from "lucide-react";
import { useOutletContext } from "react-router";

export default function LoginButton() {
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
