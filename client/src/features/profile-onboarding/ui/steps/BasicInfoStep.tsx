import { FieldGroup } from "@/shared/ui/field";
import type { OnboardingStepProps } from "@/features/profile-onboarding/model/types";

import BasicInfoFields from "../field-groups/BasicInfoFields";

export default function BasicInfoStep({ form }: OnboardingStepProps) {
    return (
        <FieldGroup>
            <BasicInfoFields form={form} />
        </FieldGroup>
    );
}