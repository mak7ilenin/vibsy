import type { UseFormReturn } from "react-hook-form";

import LifestyleFields from "@/features/profile-onboarding/ui/field-groups/LifestyleFields";
import VibeFields from "@/features/profile-onboarding/ui/field-groups/VibeFields";

import type { EditProfileFormValues } from "../../../model/types";

type EditLifestyleFieldsProps = {
    form: UseFormReturn<EditProfileFormValues>;
};

export default function EditLifestyleFields({ form }: EditLifestyleFieldsProps) {
    return (
        <>
            <LifestyleFields form={form} />
            <VibeFields form={form} />
        </>
    );
}
