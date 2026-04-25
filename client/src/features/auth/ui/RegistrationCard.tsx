import { Button } from "@/shared/ui/button";
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardAction,
} from "@/shared/ui/card";

import RegistrationForm from "@/features/auth/ui/RegistrationForm";
import type { RegistrationCardProps } from "@/features/auth/model/types";

export default function RegistrationCard({ openLogin }: RegistrationCardProps) {
    return (
        <Card className="w-full max-w-sm mx-auto mt-10">
            <CardHeader>
                <CardTitle className="text-xl font-heading font-semibold">
                    Create your account
                </CardTitle>

                <CardDescription>
                    Join and start your vibe.
                </CardDescription>

                <CardAction>
                    <Button onClick={openLogin} variant="link" size='sm'>
                        Sign in
                    </Button>
                </CardAction>
            </CardHeader>

            <RegistrationForm />

        </Card>
    )
}
