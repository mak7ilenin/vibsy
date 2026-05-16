import type { Profile } from "@/entities/profile/model/types";

export type EditProfileFormValues = Omit<
    Profile,
    "id" | "profileCompleted"
>;