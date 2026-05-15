import type { UseFormReturn } from "react-hook-form";

import PreferencesFields from "@/features/profile-onboarding/ui/field-groups/PreferencesFields";

import type { EditProfileFormValues } from "../../../model/types";

type EditPreferencesFieldsProps = {
    form: UseFormReturn<EditProfileFormValues>;
};

export default function EditPreferencesFields({
    form,
}: EditPreferencesFieldsProps) {
    return <PreferencesFields form={form} />;
}