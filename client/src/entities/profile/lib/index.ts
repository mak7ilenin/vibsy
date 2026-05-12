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
}

export const getActivityLevelText = (activityLevel: string): string => {
    const activityLevelMap: Record<string, string> = {
        low: "Chill",
        moderate: "Balanced",
        high: "Active",
    };

    return activityLevelMap[activityLevel] ?? activityLevel;
};