import { Controller } from "react-hook-form";

import {
    Field,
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

import type { OnboardingStepProps } from '@/features/profile/model/types'
import CortisolField from "../fields/CortisolField";

export default function VibeStep({ form }: OnboardingStepProps) {
    return (
        <FieldGroup>
            <Controller
                name="vibe"
                control={form.control}
                render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor="onb-vibe">Vibe</FieldLabel>

                        <Select
                            value={field.value ?? ''}
                            onValueChange={field.onChange}
                        >
                            <SelectTrigger id="onb-vibe" aria-invalid={fieldState.invalid}>
                                <SelectValue placeholder="What's your vibe" />
                            </SelectTrigger>

                            <SelectContent>
                                <SelectItem value="locked_in">🐐 Locked in</SelectItem>
                                <SelectItem value="romantic">❤️ Romantic</SelectItem>
                                <SelectItem value="yapper">🗣️ Yapper</SelectItem>
                                <SelectItem value="nonchalant">🥶 Nonchalant</SelectItem>
                                <SelectItem value="main_character">😎 Main Character</SelectItem>
                                <SelectItem value="nerd">🤓 Nerd</SelectItem>
                            </SelectContent>
                        </Select>

                        {fieldState.error && (
                            <FieldError errors={[fieldState.error]} />
                        )}
                    </Field>
                )}
            />

            <CortisolField form={form} />
        </FieldGroup>
    )
}
