type Location = {
    name: string;
    latitude: number;
    longitude: number;
}

export default function getLocation(): Promise<Location> {
    return new Promise((resolve, reject) => {
        if (!navigator.geolocation) {
            reject("Geolocation not supported");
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

async function reverseGeocode(lat: number, lon: number) {
    const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&accept-language=en`
    );

    const data = await res.json();
    const location = data.address;

    const city = location.town ?? location.municipality ?? location.city_district;
    const countryCode = location.country_code?.toUpperCase();

    return {
        name: `${city}, ${countryCode}`,
        latitude: Number(data.lat),
        longitude: Number(data.lon),
    };
}

export const estonianCities = [
    { name: "Tallinn", latitude: 59.437, longitude: 24.7536 },
    { name: "Tartu", latitude: 58.3776, longitude: 26.729 },
    { name: "Narva", latitude: 59.3797, longitude: 28.1791 },
    { name: "Pärnu", latitude: 58.3859, longitude: 24.4971 },
] as const;