const dismissedMockUserIds = new Set<number>();

export function dismissMockUser(dismissedId: number) {
    dismissedMockUserIds.add(dismissedId);
}

export function getDismissedMockUserIds() {
    return dismissedMockUserIds;
}
