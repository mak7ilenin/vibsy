import { api } from "@/shared/api/client";
import type { ProfileDto } from "@/entities/profile/model/dto";

import { API_URL } from "../config/env";

export async function uploadProfilePicture(file: File): Promise<string> {
    const formData = new FormData();
    formData.append("file", file);

    const res = await api<ProfileDto>("/me/profile/picture", {
        method: "POST",
        body: formData,
    });

    if (!res.pictureUrl) {
        throw new Error("Upload response did not include pictureUrl.");
    }

    return getMediaImageUrl(res.pictureUrl);
}

export function getMediaImageUrl(pictureUrl: string) {
    if (pictureUrl.startsWith("http")) {
        return pictureUrl;
    }

    if (pictureUrl.startsWith("/media/images/")) {
        return `${API_URL}${pictureUrl}`;
    }

    return `${API_URL}/media/images/${pictureUrl}`;
}