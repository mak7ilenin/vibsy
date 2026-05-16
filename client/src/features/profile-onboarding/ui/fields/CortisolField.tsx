import {
    Controller,
    type Path,
    type FieldValues,
    type UseFormReturn
} from "react-hook-form";

import {
    Field,
    FieldTitle,
    FieldDescription,
    FieldError,
} from "@/shared/ui/field";
import { Slider } from "@/shared/ui/slider";
import { cn } from "@/shared/lib/utils";

import type { Cortisol } from "@/entities/profile/model/types";

type CortisolNumber = 1 | 2 | 3;

type CortisolFieldProps<TValues extends FieldValues> = {
    form: UseFormReturn<TValues>;
    name: Path<TValues>;
};

const cortisolToNumber: Record<Cortisol, CortisolNumber> = {
    low: 1,
    medium: 2,
    high: 3,
};

const numberToCortisol: Record<CortisolNumber, Cortisol> = {
    1: "low",
    2: "medium",
    3: "high",
};

export default function CortisolField<TValues extends FieldValues>({
    form,
    name
}: CortisolFieldProps<TValues>) {
    return (
        <Controller
            name={name}
            control={form.control}
            render={({ field, fieldState }) => {
                const cortisol = (field.value ?? "medium") as Cortisol;
                const value: CortisolNumber = cortisolToNumber[cortisol];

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

                function handleValueChange([newValue]: number[]) {
                    field.onChange(numberToCortisol[newValue as CortisolNumber]);
                }

                return (
                    <Field className="gap-1" data-invalid={fieldState.invalid}>
                        <FieldTitle>Cortisol</FieldTitle>

                        <Slider
                            value={[value]}
                            onValueChange={handleValueChange}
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