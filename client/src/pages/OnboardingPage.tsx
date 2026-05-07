import OnboardingForm from "@/features/profile-onboarding/ui/OnboardingForm";
import CenteredPageLayout from "@/shared/ui/layouts/CenteredPageLayout";

export default function OnboardingPage() {

    return (
        <CenteredPageLayout>
            <section className="flex flex-1 justify-center">
                <OnboardingForm />
            </section>
        </CenteredPageLayout>
    );
}
