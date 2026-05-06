import { type FieldPath } from "react-hook-form";
import { Button } from "@/shared/ui/button";

import type {
    OnboardingStepProps,
    OnboardingFormValues
} from "@/features/profile-onboarding/model/types";

type OnboardingFooterProps = OnboardingStepProps & {
    step: number;
    maxSteps: number;
    setStep: React.Dispatch<React.SetStateAction<number>>;
    fields: readonly FieldPath<OnboardingFormValues>[];
};

export default function OnboardingFooter({
    step,
    maxSteps,
    setStep,
    form,
    fields
}: OnboardingFooterProps) {
    const isFirstStep = step === 0;
    const isLastStep = step === maxSteps - 1;

    function handleBack() {
        setStep((prev) => Math.max(prev - 1, 0));
    }

    async function handleNext() {
        const isValid = await form.trigger([...fields]);
        if (!isValid) return;

        setStep((prev) => prev + 1);
    }

    return (
        <>
            {!isFirstStep && (
                <Button
                    type="button"
                    variant="secondary"
                    className="w-full xs:w-auto"
                    onClick={handleBack}
                >
                    Back
                </Button>
            )}

            {isLastStep ? (
                <Button
                    type="submit"
                    variant="primary"
                    className="w-full xs:w-auto"
                >
                    Submit
                </Button>
            ) : (
                <Button
                    type="button"
                    variant="primary"
                    className="w-full xs:w-auto"
                    onClick={handleNext}
                >
                    Next
                </Button>
            )}
        </>
    )
}
