import { Controller } from "react-hook-form";

import { Field, FieldGroup, FieldLabel, FieldError } from "@/shared/ui/field";
import { Input } from "@/shared/ui/input";

import type { OnboardingStepProps } from "@/features/profile-onboarding/model/types";

import LocationSearchField from '../fields/LocationSearchField';
import BirthdateField from "../fields/BirthdateField";
import SelectField from "../fields/SelectField";

type InputFieldProps = OnboardingStepProps & {
    name: 'firstName' | 'lastName';
    label: string;
    placeholder: string;
    autoComplete: 'given-name' | 'family-name';
}

export default function BasicInfoStep({ form }: OnboardingStepProps) {
    return (
        <FieldGroup>
            <div className="grid grid-cols-1 gap-4 xs:grid-cols-2">
                <InputField
                    form={form}
                    name="firstName"
                    label="First name"
                    placeholder="Enter first name"
                    autoComplete="given-name"
                />

                <InputField
                    form={form}
                    name="lastName"
                    label="Last name"
                    placeholder="Enter last name"
                    autoComplete="family-name"
                />
            </div>

            <div className="grid grid-cols-1 gap-4 xs:grid-cols-2">
                <BirthdateField form={form} />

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

            <LocationSearchField form={form} />
        </FieldGroup>
    );
}

function InputField({
    form,
    name,
    label,
    placeholder,
    autoComplete
}: InputFieldProps) {
    const id = `onb-${name}`;

    return (
        <Controller
            name={name}
            control={form.control}
            render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={id}>{label}</FieldLabel>

                    <Input
                        {...field}
                        id={id}
                        aria-invalid={fieldState.invalid}
                        placeholder={placeholder}
                        autoComplete={autoComplete}
                        autoCapitalize="words"
                    />

                    {fieldState.error && (
                        <FieldError errors={[fieldState.error]} />
                    )}
                </Field>
            )}
        />
    );
}