import { MessageCircleIcon } from "lucide-react";

type EmptyChatStateProps = {
    title: string;
    description: string;
};

export default function EmptyChatState({ title, description }: EmptyChatStateProps) {
    return (
        <div className="flex min-h-64 flex-1 flex-col items-center justify-center px-6 py-10 text-center">
            <div className="mb-4 rounded-full border border-border/70 bg-muted/40 p-4">
                <MessageCircleIcon className="size-7 text-muted-foreground" />
            </div>
            <h2 className="text-base font-semibold">{title}</h2>
            <div className="mt-2 max-w-sm text-sm text-muted-foreground">
                {description}
            </div>
        </div>
    );
}
