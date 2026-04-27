import { Controller } from "react-hook-form";

import {
    Field,
    FieldDescription,
    FieldTitle,
    FieldGroup,
    FieldLabel,
    FieldError,
} from "@/shared/ui/field";
import {
    Select,
    SelectContent,
    SelectTrigger,
    SelectValue,
    SelectItem,
} from "@/shared/ui/select";
import { Slider } from "@/shared/ui/slider";

import type { OnboardingStepProps } from "@/features/profile/model/types";

export default function PreferencesStep({ form }: OnboardingStepProps) {
    return (
        <FieldGroup>
            <Controller
                name="lookingFor"
                control={form.control}
                render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor="onb-lookingFor">Looking for</FieldLabel>

                        <Select
                            value={field.value ?? ""}
                            onValueChange={field.onChange}
                        >
                            <SelectTrigger aria-invalid={fieldState.invalid} id="onb-lookingFor">
                                <SelectValue placeholder="Who are you looking for?" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="male">Male</SelectItem>
                                <SelectItem value="female">Female</SelectItem>
                                <SelectItem value="both">Both</SelectItem>
                            </SelectContent>
                        </Select>

                        {fieldState.error && (
                            <FieldError errors={[fieldState.error]} />
                        )}
                    </Field>
                )}
            />

            <Controller
                name="relationshipType"
                control={form.control}
                render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor="onb-relationshipType">Relationship</FieldLabel>

                        <Select
                            value={field.value ?? ""}
                            onValueChange={field.onChange}
                        >
                            <SelectTrigger aria-invalid={fieldState.invalid} id="onb-relationshipType">
                                <SelectValue placeholder="What kind of connection?" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="friendship">💬 Friendship</SelectItem>
                                <SelectItem value="dating">❤️ Dating</SelectItem>
                                <SelectItem value="long_term">💍 Long-term</SelectItem>
                                <SelectItem value="casual">🔥 Casual</SelectItem>
                            </SelectContent>
                        </Select>

                        {fieldState.error && (
                            <FieldError errors={[fieldState.error]} />
                        )}
                    </Field>
                )}
            />

            <Controller
                name="lookingForAgeRange"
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
