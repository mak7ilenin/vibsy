import { useState } from "react";
import { useForm } from 'react-hook-form';
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/shared/ui/button";

import OnboardingCard from "./OnboardingCard";
import { onboardingSteps } from "./steps";
import type { OnboardingFormValues } from "@/features/profile/model/types";
import { onboardingSchema } from "@/features/profile/model/schemas";

export default function OnboardingForm() {
    const [step, setStep] = useState(0);
    const progress = ((step + 1) / onboardingSteps.length) * 100;

    const currentStep = onboardingSteps[step];
    const StepComponent = currentStep.component;

    const isFirstStep = step === 0;
    const isLastStep = step === onboardingSteps.length - 1;

    function handleBack() {
        setStep((prev) => Math.max(prev - 1, 0));
    }

    async function handleNext() {
        const isValid = await form.trigger(currentStep.fields);
        if (!isValid) return;

        setStep(step + 1);
    }

    const form = useForm<OnboardingFormValues>({
        resolver: zodResolver(onboardingSchema),
        defaultValues: {
            firstName: '',
            lastName: '',
            birthDate: undefined,
            location: undefined,
            lookingForAgeMin: 18,
            lookingForAgeMax: 35,
        },
    });

    function onSubmit(data: OnboardingFormValues) {
        console.log(data);
    }

    return (
        <form onSubmit={form.handleSubmit(onSubmit)}>
            <OnboardingCard
                step={step + 1}
                maxSteps={onboardingSteps.length}
                progress={progress}
                title={currentStep.title}
                description={currentStep.description}
                footer={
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
                }
            >
                <StepComponent form={form} />
            </OnboardingCard>
        </form>
    );
}
