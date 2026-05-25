export const connectionQueryKeys = {
    all: ["connections"] as const,
    summary: (authUserId: number) =>
        ["connections", "summary", authUserId] as const,
};