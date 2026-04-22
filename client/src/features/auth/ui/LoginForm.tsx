import React, { useState } from "react";
import { DialogClose, DialogFooter } from "@/shared/ui/dialog";
import { Field, FieldGroup, FieldLabel, FieldDescription } from "@/shared/ui/field";
import { Input } from "@/shared/ui/input";
import { Button } from "@/shared/ui/button";
import { login } from "../api/login";

export default function LoginForm() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');

    const emailInvalid = email.length > 0 && (!email.includes("@") || !email.includes("."));
    const passwordInvalid = password.length > 0 && password.trim().length < 8;

    async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault();

        await login({ email, password });
    }

    return (
        <form onSubmit={handleSubmit} >
            <FieldGroup className="mb-4">
                <Field>
                    <FieldLabel htmlFor="email">
                        Email
                    </FieldLabel>
                    <Input
                        id="email"
                        name="email"
                        type='email'
                        placeholder="joe@gmail.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="email"
                        aria-invalid={emailInvalid}
                        required
                    />
                    {emailInvalid && (
                        <FieldDescription className="text-destructive!">
                            Please enter a valid email address.
                        </FieldDescription>
                    )}
                </Field>

                <Field>
                    <FieldLabel htmlFor="password">
                        Password
                    </FieldLabel>
                    <Input
                        id="password"
                        name="password"
                        type='password'
                        placeholder="Enter password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        aria-invalid={passwordInvalid}
                        required
                    />
                    {passwordInvalid && (
                        <FieldDescription className="text-destructive!">
                            Must be at least 8 characters.
                        </FieldDescription>
                    )}
                </Field>
            </FieldGroup>

            <DialogFooter className="bg-transparent border-foreground/40">
                <DialogClose asChild>
                    <Button variant='secondary'>Cancel</Button>
                </DialogClose>

                <Button type="submit" variant='primary'>
                    Sign in
                </Button>
            </DialogFooter>
        </form>
    );
}