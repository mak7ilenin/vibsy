import { FieldGroup } from "@/shared/ui/field";
import type { OnboardingStepProps } from '@/features/profile-onboarding/model/types';
import FinalProfileFields from '../field-groups/FinalProfileFields';

export default function FinalStep({ form }: OnboardingStepProps) {
    return (
        <FieldGroup>
            <FinalProfileFields form={form} />
        </FieldGroup>
    );
}