import { cn } from "@/shared/lib/utils";

import { formatMessageTime } from "../lib/formatMessageTime";
import type { ChatMessageDto } from "../model/types";

type MessageBubbleProps = {
    message: ChatMessageDto;
    isOwn: boolean;
};

export default function MessageBubble({ message, isOwn }: MessageBubbleProps) {
    return (
        <div className={cn("flex min-w-0", isOwn ? "justify-end" : "justify-start")}>
            <div
                className={cn(
                    "flex max-w-[82%] min-w-0 flex-col gap-1.5 rounded-2xl px-3.5 py-2.5 shadow-sm sm:max-w-[70%]",
                    isOwn
                        ? "rounded-br-md bg-primary text-primary-foreground"
                        : "rounded-bl-md border border-border/70 bg-muted/70 text-foreground"
                )}
            >
                <div className="min-w-0 whitespace-pre-wrap wrap-break-word text-sm leading-6">
                    {message.content}
                </div>
                <div
                    className={cn(
                        "text-[0.68rem] leading-none",
                        isOwn ? "text-primary-foreground/75" : "text-muted-foreground"
                    )}
                >
                    {formatMessageTime(message.createdAt)}
                </div>
            </div>
        </div>
    );
}
