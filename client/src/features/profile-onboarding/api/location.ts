import type { ProfileLocation } from "@/entities/profile/model/types";

export default function getLocation(): Promise<ProfileLocation> {
    return new Promise((resolve, reject) => {
        if (!navigator.geolocation) {
            reject(new Error("Geolocation is not supported by this browser"));
            return;
        }

        navigator.geolocation.getCurrentPosition(
            async (pos) => {
                try {
                    const { latitude, longitude } = pos.coords;
                    const location = await reverseGeocode(latitude, longitude);

                    resolve(location);
                } catch (e) {
                    reject(e);
                }
            },
            (err) => reject(err)
        );
    });
}

type NominatimAddress = {
    city?: string;
    town?: string;
    village?: string;
    municipality?: string;
    city_district?: string;
    suburb?: string;
    county?: string;
    state?: string;
    country?: string;
    country_code?: string;
};

type NominatimReverseResponse = {
    lat?: string;
    lon?: string;
    display_name?: string;
    address?: NominatimAddress;
};

function getPlaceName(address?: NominatimAddress, displayName?: string) {
    return (
        address?.city ??
        address?.town ??
        address?.village ??
        address?.municipality ??
        address?.city_district ??
        address?.suburb ??
        address?.county ??
        address?.state ??
        displayName?.split(",")[0]?.trim() ??
        "Unknown location"
    );
}

function formatLocationName(address?: NominatimAddress, displayName?: string) {
    const placeName = getPlaceName(address, displayName);
    const countryCode = address?.country_code?.toUpperCase();

    return countryCode ? `${placeName}, ${countryCode}` : placeName;
}

async function reverseGeocode(lat: number, lon: number): Promise<ProfileLocation> {
    const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&accept-language=en`
    );

    if (!res.ok) {
        throw new Error("Failed to fetch location name");
    }

    const data = (await res.json()) as NominatimReverseResponse;

    return {
        name: formatLocationName(data.address, data.display_name),
        latitude: Number(data.lat ?? lat),
        longitude: Number(data.lon ?? lon),
    };
}

export const estonianCities = [
    { name: "Tallinn", latitude: 59.437, longitude: 24.7536 },
    { name: "Tartu", latitude: 58.3776, longitude: 26.729 },
    { name: "Narva", latitude: 59.3797, longitude: 28.1791 },
    { name: "Pärnu", latitude: 58.3859, longitude: 24.4971 },
] as const;