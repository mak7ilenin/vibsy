import { Controller } from "react-hook-form";

import { Field, FieldLabel, FieldError } from "@/shared/ui/field";
import { Input } from "@/shared/ui/input";

import type { OnboardingStepProps } from "@/features/profile-onboarding/model/types";

import LocationSearchField from '../fields/LocationSearchField';
import BirthdateField from "../fields/BirthdateField";
import SelectField from "../fields/SelectField";

export default function BasicInfoFields({ form }: OnboardingStepProps) {
    return (
        <>
            <Controller
                name='firstName'
                control={form.control}
                render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor='onb-firstName'>First name</FieldLabel>

                        <Input
                            {...field}
                            id='onb-firstName'
                            aria-invalid={fieldState.invalid}
                            placeholder="Enter first name"
                            autoComplete="given-name"
                            autoCapitalize="words"
                        />

                        {fieldState.error && (
                            <FieldError errors={[fieldState.error]} />
                        )}
                    </Field>
                )}
            />

            <div className="grid grid-cols-1 gap-4 xs:grid-cols-2">
                <BirthdateField form={form} name="birthDate" />

                <SelectField
                    form={form}
                    name="gender"
                    label="Gender"
                    placeholder="Select gender"
                    items={[
                        { value: 'male', label: 'Male' },
                        { value: 'female', label: 'Female' },
                        { value: 'other', label: 'Other' },
                    ]}
                />
            </div>

            <LocationSearchField form={form} name="location" />
        </>
    );
}