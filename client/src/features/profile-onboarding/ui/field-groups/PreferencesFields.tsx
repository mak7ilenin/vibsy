import {
    Controller,
    type FieldValues,
    type Path,
    type UseFormReturn,
} from "react-hook-form";

import {
    Field,
    FieldDescription,
    FieldTitle,
    FieldError,
} from "@/shared/ui/field";
import { Slider } from "@/shared/ui/slider";

import SelectField from '../fields/SelectField';

type PreferencesFieldsProps<TValues extends FieldValues> = {
    form: UseFormReturn<TValues>;
};

export default function PreferencesFields<TValues extends FieldValues>({
    form,
}: PreferencesFieldsProps<TValues>) {
    return (
        <>
            <SelectField
                form={form}
                name={"lookingFor" as Path<TValues>}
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
                name={"relationshipType" as Path<TValues>}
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
                name={"maxRadiusKm" as Path<TValues>}
                control={form.control}
                render={({ field, fieldState }) => {
                    const value = Number(field.value ?? 0);

                    return (
                        <Field className="gap-1" data-invalid={fieldState.invalid}>
                            <FieldTitle>Maximum distance</FieldTitle>

                            <FieldDescription className="flex justify-between mb-3!">
                                <span>Choose how far away matches can be</span>
                                <span>{value} km</span>
                            </FieldDescription>

                            <Slider
                                value={[value]}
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
                    );
                }}
            />

            <Controller
                name={"ageRange" as Path<TValues>}
                control={form.control}
                render={({ field, fieldState }) => {
                    const value = Array.isArray(field.value)
                        ? field.value
                        : [18, 100];

                    return (
                        <Field className="gap-1" data-invalid={fieldState.invalid}>
                            <FieldTitle>Age range</FieldTitle>

                            <FieldDescription className="flex justify-between mb-3!">
                                <span>Set your preferences in age</span>
                                <span>{value.join(' - ')}&nbsp; years</span>
                            </FieldDescription>

                            <Slider
                                value={value}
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
                    );
                }}
            />
        </>
    )
}
