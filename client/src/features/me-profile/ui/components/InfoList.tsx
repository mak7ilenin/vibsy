type InfoListProps = {
    items: string[][];
};

export default function InfoList({ items }: InfoListProps) {
    return (
        <div className="space-y-3">
            {items.map(([label, value]) => (
                <div
                    key={label}
                    className="grid grid-cols-[130px_1fr] gap-4 text-sm sm:grid-cols-[150px_1fr]"
                >
                    <span className="text-muted-foreground">{label}</span>
                    <span className="font-medium">{value}</span>
                </div>
            ))}
        </div>
    );
}