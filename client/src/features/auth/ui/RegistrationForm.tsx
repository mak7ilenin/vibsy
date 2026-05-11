import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { toast } from 'sonner';
import { zodResolver } from "@hookform/resolvers/zod";

import { CardContent, CardFooter } from "@/shared/ui/card";
import { Field, FieldGroup } from "@/shared/ui/field";
import { Button } from "@/shared/ui/button";
import { Spinner } from '@/shared/ui/spinner';

import { register } from "../api";
import { registrationSchema, type RegistrationFormValues } from "@/features/auth/model/schemas";

import PasswordField from "./fields/PasswordField";
import EmailField from "./fields/EmailField";

export default function RegistrationForm() {
    const navigate = useNavigate();

    const form = useForm<RegistrationFormValues>({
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
            await register(data);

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
                        <EmailField
                            form={form}
                            name="email"
                            id="registrationEmail"
                        />

                        <PasswordField
                            form={form}
                            name="password"
                            id="registrationPassword"
                            autoComplete="new-password"
                        />

                        <PasswordField
                            form={form}
                            name="confirmPassword"
                            id="registrationConfirmPassword"
                            autoComplete="new-password"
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