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

type OnboardingCardProps = {
    step: number;
    maxSteps: number;
    progress: number;
    title: string;
    description?: string;
    children: React.ReactNode;
    footer: React.ReactNode;

    /* Props for stepper
        steps: typeof onboardingSteps;
        currentStep: number;
        maxReachedStep: number;
        onStepClick: (step: number) => void;
    */
}

export default function OnboardingCard({
    step,
    maxSteps,
    progress,
    title,
    description,
    children,
    footer,
}: OnboardingCardProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-xl font-heading font-semibold">
                    {title}
                </CardTitle>

                {description && <CardDescription>{description}</CardDescription>}

                <CardAction>
                    <Badge variant='secondary' className="text-sm">
                        Step {step} of {maxSteps}
                    </Badge>
                    <Progress value={progress} id="onboarding-progress" className="h-1 mt-3" />
                </CardAction>

            </CardHeader>

            <CardContent>{children}</CardContent>

            <CardFooter className="justify-end flex-col-reverse xs:flex-row">
                {footer}
            </CardFooter>
        </Card>
    )
}
