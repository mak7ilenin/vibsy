export function formatDistanceKm(distanceKm?: number | null) {
    if (distanceKm == null || Number.isNaN(distanceKm)) {
        return null;
    }

    if (distanceKm < 1) {
        return `${Math.round(distanceKm * 1000)} m away`;
    }

    if (distanceKm < 10) {
        return `${distanceKm.toFixed(1)} km away`;
    }

    return `${Math.round(distanceKm)} km away`;
}