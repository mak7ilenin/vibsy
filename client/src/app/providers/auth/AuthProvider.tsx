import { useQuery, useQueryClient } from "@tanstack/react-query";

import type { AuthContextValue, AuthUser } from "./types";
import { AuthContext } from "./auth-context";
import { getMe } from "@/features/auth/api";

type AuthProviderProps = {
    children: React.ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
    const queryClient = useQueryClient();

    const { data: user = null, isPending } = useQuery({
        queryKey: ["me"],
        queryFn: getMe,
        retry: false,
    });

    function setUser(user: AuthUser | null) {
        queryClient.setQueryData(["me"], user);
    }

    const value: AuthContextValue = {
        user,
        setUser,
        isAuthenticated: !!user,
        isLoading: isPending,
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}