import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { useNavigate } from "react-router";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from 'zod';

import { EyeOffIcon } from "lucide-react";
import { EyeIcon } from "lucide-react";

import {
    Field,
    FieldError,
    FieldGroup,
    FieldLabel,
} from "@/shared/ui/field";
import {
    CardContent,
    CardFooter
} from "@/shared/ui/card";
import {
    InputGroup,
    InputGroupInput,
    InputGroupAddon,
} from "@/shared/ui/input-group";

import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { toast } from 'sonner';
import { Spinner } from '@/shared/ui/spinner';

import { register } from "../api";
import { registrationSchema } from "@/features/auth/model/schemas";
import type { RegistrationFormValues } from '@/features/auth/model/types';


export default function RegistrationForm() {
    const [pswVisibility, setPswVisibility] = useState(false);
    const [pswConfVisibility, setPswConfVisibility] = useState(false);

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
        control,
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
                        <Controller
                            name='email'
                            control={control}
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
                                        disabled={isSubmitting}
                                    />

                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />

                        <Controller
                            name='password'
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor='registrationPassword'>
                                        Password
                                    </FieldLabel>

                                    <InputGroup>
                                        <InputGroupInput
                                            {...field}
                                            id='registrationPassword'
                                            type={pswVisibility ? 'text' : 'password'}
                                            aria-invalid={fieldState.invalid}
                                            placeholder='Enter password'
                                            autoComplete='new-password'
                                            disabled={isSubmitting}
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

                        <Controller
                            name='confirmPassword'
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor='registrationConfirmPassword'>
                                        Confirm Password
                                    </FieldLabel>

                                    <InputGroup>
                                        <InputGroupInput
                                            {...field}
                                            id='registrationConfirmPassword'
                                            type={pswConfVisibility ? 'text' : 'password'}
                                            aria-invalid={fieldState.invalid}
                                            placeholder='Confirm password'
                                            autoComplete='new-password'
                                            disabled={isSubmitting}
                                        />
                                        <InputGroupAddon
                                            align="inline-end"
                                            className="cursor-pointer"
                                            onClick={() => setPswConfVisibility(!pswConfVisibility)}
                                        >
                                            {pswConfVisibility ? <EyeIcon /> : <EyeOffIcon />}
                                        </InputGroupAddon>
                                    </InputGroup>

                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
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
                    >
                        {isSubmitting && <Spinner />}
                        {isSubmitting ? 'Signing up..' : 'Sign up'}
                    </Button>
                </Field>
            </CardFooter>
        </>
    );
}
