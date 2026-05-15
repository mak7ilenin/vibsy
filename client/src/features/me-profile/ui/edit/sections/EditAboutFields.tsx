import { Controller, type UseFormReturn } from "react-hook-form";

import TextareaField from "@/features/profile-onboarding/ui/fields/TextareaField";
import LocationSearchField from "@/features/profile-onboarding/ui/fields/LocationSearchField";
import { Input } from "@/shared/ui/input";
import { Field, FieldError, FieldLabel } from "@/shared/ui/field";

import type { EditProfileFormValues } from "../../../model/types";

type EditAboutFieldsProps = {
    form: UseFormReturn<EditProfileFormValues>;
};

export default function EditAboutFields({ form }: EditAboutFieldsProps) {
    return (
        <>
            <Controller
                name="firstName"
                control={form.control}
                render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor="edit-profile-first-name">
                            First name
                        </FieldLabel>

                        <Input
                            {...field}
                            id="edit-profile-first-name"
                            placeholder="Your first name"
                            aria-invalid={fieldState.invalid}
                        />

                        {fieldState.error && (
                            <FieldError errors={[fieldState.error]} />
                        )}
                    </Field>
                )}
            />

            <TextareaField
                form={form}
                name="aboutMe"
                label="About me"
                placeholder="Tell a bit about yourself"
                maxLength={250}
            />

            <LocationSearchField
                form={form}
                name="location"
                label="Location"
            />
        </>
    );
}
