import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { toast } from 'sonner';
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient, useMutation } from "@tanstack/react-query";

import { CardContent, CardFooter } from "@/shared/ui/card";
import { Field, FieldGroup } from "@/shared/ui/field";
import { Button } from "@/shared/ui/button";
import { Spinner } from '@/shared/ui/spinner';

import { register, login, type AuthPayload } from "../api";
import { registrationSchema, type RegistrationFormValues } from "@/features/auth/model/schemas";
import { getErrorMessage } from "@/shared/api/errors";

import PasswordField from "./fields/PasswordField";
import EmailField from "./fields/EmailField";

export default function RegistrationForm() {
    const queryClient = useQueryClient();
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
        formState: { errors },
    } = form;

    const registerMutation = useMutation({
        mutationFn: async (payload: AuthPayload) => {
            await register(payload);
            return login(payload);
        },
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ["me"] });

            toast.success("You have registered successfully!");
            navigate("/onboarding");
        },
        onError: (error) => {
            setError('root', { message: getErrorMessage(error) });
        },
    });

    const isLoading = registerMutation.isPending;

    async function onSubmit(data: RegistrationFormValues) {
        const payload: AuthPayload = {
            email: data.email,
            password: data.password
        };

        registerMutation.mutate(payload);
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
                            disabled={isLoading}
                        />

                        <PasswordField
                            form={form}
                            name="password"
                            id="registrationPassword"
                            autoComplete="new-password"
                            disabled={isLoading}
                        />

                        <PasswordField
                            form={form}
                            name="confirmPassword"
                            id="registrationConfirmPassword"
                            autoComplete="new-password"
                            disabled={isLoading}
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
                        disabled={isLoading}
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
                        disabled={isLoading}
                    >
                        {isLoading && <Spinner />}
                        {isLoading ? 'Signing up..' : 'Sign up'}
                    </Button>
                </Field>
            </CardFooter>
        </>
    );
}