import type { UseFormReturn } from 'react-hook-form';
import type { OnboardingFormValues, OnboardingSubmitValues } from './schemas';

export type OnboardingStepProps = {
    form: UseFormReturn<OnboardingFormValues, unknown, OnboardingSubmitValues>;
};