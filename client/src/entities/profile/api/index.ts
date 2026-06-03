import { api } from "@/shared/api/client";

import type {
    ProfileDto,
    BioDto,
    PatchBioRequest,
    PatchProfileRequest,
    InterestDto,
} from "../model/dto";

export function getMyProfile() {
    return api<ProfileDto>("/me/profile", {
        method: "GET",
    });
}

export function getMyBio() {
    return api<BioDto>("/me/bio", {
        method: "GET",
    });
}

export function patchProfile(payload: PatchProfileRequest) {
    return api<ProfileDto>("/me/profile", {
        method: "PATCH",
        bodyJson: payload,
    });
}

export function patchBio(payload: PatchBioRequest) {
    return api<BioDto>("/me/bio", {
        method: "PATCH",
        bodyJson: payload,
    });
}

export function getUserBio(userId: number) {
    return api<BioDto>(`/users/${userId}/bio`, {
        method: 'GET',
    });
}

export function getUserProfile(userId: number) {
    return api<ProfileDto>(`/users/${userId}/profile`, {
        method: 'GET',
    });
}

export function getInterests() {
    return api<InterestDto[]>("/interests", {
        method: 'GET',
    });
}