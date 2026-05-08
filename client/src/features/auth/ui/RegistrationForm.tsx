import { useState } from "react";
import { useForm, Controller, type UseFormReturn } from "react-hook-form";
import { useNavigate } from "react-router";
import { EyeOffIcon, EyeIcon } from "lucide-react";
import { toast } from 'sonner';
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from 'zod';

import { CardContent, CardFooter } from "@/shared/ui/card";
import { Field, FieldError, FieldGroup, FieldLabel, } from "@/shared/ui/field";
import { InputGroup, InputGroupInput, InputGroupAddon, } from "@/shared/ui/input-group";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Spinner } from '@/shared/ui/spinner';

import { register } from "../api";
import { registrationSchema } from "@/features/auth/model/schemas";

type RegistrationFormValues = z.infer<typeof registrationSchema>;
type RegistrationFormHook = { form: UseFormReturn<RegistrationFormValues> }
type PasswordFieldProps = RegistrationFormHook & {
    name: 'password' | 'confirmPassword';
    placeholder: string;
    label: string;
}

export default function RegistrationForm() {
    const navigate = useNavigate();

    const form = useForm<z.infer<typeof registrationSchema>>({
        resolver: zodResolver(registrationSchema),
        defaultValues: {
            email: '',
            password: '',
            confirmPassword: '',
        },
        mode: 'onSubmit',
    });

    const {
        handleSubmit,
        reset,
        setError,
        formState: { isSubmitting, errors },
    } = form;

    async function onSubmit(data: RegistrationFormValues) {
        try {
            await register({
                email: data.email,
                password: data.password,
            });

            toast.success("You have registered successfully!");
            navigate("/onboarding");
        } catch (error) {
            const message = error instanceof Error ? error.message : "Registration failed";
            setError('root', { message });
        }
    }

    return (
        <>
            <CardContent>
                <form noValidate id='registration-form' onSubmit={handleSubmit(onSubmit)}>
                    {errors.root?.message && (
                        <div className="mb-4! rounded-md border border-destructive/25 bg-destructive/5 px-3 py-2 text-sm text-destructive">
                            {errors.root.message}
                        </div>
                    )}

                    <FieldGroup>
                        <EmailField form={form} />
                        <PasswordField
                            form={form}
                            name="password"
                            label="Password"
                            placeholder="Enter password"
                        />
                        <PasswordField
                            form={form}
                            name="confirmPassword"
                            label="Confirm password"
                            placeholder="Confirm password"
                        />
                    </FieldGroup>
                </form>
            </CardContent>

            <CardFooter>
                <Field className='justify-end flex-col-reverse xs:flex-row' orientation='horizontal'>
                    <Button
                        size='md'
                        type='button'
                        variant='secondary'
                        className='w-full xs:w-auto'
                        disabled={isSubmitting}
                        onClick={() => reset()}
                    >
                        Reset
                    </Button>

                    <Button
                        size='md'
                        type='submit'
                        variant='primary'
                        className='w-full xs:w-auto'
                        form='registration-form'
                        disabled={isSubmitting}
                    >
                        {isSubmitting && <Spinner />}
                        {isSubmitting ? 'Signing up..' : 'Sign up'}
                    </Button>
                </Field>
            </CardFooter>
        </>
    );
}

function EmailField({ form }: RegistrationFormHook) {
    return (
        <Controller
            name='email'
            control={form.control}
            render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor='registrationEmail'>
                        Email
                    </FieldLabel>

                    <Input
                        {...field}
                        id='registrationEmail'
                        aria-invalid={fieldState.invalid}
                        placeholder='joe@gmail.com'
                        autoComplete='email'
                        disabled={form.formState.isSubmitting}
                    />

                    {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                    )}
                </Field>
            )}
        />
    );
}

function PasswordField({
    form,
    name,
    label,
    placeholder,
}: PasswordFieldProps) {
    const [pswVisibility, setPswVisibility] = useState(false);
    const id = `registration-${name}`;

    return (
        <Controller
            name={name}
            control={form.control}
            render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={id}>{label}</FieldLabel>

                    <InputGroup>
                        <InputGroupInput
                            {...field}
                            id={id}
                            type={pswVisibility ? 'text' : 'password'}
                            aria-invalid={fieldState.invalid}
                            placeholder={placeholder}
                            autoComplete='new-password'
                            disabled={form.formState.isSubmitting}
                        />
                        <InputGroupAddon
                            align="inline-end"
                            className="cursor-pointer"
                            onClick={() => setPswVisibility(!pswVisibility)}
                        >
                            {pswVisibility ? <EyeIcon /> : <EyeOffIcon />}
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