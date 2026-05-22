import { Suspense } from "react";

import PageLoader from "@/shared/ui/loaders/PageLoader";

type LazyRouteProps = {
    children: React.ReactNode;
};

export default function LazyRoute({ children }: LazyRouteProps) {
    return (
        <Suspense fallback={<PageLoader />}>
            {children}
        </Suspense>
    );
}
