import { FieldGroup } from "@/shared/ui/field";
import type { OnboardingStepProps } from '@/features/profile-onboarding/model/types';
import LifestyleFields from "../field-groups/LifestyleFields";

export default function LifestyleStep({ form }: OnboardingStepProps) {
    return (
        <FieldGroup>
            <LifestyleFields form={form} />
        </FieldGroup>
    )
}