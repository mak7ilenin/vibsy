import type { ActivityLevel } from "../model/types";

export const getAge = (birthDate: string): number => {
    const date = new Date(birthDate);
    const today = new Date();

    let age = today.getFullYear() - date.getFullYear();

    const birthdayThisYear = new Date(
        today.getFullYear(),
        date.getMonth(),
        date.getDate()
    );

    if (today < birthdayThisYear) {
        age -= 1;
    }

    return age;
};

export const getActivityLevelText = (activityLevel: ActivityLevel): string => {
    const activityLevelMap: Record<ActivityLevel, string> = {
        low: "Chill",
        moderate: "Balanced",
        high: "Active",
    };

    return activityLevelMap[activityLevel];
};