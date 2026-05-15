import {
    Controller,
    type FieldValues,
    type Path,
    type UseFormReturn,
} from "react-hook-form";

import {
    Field,
    FieldError,
    FieldLabel,
    FieldDescription,
} from '@/shared/ui/field';
import {
    InputGroup,
    InputGroupAddon,
    InputGroupText,
    InputGroupTextarea,
} from '@/shared/ui/input-group';
import { cn } from '@/shared/lib/utils';

type TextareaFieldProps<TValues extends FieldValues> = {
    form: UseFormReturn<TValues>;
    name: Path<TValues>;
    label: string;
    placeholder: string;
    description?: string;
    maxLength: number;
}

export default function TextareaField<TValues extends FieldValues>({
    form,
    name,
    label,
    description,
    placeholder,
    maxLength
}: TextareaFieldProps<TValues>) {
    const id = `onb-${name}`;

    return (
        <Controller
            name={name}
            control={form.control}
            render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={id}>{label}</FieldLabel>

                    {description && (
                        <FieldDescription>{description}</FieldDescription>
                    )}

                    <InputGroup>
                        <InputGroupTextarea
                            {...field}
                            id={id}
                            placeholder={placeholder}
                            aria-invalid={fieldState.invalid}
                        />
                        <InputGroupAddon className='justify-end' align="block-end">
                            <InputGroupText className={cn(
                                'text-xs',
                                fieldState.invalid && 'text-destructive'
                            )}
                            >
                                {field.value?.length || 0}/{maxLength}
                            </InputGroupText>
                        </InputGroupAddon>
                    </InputGroup>

                    {fieldState.error && (
                        <FieldError errors={[fieldState.error]} />
                    )}
                </Field>
            )}
        />
    );
}