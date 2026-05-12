import type { ElementType } from "react";

type RecommendationDetail = {
    icon: ElementType;
    label: string;
    value: string;
};

type RecommendationProfileDetailsProps = {
    details: RecommendationDetail[];
};

type DetailRowProps = RecommendationDetail;

function DetailRow({ icon: Icon, label, value }: DetailRowProps) {
    return (
        <div className="flex items-center justify-between gap-4 py-1.5">
            <div className="flex min-w-0 items-center gap-2 text-sm text-muted-foreground">
                <Icon className="size-3.5 shrink-0" />
                <span>{label}</span>
            </div>

            <span className="text-right text-sm font-medium text-foreground">
                {value}
            </span>
        </div>
    );
}

export default function RecommendationProfileDetails({
    details,
}: RecommendationProfileDetailsProps) {
    return (
        <section className="mt-4">
            <div className="flex items-center justify-between gap-4">
                <h3 className="text-base font-semibold">Little details</h3>

                <span className="text-xs text-muted-foreground">
                    Lifestyle basics
                </span>
            </div>

            <div className="mt-1 divide-y divide-border/60">
                {details.map((item) => (
                    <DetailRow
                        key={item.label}
                        icon={item.icon}
                        label={item.label}
                        value={item.value}
                    />
                ))}
            </div>
        </section>
    );
}