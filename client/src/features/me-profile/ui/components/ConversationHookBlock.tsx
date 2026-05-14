import { Plus } from "lucide-react";
import { Button } from "@/shared/ui/button";

export default function ConversationHookBlock({ value }: { value?: string }) {
    if (value?.trim()) {
        return (
            <div className="rounded-2xl bg-muted/25 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Conversation hook
                </p>

                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {value}
                </p>
            </div>
        );
    }

    return (
        <div className="rounded-2xl bg-muted/25 p-4">
            <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Conversation hook
                </p>

                <Button size="icon" variant="ghost" className="size-8">
                    <Plus className="size-4" />
                </Button>
            </div>

            <p className="mt-2! text-sm leading-6 text-muted-foreground">
                Give others an easy way to start a conversation.
            </p>
        </div>
    );
}