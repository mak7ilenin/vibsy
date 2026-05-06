import { useState } from "react";
import { useForm } from 'react-hook-form';
import { useNavigate } from "react-router";
import { zodResolver } from "@hookform/resolvers/zod";

import OnboardingCard from "./OnboardingCard";
import OnboardingFooter from "./OnboardingFooter";
import onboardingSteps from "./onboardingSteps";
import type {
    OnboardingFormValues,
    OnboardingSubmitValues
} from "@/features/profile-onboarding/model/schemas";
import onboardingSchema from "@/features/profile-onboarding/model/schemas";

export default function OnboardingForm() {
    const [step, setStep] = useState(0);
    const progress = ((step + 1) / onboardingSteps.length) * 100;
    
    const navigate = useNavigate();

    const currentStep = onboardingSteps[step];
    const StepComponent = currentStep.component;

    const form = useForm<OnboardingFormValues, unknown, OnboardingSubmitValues>({
        resolver: zodResolver(onboardingSchema),
        defaultValues: {
            firstName: "",
            lastName: "",
            birthDate: undefined,
            gender: undefined,
            location: null,

            lookingFor: undefined,
            relationshipType: undefined,
            lookingForAgeRange: [18, 35],

            smoking: undefined,
            drinking: undefined,
            activityLevel: undefined,
            sleepSchedule: undefined,

            vibe: undefined,
            cortisol: "medium",

            pictureUrl: "",
            aboutMe: "",
            conversationHook: "",
        },
        mode: "onChange",
    });

    function onSubmit(data: OnboardingSubmitValues) {
        // TODO: replace this with the real create-profile API call.
        console.log("Onboarding submitted:", data);
        navigate("/recommendations");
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
