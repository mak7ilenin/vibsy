import { useOutletContext } from "react-router";
import RegistrationCard from "@/features/auth/ui/RegistrationCard";
import CenteredPageLayout from "@/shared/ui/layouts/CenteredPageLayout";

export default function RegistrationPage() {
    const { openLogin } = useOutletContext<{ openLogin: () => void }>();

    return (
        <CenteredPageLayout>
            <section className="flex flex-1 justify-center">
                <RegistrationCard openLogin={openLogin} />
            </section>
        </CenteredPageLayout>
    )
}
