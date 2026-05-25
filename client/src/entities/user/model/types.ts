import type { Gender } from "@/entities/profile/model/types";

export interface User {
    id: number;
    email: string;
}

export interface PublicUserSummary {
    id: number;
    pictureUrl: string;
    firstName: string;
    location: string;
    aboutMe: string;
    gender: Gender;
    online: boolean;
}