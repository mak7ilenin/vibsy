import { useState } from "react";
import { useForm } from 'react-hook-form';
import { zodResolver } from "@hookform/resolvers/zod";

import OnboardingCard from "./OnboardingCard";
import OnboardingFooter from "./OnboardingFooter";
import onboardingSteps from "./onboardingSteps";
import type { OnboardingFormValues } from "@/features/profile-onboarding/model/types";
import onboardingSchema from "@/features/profile-onboarding/model/schemas";

export default function OnboardingForm() {
    const [step, setStep] = useState(0);
    const progress = ((step + 1) / onboardingSteps.length) * 100;

    const currentStep = onboardingSteps[step];
    const StepComponent = currentStep.component;

    const form = useForm<OnboardingFormValues>({
        resolver: zodResolver(onboardingSchema),
        defaultValues: {
            firstName: '',
            lastName: '',
            birthDate: undefined,
            location: null,
            lookingFor: undefined,
            lookingForAgeRange: [18, 35],
            cortisol: 'medium',
            pictureUrl: '',
        },
        mode: 'onChange',
    });

    function onSubmit(data: OnboardingFormValues) {
        console.log(data);
    }

    return (
        <form
            className="w-full max-w-md"
            onSubmit={form.handleSubmit(onSubmit)}
        >
            <OnboardingCard
                step={step + 1}
                maxSteps={onboardingSteps.length}
                progress={progress}
                title={currentStep.title}
                description={currentStep.description}
                footer={
                    <OnboardingFooter
                        form={form}
                        step={step}
                        maxSteps={onboardingSteps.length}
                        setStep={setStep}
                        fields={currentStep.fields}
                    />
                }
            >
                <StepComponent form={form} />
            </OnboardingCard>
        </form>
    );
}
