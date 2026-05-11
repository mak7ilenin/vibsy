import { Navigate, Outlet } from "react-router";
import { useAuth } from "@/app/providers/auth";

export default function ProtectedRoute() {
    const { isAuthenticated, isLoading } = useAuth();

    if (isLoading) {
        // TODO: add spinner
        return null;
    }

    if (!isAuthenticated) {
        return <Navigate to='/' replace />;
    }

    return <Outlet />;
}