import { Controller } from "react-hook-form";

import {
    Field,
    FieldGroup,
    FieldLabel,
    FieldError,
} from "@/shared/ui/field";
import { Input } from "@/shared/ui/input";

import type { OnboardingStepProps } from "@/features/profile/model/types";

import LocationSearchField from '../fields/LocationSearchField';
import BirthdateField from "../fields/BirthdateField";

export default function BasicInfoStep({ form }: OnboardingStepProps) {
    const { control } = form;

    return (
        <FieldGroup>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Controller
                    name="firstName"
                    control={control}
                    render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor="onb-firstName">
                                First name
                            </FieldLabel>
                            <Input
                                {...field}
                                id="onb-firstName"
                                aria-invalid={fieldState.invalid}
                                placeholder="Enter first name"
                                autoCapitalize="words"
                                autoComplete="given-name"
                            />
                            {fieldState.error && (
                                <FieldError errors={[fieldState.error]} />
                            )}
                        </Field>
                    )}
                />

                <Controller
                    name="lastName"
                    control={control}
                    render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor="onb-lastName">
                                Last name
                            </FieldLabel>
                            <Input
                                {...field}
                                id="onb-lastName"
                                aria-invalid={fieldState.invalid}
                                placeholder="Enter last name"
                                autoCapitalize="words"
                                autoComplete="family-name"
                            />
                            {fieldState.error && (
                                <FieldError errors={[fieldState.error]} />
                            )}
                        </Field>
                    )}
                />
            </div>

            <BirthdateField form={form} />

            <LocationSearchField form={form} />

        </FieldGroup>
    )
}
