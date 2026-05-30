import { MessageCircle } from "lucide-react";
import { useNavigate } from "react-router";

import { Button } from "@/shared/ui/button";

type ChatsButtonProps = {
    unreadCount?: number;
};

export default function ChatsButton({ unreadCount = 0 }: ChatsButtonProps) {
    const navigate = useNavigate();
    const hasUnread = unreadCount > 0;

    return (
        <Button
            variant="secondary"
            size="icon-lg"
            className="group relative"
            onClick={() => navigate("/chats")}
            aria-label={
                hasUnread
                    ? `Open chats, ${unreadCount} unread messages`
                    : "Open chats"
            }
        >
            <MessageCircle
                size={22}
                strokeWidth={2}
                className="w-full transition-all group-hover:text-primary"
            />

            {hasUnread && (
                <span className="absolute -right-1 -top-1 flex min-h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-[0.65rem] font-bold leading-none text-primary-foreground">
                    {unreadCount > 9 ? "9+" : unreadCount}
                </span>
            )}
        </Button>
    );
}