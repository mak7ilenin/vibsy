import { useOutletContext } from "react-router";
import RegistrationCard from "@/features/auth/ui/RegistrationCard";

export default function RegistrationPage() {
    const { openLogin } = useOutletContext<{ openLogin: () => void }>();

    return <RegistrationCard openLogin={openLogin} />;
}
