import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import OnboardingCard from "./OnboardingCard";
import OnboardingFooter from "./OnboardingFooter";
import onboardingSteps from "./onboardingSteps";
import type {
    OnboardingFormValues,
    OnboardingSubmitValues
} from "@/features/profile-onboarding/model/schemas";
import onboardingSchema from "@/features/profile-onboarding/model/schemas";
import { patchMeBio, patchMeProfile } from "@/entities/profile/api/profile-api";
import {
    mapOnboardingToPatchMeBioRequest,
    mapOnboardingToPatchMeProfileRequest,
} from "@/features/profile-onboarding/lib/mappers";
import { getMe } from "@/features/auth/api";
import { getErrorMessage } from "@/shared/api/errors";

export default function OnboardingForm() {
    const [step, setStep] = useState(0);
    const progress = ((step + 1) / onboardingSteps.length) * 100;

    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const currentStep = onboardingSteps[step];
    const StepComponent = currentStep.component;

    const form = useForm<OnboardingFormValues, unknown, OnboardingSubmitValues>({
        resolver: zodResolver(onboardingSchema),
        defaultValues: {
            firstName: "",
            birthDate: undefined,
            gender: undefined,
            location: null,

            lookingFor: undefined,
            relationshipType: undefined,
            maxRadiusKm: 100,
            ageRange: [18, 35],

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

    const onboardingMutation = useMutation({
        mutationFn: async (values: OnboardingSubmitValues) => {
            await patchMeProfile(mapOnboardingToPatchMeProfileRequest(values));
            await patchMeBio(mapOnboardingToPatchMeBioRequest(values));
        },
    });

    async function onSubmit(data: OnboardingSubmitValues) {
        try {
            await onboardingMutation.mutateAsync(data);

            await queryClient.fetchQuery({
                queryKey: ["me"],
                queryFn: getMe,
            });

            navigate("/recommendations");
        } catch (error) {
            toast.error(getErrorMessage(error));
        }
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
