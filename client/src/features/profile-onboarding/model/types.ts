import * as z from 'zod';
import type onboardingSchema from './schemas';
import type { UseFormReturn, } from 'react-hook-form';

export type OnboardingFormValues = z.infer<typeof onboardingSchema>;

export type OnboardingStepProps = {
    form: UseFormReturn<OnboardingFormValues>;
}