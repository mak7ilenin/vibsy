import { Link, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { toast } from 'sonner';
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient, useMutation } from "@tanstack/react-query";

import { cn } from "@/shared/lib/utils";
import { Button } from "@/shared/ui/button";
import { DialogClose, DialogFooter } from "@/shared/ui/dialog";
import { FieldGroup } from "@/shared/ui/field";
import { Spinner } from "@/shared/ui/spinner";

import { login, getMe } from "../api";
import { loginSchema, type LoginFormValues } from "@/features/auth/model/schemas";
import { getErrorMessage } from "@/shared/api/errors";

import PasswordField from "./fields/PasswordField";
import EmailField from "./fields/EmailField";

type LoginFormProps = {
    onLockChange: (locked: boolean) => void;
    onClose: () => void;
}

export default function LoginForm({ onLockChange, onClose }: LoginFormProps) {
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
        formState: { errors },
        setError,
        clearErrors
    } = form;

    const loginMutation = useMutation({
        mutationFn: login,
    });

    const isLoading = loginMutation.isPending;

    async function onSubmit(data: LoginFormValues) {
        clearErrors("root");
        onLockChange(true);

        try {
            await loginMutation.mutateAsync(data);

            await queryClient.fetchQuery({
                queryKey: ["me"],
                queryFn: getMe,
            });

            onClose();
            navigate("/recommendations");

            toast.success("You have logged in successfully!");
        } catch (error) {
            setError("root", {
                message: getErrorMessage(error),
            });
        } finally {
            onLockChange(false);
        }
    }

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
                    disabled={isLoading}
                />

                <PasswordField
                    id="login-password"
                    form={form}
                    name="password"
                    autoComplete="current-password"
                    disabled={isLoading}
                />
            </FieldGroup>

            <div className="my-2 text-right text-xs text-muted-foreground">
                Don't have an account?{" "}
                <Link
                    to="/sign-up"
                    onClick={onClose}
                    className={cn(
                        `text-primary font-medium hover:underline`,
                        isLoading && 'pointer-events-none opacity-50'
                    )}
                >
                    Sign up
                </Link>
            </div>

            <DialogFooter>
                <DialogClose asChild>
                    <Button disabled={isLoading} type="button" variant="secondary">
                        Cancel
                    </Button>
                </DialogClose>

                <Button
                    type="submit"
                    variant="primary"
                    disabled={isLoading}
                    className="flex items-center gap-2"
                >
                    {isLoading && <Spinner />}
                    {isLoading ? "Signing in.." : "Sign in"}
                </Button>
            </DialogFooter>
        </form>
    );
}