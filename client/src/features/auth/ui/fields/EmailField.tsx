import {
    Controller,
    type Path,
    type FieldValues,
    type UseFormReturn
} from "react-hook-form";

import { Field, FieldLabel, FieldError } from "@/shared/ui/field";
import { Input } from "@/shared/ui/input";

type EmailFieldProps<TFormValues extends FieldValues> = {
    id: string;
    name: Path<TFormValues>;
    form: UseFormReturn<TFormValues>;
    disabled: boolean;
}

export default function EmailField<TFormValues extends FieldValues>({
    id,
    name,
    form,
    disabled
}: EmailFieldProps<TFormValues>) {
    return (
        <Controller
            name={name}
            control={form.control}
            render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={id}>
                        Email
                    </FieldLabel>

                    <Input
                        {...field}
                        id={id}
                        aria-invalid={fieldState.invalid}
                        placeholder='joe@gmail.com'
                        autoComplete='email'
                        disabled={disabled}
                    />

                    {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                    )}
                </Field>
            )}
        />
    );
}