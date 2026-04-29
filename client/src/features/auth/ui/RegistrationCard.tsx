import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardAction,
} from "@/shared/ui/card";
import { Button } from "@/shared/ui/button";

import RegistrationForm from "@/features/auth/ui/RegistrationForm";

type RegistrationCardProps = { openLogin: () => void }

export default function RegistrationCard({ openLogin }: RegistrationCardProps) {
    return (
        <Card className="w-full max-w-sm mx-auto">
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
