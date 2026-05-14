import { cn } from "@/shared/lib/utils";
import Logo from "@/shared/assets/logo-icon.svg?react";

type PageLoaderProps = {
    className?: string;
    label?: string;
};

export default function PageLoader({
    className,
    label,
}: PageLoaderProps) {
    return (
        <div
            className={cn(
                "flex h-[calc(100dvh-10rem)] sm:h-[calc(100dvh-16rem)] flex-col items-center justify-center gap-5",
                className
            )}
        >
            <div className="relative flex size-20 items-center justify-center">
                <div className="absolute inset-0 rounded-full bg-primary/20 blur-2xl animate-pulse" />

                <Logo className="relative size-22 animate-pulse drop-shadow-[0_0_18px_var(--primary)]" />
            </div>

            <div className="flex items-baseline text-sm font-medium text-muted-foreground">
                <span>Loading</span>

                <span className="ml-0.5 inline-flex w-5 justify-start">
                    <span className="animate-[ellipsis_1.4s_infinite] opacity-0">.</span>
                    <span className="animate-[ellipsis_1.4s_infinite] opacity-0 [animation-delay:0.2s]">.</span>
                    <span className="animate-[ellipsis_1.4s_infinite] opacity-0 [animation-delay:0.4s]">.</span>
                </span>
            </div>

            {label && (
                <p className="max-w-xs rounded-full border border-border/50 bg-background/30 px-4 py-1.5 text-center text-xs font-medium text-muted-foreground/75 shadow-sm backdrop-blur">
                    {label}
                </p>
            )}
        </div>
    );
}