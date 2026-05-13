import type { ActivityLevel } from "../model/types";

export const getAge = (birthDate: Date): number => {
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();

    const birthdayThisYear = new Date(
        today.getFullYear(),
        birthDate.getMonth(),
        birthDate.getDate()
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