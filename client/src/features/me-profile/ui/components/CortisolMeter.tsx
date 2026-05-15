import type { Cortisol } from "@/entities/profile/model/types";

type CortisolMeterProps = {
    value: Cortisol;
};

export default function CortisolMeter({ value }: CortisolMeterProps) {
    const angleMap: Record<Cortisol, number> = {
        low: -160,
        medium: -90,
        high: -20,
    };

    const angle = angleMap[value];
    const arcPath = "M 30 100 A 80 80 0 0 1 190 100";
    const arcLength = 155;
    const gap = 5;
    const segment = (arcLength - gap * 2) / 3;

    return (
        <div className="flex flex-col items-center">
            <div className="relative h-24 w-48">
                <svg
                    viewBox="0 0 220 120"
                    className="h-full w-full overflow-visible"
                >
                    <path
                        d={arcPath}
                        pathLength={arcLength}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="18"
                        strokeLinecap="round"
                        strokeDasharray={`${segment} ${arcLength}`}
                        strokeDashoffset="0"
                        className="text-emerald-500"
                    />

                    <path
                        d={arcPath}
                        pathLength={arcLength}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="18"
                        strokeLinecap="round"
                        strokeDasharray={`${segment} ${arcLength}`}
                        strokeDashoffset={-(segment + gap)}
                        className="text-amber-400"
                    />

                    <path
                        d={arcPath}
                        pathLength={arcLength}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="18"
                        strokeLinecap="round"
                        strokeDasharray={`${segment} ${arcLength}`}
                        strokeDashoffset={-(segment * 2 + gap * 2)}
                        className="text-rose-500"
                    />

                    <g transform={`translate(110 100) rotate(${angle})`}>
                        <line
                            x1="0"
                            y1="0"
                            x2="62"
                            y2="0"
                            stroke="currentColor"
                            strokeWidth="6"
                            strokeLinecap="round"
                            className="text-primary"
                        />
                    </g>

                    <circle cx="110" cy="100" r="11" className="fill-primary" />
                </svg>
            </div>

            <div className="-mt-1 grid w-full grid-cols-3 px-2 text-xs text-muted-foreground">
                <span className="text-left">Low</span>
                <span className="text-center">Medium</span>
                <span className="text-right">High</span>
            </div>
        </div>
    );
}