import { FieldGroup } from "@/shared/ui/field";
import type { OnboardingStepProps } from '@/features/profile-onboarding/model/types'

import VibeFields from "../field-groups/VibeFields";

export default function VibeStep({ form }: OnboardingStepProps) {
    return (
        <FieldGroup>
            <VibeFields form={form} />
        </FieldGroup>
    );
}