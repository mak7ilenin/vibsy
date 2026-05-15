import { FieldGroup } from "@/shared/ui/field";
import type { OnboardingStepProps } from "@/features/profile-onboarding/model/types";

import PreferencesFields from "../field-groups/PreferencesFields";

export default function PreferencesStep({ form }: OnboardingStepProps) {
    return (
        <FieldGroup>
            <PreferencesFields form={form} />
        </FieldGroup>
    );
}