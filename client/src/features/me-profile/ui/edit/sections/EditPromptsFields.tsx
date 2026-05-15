import { Controller, type UseFormReturn } from "react-hook-form";

import { Button } from "@/shared/ui/button";
import {
    Field,
    FieldDescription,
    FieldError,
    FieldLabel,
} from "@/shared/ui/field";
import { Textarea } from "@/shared/ui/textarea";

import type { EditProfileFormValues } from "../../../model/types";

const promptOptions = [
    "My ideal weekend looks like...",
    "A green flag I appreciate is...",
    "We'll get along if...",
];

type EditPromptsFieldsProps = {
    form: UseFormReturn<EditProfileFormValues>;
};

export default function EditPromptsFields({ form }: EditPromptsFieldsProps) {
    return (
        <Controller
            name="prompts"
            control={form.control}
            render={({ field, fieldState }) => {
                const prompts = field.value ?? [];

                function updatePromptAnswer(index: number, answer: string) {
                    const nextPrompts = [...prompts];

                    nextPrompts[index] = {
                        ...nextPrompts[index],
                        answer,
                    };

                    field.onChange(nextPrompts);
                }

                function addPrompt(question: string) {
                    if (prompts.length >= 3) return;

                    field.onChange([
                        ...prompts,
                        {
                            question,
                            answer: "",
                        },
                    ]);
                }

                function removePrompt(index: number) {
                    field.onChange(
                        prompts.filter((_, itemIndex) => itemIndex !== index)
                    );
                }

                return (
                    <Field data-invalid={fieldState.invalid}>
                        <FieldLabel>Prompts</FieldLabel>
                        <FieldDescription>
                            Answer up to 3 prompts to make your profile easier
                            to start a conversation with.
                        </FieldDescription>

                        <div className="space-y-3">
                            {prompts.map((prompt, index) => (
                                <div
                                    key={`${prompt.question}-${index}`}
                                    className="rounded-2xl border border-accent p-4"
                                >
                                    <div className="mb-2 flex items-start justify-between gap-3">
                                        <p className="text-sm font-medium">
                                            {prompt.question}
                                        </p>

                                        <Button
                                            type="button"
                                            size="sm"
                                            variant="ghost"
                                            onClick={() => removePrompt(index)}
                                        >
                                            Remove
                                        </Button>
                                    </div>

                                    <Textarea
                                        value={prompt.answer}
                                        placeholder="Write your answer..."
                                        onChange={(event) =>
                                            updatePromptAnswer(
                                                index,
                                                event.target.value
                                            )
                                        }
                                    />
                                </div>
                            ))}
                        </div>

                        {prompts.length < 3 && (
                            <div className="mt-3 flex flex-wrap gap-2">
                                {promptOptions.map((question) => {
                                    const alreadySelected = prompts.some(
                                        (prompt) => prompt.question === question
                                    );

                                    return (
                                        <Button
                                            key={question}
                                            type="button"
                                            size="sm"
                                            variant="outline"
                                            disabled={alreadySelected}
                                            onClick={() => addPrompt(question)}
                                        >
                                            {question}
                                        </Button>
                                    );
                                })}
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
