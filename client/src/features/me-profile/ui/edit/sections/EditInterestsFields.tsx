import { useState } from "react";
import { Controller, type UseFormReturn } from "react-hook-form";

import { useInterests } from "@/features/me-profile/api/queries";
import { Button } from "@/shared/ui/button";
import {
    Field,
    FieldDescription,
    FieldError,
    FieldLabel,
} from "@/shared/ui/field";

import type { EditProfileFormValues } from "@/features/me-profile/model/types";
import {
    INITIAL_VISIBLE_INTERESTS,
    MAX_SELECTED_INTERESTS,
} from "./interests/constants";
import { getVisibleInterests } from "./interests/getVisibleInterests";
import InterestToggleButton from "./interests/InterestToggleButton";

type EditInterestsFieldsProps = {
    form: UseFormReturn<EditProfileFormValues>;
};

export default function EditInterestsFields({ form }: EditInterestsFieldsProps) {
    const [showAll, setShowAll] = useState(false);

    const interestsQuery = useInterests();
    const availableInterests = interestsQuery.data ?? [];

    return (
        <Controller
            name="interests"
            control={form.control}
            render={({ field, fieldState }) => {
                const selectedInterests = field.value ?? [];

                const { visibleInterests, hiddenInterestsCount } =
                    getVisibleInterests({
                        availableInterests,
                        selectedInterests,
                        showAll,
                        initialVisibleCount: INITIAL_VISIBLE_INTERESTS,
                    });

                const hasMoreInterests = hiddenInterestsCount > 0;

                function toggleInterest(interest: string) {
                    if (selectedInterests.includes(interest)) {
                        field.onChange(
                            selectedInterests.filter((item) => item !== interest)
                        );
                        return;
                    }

                    if (selectedInterests.length >= MAX_SELECTED_INTERESTS) {
                        return;
                    }

                    field.onChange([...selectedInterests, interest]);
                }

                return (
                    <Field data-invalid={fieldState.invalid}>
                        <FieldLabel>Interests</FieldLabel>

                        <FieldDescription>
                            Choose up to {MAX_SELECTED_INTERESTS} interests that describe you.
                        </FieldDescription>

                        <div className="flex flex-wrap gap-2">
                            {interestsQuery.isPending && (
                                <p className="text-sm text-muted-foreground">
                                    Loading interests...
                                </p>
                            )}

                            {interestsQuery.isError && (
                                <p className="text-sm text-destructive">
                                    Could not load interests.
                                </p>
                            )}

                            {!interestsQuery.isPending &&
                                !interestsQuery.isError &&
                                availableInterests.length === 0 && (
                                    <p className="text-sm text-muted-foreground">
                                        No interests available.
                                    </p>
                                )}

                            {visibleInterests.map((interest) => {
                                const selected = selectedInterests.includes(interest);
                                const disabled =
                                    !selected &&
                                    selectedInterests.length >= MAX_SELECTED_INTERESTS;

                                return (
                                    <InterestToggleButton
                                        key={interest}
                                        interest={interest}
                                        selected={selected}
                                        disabled={disabled}
                                        onToggle={toggleInterest}
                                    />
                                );
                            })}
                        </div>

                        {hasMoreInterests && (
                            <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                className="mt-2 px-0 text-muted-foreground"
                                onClick={() => setShowAll((value) => !value)}
                            >
                                {showAll
                                    ? "Show less"
                                    : `Show more (${hiddenInterestsCount})`}
                            </Button>
                        )}

                        <p className="mt-2 text-xs text-muted-foreground">
                            {selectedInterests.length}/{MAX_SELECTED_INTERESTS} selected
                        </p>

                        {fieldState.error && (
                            <FieldError errors={[fieldState.error]} />
                        )}
                    </Field>
                );
            }}
        />
    );
}