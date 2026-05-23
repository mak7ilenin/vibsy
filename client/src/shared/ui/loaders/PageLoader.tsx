import Logo from "@/shared/assets/logo.svg?react";
import { cn } from "@/shared/lib/utils";

type PageLoaderProps = {
    className?: string;
};

export default function PageLoader({ className }: PageLoaderProps) {
    return (
        <div
            className={cn(
                "flex flex-col items-center justify-center gap-5",
                className
            )}
        >
            <div className="relative flex size-32 items-center justify-center sm:size-40">
                <div className="absolute inset-0 rounded-full border border-border" />
                <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-primary" />

                <Logo className="size-16 sm:size-20" />
            </div>
        </div>
    );
}