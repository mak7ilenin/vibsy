import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

import { EyeOffIcon } from "lucide-react";
import { EyeIcon } from "lucide-react";

import { DialogClose, DialogFooter } from "@/shared/ui/dialog";
import { Field, FieldGroup, FieldLabel, FieldError } from "@/shared/ui/field";
import { InputGroup, InputGroupInput, InputGroupAddon, } from "@/shared/ui/input-group";
import { Input } from "@/shared/ui/input";
import { Button } from "@/shared/ui/button";
import { Spinner } from "@/shared/ui/spinner";
import { toast } from 'sonner';
import { cn } from "@/shared/lib/utils";

import { login } from "../api";
import { loginSchema } from "@/features/auth/model/schemas";
import type { LoginFormValues, LoginFormProps } from '@/features/auth/model/types';

export default function LoginForm({ onSubmittingChange }: LoginFormProps) {
    const [passwordVisibility, setPasswordVisibility] = useState(false);
    const navigate = useNavigate();

    const form = useForm<LoginFormValues>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "",
            password: "",
        },
        mode: "onSubmit",
    });

    const {
        control,
        handleSubmit,
        formState: { isSubmitting, errors },
        setError,
    } = form;

    async function onSubmit(data: LoginFormValues) {
        onSubmittingChange?.(true);

        try {
            const res = await login({
                email: data.email,
                password: data.password,
            });

            console.log(res);

            toast.success("You have logged in successfully!");
            navigate("/");
        } catch (error) {
            const message = error instanceof Error ? error.message : "Login failed";
            setError('root', { message });
        } finally {
            onSubmittingChange?.(false);
        }
    }

    return (
        <form noValidate id="login-form" onSubmit={handleSubmit(onSubmit)}>

            {errors.root?.message && (
                <div className="mb-4! rounded-md border border-destructive/25 bg-destructive/5 px-3 py-2 text-sm text-destructive">
                    {errors.root.message}
                </div>
            )}

            <FieldGroup>
                <Controller
                    name="email"
                    control={control}
                    render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor="login-email">Email</FieldLabel>
                            <Input
                                {...field}
                                id="login-email"
                                type="email"
                                placeholder="joe@gmail.com"
                                autoComplete="email"
                                aria-invalid={fieldState.invalid}
                                disabled={isSubmitting}
                            />
                            {fieldState.invalid && (
                                <FieldError errors={[fieldState.error]} />
                            )}
                        </Field>
                    )}
                />

                <Controller
                    name="password"
                    control={control}
                    render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor="login-password">Password</FieldLabel>

                            <InputGroup>
                                <InputGroupInput
                                    {...field}
                                    id="login-password"
                                    type={passwordVisibility ? 'text' : 'password'}
                                    placeholder="Enter password"
                                    autoComplete="current-password"
                                    aria-invalid={fieldState.invalid}
                                    disabled={isSubmitting}
                                />
                                <InputGroupAddon
                                    align="inline-end"
                                    className="cursor-pointer"
                                    onClick={() => setPasswordVisibility(!passwordVisibility)}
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
            </FieldGroup>

            <p className="my-2! text-right text-xs text-muted-foreground">
                Don't have an account?{" "}
                <DialogClose asChild>
                    <Link
                        to="/sign-up"
                        className={cn(
                            `text-primary font-medium hover:underline`,
                            isSubmitting && 'pointer-events-none opacity-50'
                        )}
                    >
                        Sign up
                    </Link>
                </DialogClose>
            </p>

            <DialogFooter>
                <DialogClose asChild>
                    <Button disabled={isSubmitting} type="button" variant="secondary">
                        Cancel
                    </Button>
                </DialogClose>

                <Button
                    type="submit"
                    variant="primary"
                    disabled={isSubmitting}
                    className="flex items-center gap-2"
                >
                    {isSubmitting && <Spinner />}
                    {isSubmitting ? "Signing in.." : "Sign in"}
                </Button>
            </DialogFooter>
        </form>
    );
}