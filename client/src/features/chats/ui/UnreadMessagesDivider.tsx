type UnreadMessagesDividerProps = {
    count?: number;
};

export default function UnreadMessagesDivider({ count }: UnreadMessagesDividerProps) {
    return (
        <div className="my-4 flex items-center gap-3 text-xs font-medium text-primary">
            <div className="h-px flex-1 bg-primary/30" />
            <span className="rounded-full border border-primary/25 bg-primary/10 px-3 py-1">
                Unread messages{count ? ` · ${count}` : ""}
            </span>
            <div className="h-px flex-1 bg-primary/30" />
        </div>
    );
}
