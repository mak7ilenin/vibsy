export function formatEnumValue(value: string) {
    return value
        .replaceAll("_", " ")
        .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export function getLabel<T extends Record<string, string>>(
    labels: T,
    value: string
) {
    return labels[value as keyof T] ?? formatEnumValue(value);
}