import { Suspense } from "react";

import PageLoader from "@/shared/ui/loaders/PageLoader";

type LazyRouteProps = {
    children: React.ReactNode;
    loaderClassName?: string;
};

export default function LazyRoute({
    children,
    loaderClassName = "flex min-h-[360px]",
}: LazyRouteProps) {
    return (
        <Suspense fallback={<PageLoader className={loaderClassName} />}>
            {children}
        </Suspense>
    );
}