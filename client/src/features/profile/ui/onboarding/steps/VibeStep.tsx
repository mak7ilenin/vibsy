import { Controller } from "react-hook-form";

import {
    Field,
    FieldTitle,
    FieldDescription,
    FieldGroup,
    FieldError,
} from "@/shared/ui/field";
import { Slider } from "@/shared/ui/slider";
import { cn } from "@/shared/lib/utils";

import SelectField from "../fields/SelectField";
import type { OnboardingStepProps } from '@/features/profile/model/types'

export default function VibeStep({ form }: OnboardingStepProps) {
    return (
        <FieldGroup>
            <SelectField
                form={form}
                name="vibe"
                label="Vibe"
                placeholder="How about alcohol?"
                items={[
                    { value: "no", label: "🤮 Naahh.." },
                    { value: "yes", label: "🍺 Hell yeah!" },
                    { value: "occasionally", label: "🤏 Occasionally" },
                ]}
            />

            <SelectField
                form={form}
                name="vibe"
                label="Vibe"
                placeholder="What's your vibe"
                items={[
                    { value: "locked_in", label: "🐐 Locked in" },
                    { value: "romantic", label: "❤️ Romantic" },
                    { value: "yapper", label: "🗣️ Yapper" },
                    { value: "nonchalant", label: "🥶 Nonchalant" },
                    { value: "main_character", label: "😎 Main Character" },
                    { value: "nerd", label: "🤓 Nerd" },
                ]}
            />

            <CortisolField form={form} />
        </FieldGroup>
    )
}

function CortisolField({ form }: OnboardingStepProps) {
    const cortisolToNumber = {
        low: 1,
        medium: 2,
        high: 3,
    } as const;

    const numberToCortisol = {
        1: "low",
        2: "medium",
        3: "high",
    } as const;

    return (
        <Controller
            name="cortisol"
            control={form.control}
            render={({ field, fieldState }) => {
                const value = cortisolToNumber[field.value ?? "medium"];

                const textColor =
                    value === 1
                        ? "text-green-500"
                        : value === 2
                            ? "text-orange-500"
                            : "text-red-500";

                const sliderColorClasses =
                    value === 1
                        ? "**:data-[slot=slider-range]:bg-green-500 **:data-[slot=slider-thumb]:bg-green-500 text-green-500"
                        : value === 2
                            ? "**:data-[slot=slider-range]:bg-orange-500 **:data-[slot=slider-thumb]:bg-orange-500 text-orange-500"
                            : "**:data-[slot=slider-range]:bg-red-500 **:data-[slot=slider-thumb]:bg-red-500 text-red-500";

                return (
                    <Field className="gap-1" data-invalid={fieldState.invalid}>
                        <FieldTitle>Cortisol</FieldTitle>

                        <Slider
                            value={[value]}
                            onValueChange={([newValue]) => {
                                field.onChange(
                                    numberToCortisol[newValue as 1 | 2 | 3]
                                );
                            }}
                            max={3}
                            min={1}
                            step={1}
                            className={cn(
                                "mt-3 mb-1",

                                "**:data-[slot=slider-range]:transition-colors",
                                "**:data-[slot=slider-range]:duration-600",

                                "**:data-[slot=slider-thumb]:transition-colors",
                                "**:data-[slot=slider-thumb]:duration-600",

                                sliderColorClasses
                            )}
                        />

                        <FieldDescription className="text-right capitalize">
                            <span
                                className={cn(
                                    "inline-block transition-colors duration-600",
                                    textColor,
                                    value === 3 && "animate-shake"
                                )}
                            >
                                {field.value ?? "medium"} cortisol
                            </span>
                        </FieldDescription>

                        {fieldState.error && (
                            <FieldError errors={[fieldState.error]} />
                        )}
                    </Field>
                );
            }}
        />
    );
}