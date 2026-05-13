import { Navigate, Outlet, useOutletContext } from "react-router";
import { useAuth } from "@/app/providers/auth";
import type { AppOutletContext } from "@/app/layouts/RootLayout";

import PageLoader from "@/shared/ui/loaders/PageLoader";

export default function ProtectedRoute() {
    const { isAuthenticated, isLoading, user } = useAuth();
    const context = useOutletContext<AppOutletContext>();

    if (isLoading) {
        return <PageLoader label="Loading your account" />;
    }

    if (!isAuthenticated) {
        return <Navigate to='/' replace />;
    }

    if (!user?.profileCompleted) {
        return <Navigate to='/onboarding' replace />;
    }

    return <Outlet context={context} />;
}