import * as z from 'zod';
import { onboardingSchema } from './schemas';
import type {
    UseFormReturn,
    ControllerRenderProps
} from 'react-hook-form';

export type OnboardingCardProps = {
    step: number;
    maxSteps: number;
    progress: number;
    title: string;
    description?: string;
    children: React.ReactNode;
    footer: React.ReactNode;

    /* Props for stepper
        steps: typeof onboardingSteps;
        currentStep: number;
        maxReachedStep: number;
        onStepClick: (step: number) => void;
    */
}

export type OnboardingFormValues = z.infer<typeof onboardingSchema>;

export type OnboardingStepProps = {
    form: UseFormReturn<OnboardingFormValues>;
}

export type LocationControllerProps = {
    field: ControllerRenderProps<OnboardingFormValues, 'location'>;
}

export type Location = {
    name: string;
    latitude: number;
    longitude: number;
}