import { useState } from "react";
import {
    Controller,
    type Path,
    type FieldValues,
    type UseFormReturn
} from "react-hook-form";

import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/shared/ui/popover";

import {
    Field,
    FieldLabel,
    FieldError,
} from "@/shared/ui/field";

import { Calendar } from "@/shared/ui/calendar";
import { Button } from "@/shared/ui/button";
import { cn } from "@/shared/lib/utils";

type BirthdateFieldProps<TValues extends FieldValues> = {
    form: UseFormReturn<TValues>;
    name: Path<TValues>;
};

export default function BirthdateField<TValues extends FieldValues>({ 
    form,
    name
}: BirthdateFieldProps<TValues>) {
    const [dateOpen, setDateOpen] = useState(false);

    return (
        <Controller
            name={name}
            control={form.control}
            render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                    <FieldLabel>
                        Date of birth
                    </FieldLabel>

                    <Popover open={dateOpen} onOpenChange={setDateOpen}>
                        <PopoverTrigger asChild>
                            <Button
                                id="onb-date"
                                variant="outline"
                                animation='no'
                                aria-invalid={fieldState.invalid}
                                className={cn(
                                    "justify-start font-normal rounded-lg px-2.5",
                                    !field.value ? 'text-muted-foreground' : ''
                                )}
                            >
                                {field.value
                                    ? field.value.toLocaleDateString("en-GB", {
                                        day: "2-digit",
                                        month: "short",
                                        year: "numeric",
                                    })
                                    : "Select date"}
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent
                            className="w-auto overflow-hidden p-0"
                            align="start"
                        >
                            <Calendar
                                mode="single"
                                selected={field.value}
                                defaultMonth={new Date(new Date().getFullYear() - 18, 0)}
                                captionLayout="dropdown"
                                onSelect={(date) => {
                                    field.onChange(date);
                                    setDateOpen(false);
                                }}
                            />
                        </PopoverContent>
                    </Popover>
                    {fieldState.error && (
                        <FieldError errors={[fieldState.error]} />
                    )}
                </Field>
            )}
        />
    )
}
