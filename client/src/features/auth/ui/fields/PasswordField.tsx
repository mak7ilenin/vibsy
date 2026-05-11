import { useState } from "react";
import {
    Controller,
    type Path,
    type FieldValues,
    type UseFormReturn,
} from "react-hook-form";
import { EyeOffIcon, EyeIcon } from "lucide-react";

import { Field, FieldLabel, FieldError } from "@/shared/ui/field";
import { InputGroup, InputGroupInput, InputGroupAddon, } from "@/shared/ui/input-group";

type PasswordFieldProps<TFormValues extends FieldValues> = {
    id: string;
    form: UseFormReturn<TFormValues>;
    name: Extract<Path<TFormValues>, 'password' | 'confirmPassword'>;
    autoComplete: "current-password" | "new-password";
    disabled: boolean;
}

export default function PasswordField<TFormValues extends FieldValues>({
    id,
    form,
    name,
    autoComplete,
    disabled
}: PasswordFieldProps<TFormValues>) {
    const [passwordVisibility, setPasswordVisibility] = useState(false);

    const variants = {
        password: {
            label: "Password",
            placeholder: "Enter password",
        },
        confirmPassword: {
            label: "Confirm password",
            placeholder: "Confirm password",
        },
    } as const;

    const passwordVariant = variants[name];

    return (
        <Controller
            name={name}
            control={form.control}
            render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={id}>
                        {passwordVariant.label}
                    </FieldLabel>

                    <InputGroup>
                        <InputGroupInput
                            {...field}
                            id={id}
                            type={passwordVisibility ? 'text' : 'password'}
                            placeholder={passwordVariant.placeholder}
                            autoComplete={autoComplete}
                            aria-invalid={fieldState.invalid}
                            disabled={disabled}
                        />
                        <InputGroupAddon
                            align="inline-end"
                            className="cursor-pointer"
                            onClick={() => setPasswordVisibility(!passwordVisibility)}
                            hidden={disabled}
                        >
                            {passwordVisibility ? <EyeIcon /> : <EyeOffIcon />}
                        </InputGroupAddon>
                    </InputGroup>

                    {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                    )}
                </Field>
            )}
        />
    );
}