import { Controller, type Path } from "react-hook-form";

import {
    Select,
    SelectContent,
    SelectTrigger,
    SelectValue,
    SelectItem
} from "@/shared/ui/select";
import { Field, FieldLabel, FieldError } from "@/shared/ui/field";

import type { OnboardingFormValues } from "@/features/profile-onboarding/model/schemas";
import type { OnboardingStepProps } from "@/features/profile-onboarding/model/types";

type SelectFieldProps = Pick<OnboardingStepProps, "form"> & {
    name: Path<OnboardingFormValues>;
    label: string;
    placeholder: string;
    items: { value: string; label: string }[];
};

export default function SelectField({
    form,
    name,
    label,
    placeholder,
    items,
}: SelectFieldProps) {
    const id = `onb-${name}`;

    return (
        <Controller<OnboardingFormValues, Path<OnboardingFormValues>>
            name={name}
            control={form.control}
            render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={id}>{label}</FieldLabel>

                    <Select
                        value={String(field.value ?? "")}
                        onValueChange={field.onChange}
                    >
                        <SelectTrigger id={id} aria-invalid={fieldState.invalid}>
                            <SelectValue placeholder={placeholder} />
                        </SelectTrigger>

                        <SelectContent>
                            {items.map((item) => (
                                <SelectItem key={item.value} value={item.value}>
                                    {item.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>

                    {fieldState.error && <FieldError errors={[fieldState.error]} />}
                </Field>
            )}
        />
    );
}