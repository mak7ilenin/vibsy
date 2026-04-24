import { useOutletContext } from "react-router";

import { Button } from "@/shared/ui/button";
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardAction,
    CardContent,
} from "@/shared/ui/card";

import RegistrationForm from "@/features/auth/ui/RegistrationForm";

export default function RegistrationPage() {
    const { openLogin } = useOutletContext<{ openLogin: () => void }>();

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

            <CardContent>
                <RegistrationForm />
            </CardContent>

        </Card>
    )
}
