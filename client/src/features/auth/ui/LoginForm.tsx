import { Link, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { toast } from 'sonner';
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";

import { cn } from "@/shared/lib/utils";
import { Button } from "@/shared/ui/button";
import { DialogClose, DialogFooter } from "@/shared/ui/dialog";
import { FieldGroup } from "@/shared/ui/field";
import { Spinner } from "@/shared/ui/spinner";

import { login, getMe } from "../api";
import { loginSchema, type LoginFormValues } from "@/features/auth/model/schemas";

import PasswordField from "./fields/PasswordField";
import EmailField from "./fields/EmailField";

type LoginFormProps = {
    onLockChange: (locked: boolean) => void;
    onOpenChange: (open: boolean) => void;
}

export default function LoginForm({ onLockChange, onOpenChange }: LoginFormProps) {
    const queryClient = useQueryClient();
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
        handleSubmit,
        formState: { isSubmitting, errors },
        setError,
        clearErrors
    } = form;

    async function onSubmit(data: LoginFormValues) {
        clearErrors('root');
        onLockChange(true);

        try {
            await login(data);

            await queryClient.fetchQuery({
                queryKey: ["me"],
                queryFn: getMe,
            });

            onOpenChange(false);
            navigate("/recommendations");

            toast.success("You have logged in successfully!");
        } catch (error) {
            const message = error instanceof Error ? error.message : "Login failed";
            setError('root', { message });
        } finally {
            onLockChange(false);
        }
    };

    return (
        <form noValidate id="login-form" onSubmit={handleSubmit(onSubmit)}>
            {errors.root?.message && (
                <div
                    className={cn(
                        'mb-4 px-3 py-2',
                        'rounded-md border border-destructive/25',
                        'bg-destructive/5',
                        'text-sm text-destructive'
                    )}
                >
                    {errors.root.message}
                </div>
            )}

            <FieldGroup className='mt-3'>
                <EmailField
                    form={form}
                    id="login-email"
                    name="email"
                />

                <PasswordField
                    id="login-password"
                    form={form}
                    name="password"
                    autoComplete="current-password"
                />
            </FieldGroup>

            <div className="my-2 text-right text-xs text-muted-foreground">
                Don't have an account?{" "}
                <Link
                    to="/sign-up"
                    onClick={() => onOpenChange(false)}
                    className={cn(
                        `text-primary font-medium hover:underline`,
                        isSubmitting && 'pointer-events-none opacity-50'
                    )}
                >
                    Sign up
                </Link>
            </div>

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