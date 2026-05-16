import { Card, CardContent } from "@/shared/ui/card";
import { cn } from "@/shared/lib/utils";

import type { Profile } from "@/entities/profile/model/types";
import {
    getProfileCompletion,
    getProfileCompletionItems,
    getProfileCompletionMessage
} from "@/features/me-profile/lib/completion";

import CircleProgress from "./CircleProgress";

type ProfileCompletionCardProps = {
    profile: Profile;
};

export default function ProfileCompletionCard({
    profile,
}: ProfileCompletionCardProps) {
    const completion = getProfileCompletion(profile);
    const completionItems = getProfileCompletionItems(profile);
    const completionMessage = getProfileCompletionMessage(completion);

    return (
        <Card className="hidden rounded-2xl lg:block">
            <CardContent>
                <h3 className="font-medium">Profile completion</h3>

                <div className="mt-4 flex items-center gap-4">
                    <CircleProgress value={completion} />

                    <div className="min-w-0 space-y-2!">
                        <p className="text-sm font-medium">
                            {completionMessage.title}
                        </p>
                        <p className="text-xs text-muted-foreground">
                            {completionMessage.description}
                        </p>
                    </div>
                </div>

                <div className="mt-4 space-y-2 text-sm">
                    {completionItems.map((item) => (
                        <CompletionItem key={item.label} done={item.done}>
                            {item.label}
                        </CompletionItem>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}

function CompletionItem({
    done,
    children,
}: {
    done?: boolean;
    children: React.ReactNode;
}) {
    return (
        <div className="flex items-center gap-2 text-xs">
            <span
                className={cn(
                    "size-3 rounded-full border",
                    done ? "border-primary bg-primary/50" : "border-muted-foreground/40"
                )}
            />

            <span className={cn(!done && "text-muted-foreground")}>
                {children}
            </span>
        </div>
    );
}