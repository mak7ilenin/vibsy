import { Controller } from "react-hook-form";

import {
    Field,
    FieldError,
    FieldTitle,
    FieldDescription,
} from "@/shared/ui/field";
import { Slider } from "@/shared/ui/slider";
import { cn } from "@/shared/lib/utils";

import type { OnboardingStepProps } from '@/features/profile/model/types';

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

export default function CortisolField({ form }: OnboardingStepProps) {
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