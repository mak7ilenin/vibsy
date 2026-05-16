import type { UseFormReturn } from "react-hook-form";

import ProfilePhotoField from "@/features/profile-onboarding/ui/fields/ProfilePhotoField";

import type { EditProfileFormValues } from "../../../model/types";

type EditPhotoFieldsProps = {
    form: UseFormReturn<EditProfileFormValues>;
};

export default function EditPhotoFields({ form }: EditPhotoFieldsProps) {
    return (
        <ProfilePhotoField
            form={form}
            name="avatar"
            inputId="edit-profile-photo"
        />
    );
}