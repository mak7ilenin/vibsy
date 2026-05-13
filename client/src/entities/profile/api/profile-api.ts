import { api } from "@/shared/api/client";

import type {
    BioResponse,
    MeProfileResponse,
    PatchMeBioRequest,
    PatchMeProfileRequest,
} from "./dto";

export function patchMeProfile(payload: PatchMeProfileRequest) {
    return api<MeProfileResponse>("/me/profile", {
        method: "PATCH",
        bodyJson: payload,
    });
}

export function patchMeBio(payload: PatchMeBioRequest) {
    return api<BioResponse>("/me/bio", {
        method: "PATCH",
        bodyJson: payload,
    });
}
