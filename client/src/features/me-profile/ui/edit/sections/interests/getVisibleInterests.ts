type GetVisibleInterestsParams = {
    availableInterests: string[];
    selectedInterests: string[];
    showAll: boolean;
    initialVisibleCount: number;
};

export function getVisibleInterests({
    availableInterests,
    selectedInterests,
    showAll,
    initialVisibleCount,
}: GetVisibleInterestsParams) {
    const selectedSet = new Set(selectedInterests);

    const selectedAvailableInterests = availableInterests.filter((interest) =>
        selectedSet.has(interest)
    );

    const unselectedInterests = availableInterests.filter(
        (interest) => !selectedSet.has(interest)
    );

    const visibleUnselectedInterests = showAll
        ? unselectedInterests
        : unselectedInterests.slice(0, initialVisibleCount);

    return {
        visibleInterests: [
            ...selectedAvailableInterests,
            ...visibleUnselectedInterests,
        ],
        hiddenInterestsCount:
            unselectedInterests.length - visibleUnselectedInterests.length,
    };
}