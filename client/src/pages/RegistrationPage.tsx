import { useOutletContext } from "react-router";
import RegistrationCard from "@/features/auth/ui/RegistrationCard";

export default function RegistrationPage() {
    const { openLogin } = useOutletContext<{ openLogin: () => void }>();

    return (
        <section className="flex flex-1 justify-center">
            <RegistrationCard openLogin={openLogin} />
        </section>
    )   
}
