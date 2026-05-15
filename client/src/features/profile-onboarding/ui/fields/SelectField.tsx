import {
    Controller,
    type Path,
    type FieldValues,
    type UseFormReturn
} from "react-hook-form";

import {
    Select,
    SelectContent,
    SelectTrigger,
    SelectValue,
    SelectItem
} from "@/shared/ui/select";
import { Field, FieldLabel, FieldError } from "@/shared/ui/field";

type SelectFieldProps<TValues extends FieldValues> = {
    form: UseFormReturn<TValues>;
    name: Path<TValues>;
    label: string;
    placeholder: string;
    items: { value: string; label: string }[];
};

export default function SelectField<TValues extends FieldValues>({
    form,
    name,
    label,
    placeholder,
    items,
}: SelectFieldProps<TValues>) {
    const id = `onb-${name}`;

    return (
        <Controller
            name={name}
            control={form.control}
            render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={id}>{label}</FieldLabel>

                    <Select
                        value={String(field.value ?? "")}
                        onValueChange={field.onChange}
                    >
                        <SelectTrigger id={id} aria-invalid={fieldState.invalid}>
                            <SelectValue placeholder={placeholder} />
                        </SelectTrigger>

                        <SelectContent>
                            {items.map((item) => (
                                <SelectItem key={item.value} value={item.value}>
                                    {item.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>

                    {fieldState.error && <FieldError errors={[fieldState.error]} />}
                </Field>
            )}
        />
    );
}