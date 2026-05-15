import { Controller, type UseFormReturn } from "react-hook-form";

import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import {
    Field,
    FieldDescription,
    FieldError,
    FieldLabel,
} from "@/shared/ui/field";

import type { EditProfileFormValues } from "../../../model/types";

const suggestedInterests = [
    "Basketball",
    "Gaming",
    "Coding",
    "Coffee",
    "Movies",
    "Music",
    "Gym",
    "Travel",
];

type EditInterestsFieldsProps = {
    form: UseFormReturn<EditProfileFormValues>;
};

export default function EditInterestsFields({ form }: EditInterestsFieldsProps) {
    return (
        <Controller
            name="interests"
            control={form.control}
            render={({ field, fieldState }) => {
                const interests = field.value ?? [];

                function toggleInterest(interest: string) {
                    if (interests.includes(interest)) {
                        field.onChange(
                            interests.filter((item) => item !== interest)
                        );
                        return;
                    }

                    field.onChange([...interests, interest]);
                }

                return (
                    <Field data-invalid={fieldState.invalid}>
                        <FieldLabel>Interests</FieldLabel>
                        <FieldDescription>
                            Choose a few things that describe you.
                        </FieldDescription>

                        <div className="flex flex-wrap gap-2">
                            {suggestedInterests.map((interest) => {
                                const selected = interests.includes(interest);

                                return (
                                    <Button
                                        key={interest}
                                        type="button"
                                        size="sm"
                                        variant={selected ? "primary" : "outline"}
                                        className="rounded-full"
                                        onClick={() => toggleInterest(interest)}
                                    >
                                        {interest}
                                    </Button>
                                );
                            })}
                        </div>

                        {interests.length > 0 && (
                            <div className="mt-3 flex flex-wrap gap-2">
                                {interests.map((interest) => (
                                    <Badge
                                        key={interest}
                                        variant="secondary"
                                        className="rounded-full"
                                    >
                                        {interest}
                                    </Badge>
                                ))}
                            </div>
                        )}

                        {fieldState.error && (
                            <FieldError errors={[fieldState.error]} />
                        )}
                    </Field>
                );
            }}
        />
    );
}
