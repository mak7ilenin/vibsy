type DashedBorderProps = {
    radius?: number;
    className?: string;
};

export default function AnimatedDashedBorder({
    radius = 16,
    className = "",
}: DashedBorderProps) {
    return (
        <svg
            className={`pointer-events-none absolute inset-0 size-full ${className}`}
            fill="none"
            aria-hidden="true"
        >
            <rect
                x="1"
                y="1"
                width="calc(100% - 2px)"
                height="calc(100% - 2px)"
                rx={radius}
                vectorEffect="non-scaling-stroke"
                className="
                    stroke-muted-foreground/50 stroke-2
                    [stroke-dasharray:6_6]
                    group-hover:stroke-primary
                    group-hover:animate-[dash_700ms_linear_infinite]
                    "
            />
        </svg>
    );
}