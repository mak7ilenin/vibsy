import { Controller } from "react-hook-form";

import {
    Field,
    FieldDescription,
    FieldTitle,
    FieldGroup,
    FieldError,
} from "@/shared/ui/field";
import { Slider } from "@/shared/ui/slider";

import type { OnboardingStepProps } from "@/features/profile-onboarding/model/types";
import SelectField from '../fields/SelectField';

export default function PreferencesStep({ form }: OnboardingStepProps) {
    return (
        <FieldGroup>
            <SelectField
                form={form}
                name="lookingFor"
                label="Looking for"
                placeholder="Who are you looking for?"
                items={[
                    { value: "male", label: "Male" },
                    { value: "female", label: "Female" },
                    { value: "both", label: "Both" },
                ]}
            />

            <SelectField
                form={form}
                name="relationshipType"
                label="Relationship"
                placeholder="What kind of connection?"
                items={[
                    { value: "friendship", label: "💬 Friendship" },
                    { value: "dating", label: "❤️ Dating" },
                    { value: "long_term", label: "💍 Long-term" },
                    { value: "casual", label: "🔥 Casual" },
                ]}
            />

            <Controller
                name="maxRadiusKm"
                control={form.control}
                render={({ field, fieldState }) => (
                    <Field className="gap-1" data-invalid={fieldState.invalid}>
                        <FieldTitle>Maximum distance</FieldTitle>

                        <FieldDescription className="flex justify-between mb-3!">
                            <span>Choose how far away matches can be</span>
                            <span>{field.value} km</span>
                        </FieldDescription>

                        <Slider
                            value={[field.value]}
                            onValueChange={(value) => field.onChange(value[0])}
                            max={500}
                            min={0}
                            step={5}
                            aria-label="Maximum distance"
                        />

                        {fieldState.error && (
                            <FieldError errors={[fieldState.error]} />
                        )}
                    </Field>
                )}
            />

            <Controller
                name="ageRange"
                control={form.control}
                render={({ field, fieldState }) => (
                    <Field className="gap-1" data-invalid={fieldState.invalid}>
                        <FieldTitle>Age range</FieldTitle>

                        <FieldDescription className="flex justify-between mb-3!">
                            <span>Set your preferences in age</span>
                            <span>{field.value.join(' - ')}&nbsp; years</span>
                        </FieldDescription>

                        <Slider
                            value={field.value}
                            onValueChange={field.onChange}
                            max={100}
                            min={18}
                            step={1}
                            aria-label="Age range"
                        />

                        {fieldState.error && (
                            <FieldError errors={[fieldState.error]} />
                        )}
                    </Field>
                )}
            />
        </FieldGroup>
    )
}
