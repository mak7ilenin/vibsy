import * as z from 'zod';
import { onboardingSchema } from './schemas';

export type OnboardingCardProps = {
    step: number,
    maxSteps: number,
    progress: number,
    title: string;
    description?: string;
    content: React.ReactNode;
    footer: React.ReactNode;

    /* Props for stepper
        steps: typeof onboardingSteps;
        currentStep: number;
        maxReachedStep: number;
        onStepClick: (step: number) => void;
    */
}

export type OnboardingFormValues = z.infer<typeof onboardingSchema>;