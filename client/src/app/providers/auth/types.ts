export type AuthUser = {
    id: number;
    name: string;
    pictureUrl: string | null;
    profileCompleted: boolean;
};

export type AuthContextValue = {
    user: AuthUser | null;
    setUser: (user: AuthUser | null) => void;
    isAuthenticated: boolean;
    isLoading: boolean;
};