import {
    Card,
    CardHeader,
    CardTitle,
    CardContent,
    CardFooter,
    CardDescription,
    CardAction
} from "@/shared/ui/card";
import { Badge } from "@/shared/ui/badge";
import { Progress } from "@/shared/ui/progress";

import type { OnboardingCardProps } from "@/features/profile/model/types";

export default function OnboardingCard({
    step,
    maxSteps,
    progress,
    title,
    description,
    content,
    footer,
}: OnboardingCardProps) {
    return (
        <Card className="w-full max-w-sm mx-auto mt-10">
            <CardHeader>
                <CardTitle className="text-xl font-heading font-semibold">
                    {title}
                </CardTitle>

                {description && (
                    <CardDescription>{description}</CardDescription>
                )}

                <CardAction>
                    <Badge variant='secondary' className="text-sm">
                        Step {step} of {maxSteps}
                    </Badge>
                    <Progress value={progress} id="onboarding-progress" className="h-1 mt-3" />
                </CardAction>

            </CardHeader>

            <CardContent>{content}</CardContent>

            <CardFooter className="justify-end flex-col-reverse xs:flex-row">
                {footer}
            </CardFooter>
        </Card>
    )
}
