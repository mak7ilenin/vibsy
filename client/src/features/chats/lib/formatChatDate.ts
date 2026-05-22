import { isSameDay, isThisWeek, isToday, isYesterday } from "date-fns";

export function formatChatDate(value?: string | Date | null) {
    if (!value) return "";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "";
    if (isToday(date)) return formatTime(date);
    if (isYesterday(date)) return "Yesterday";
    if (isThisWeek(date, { weekStartsOn: 1 })) {
        return new Intl.DateTimeFormat("en", { weekday: "short" }).format(date);
    }

    return new Intl.DateTimeFormat("en", {
        month: "short",
        day: "numeric",
    }).format(date);
}

export function getChatDateSection(value?: string | Date | null) {
    if (!value) return "Older";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "Older";
    if (isToday(date)) return "Today";
    if (isYesterday(date)) return "Yesterday";
    if (isThisWeek(date, { weekStartsOn: 1 })) return "This week";

    return new Intl.DateTimeFormat("en", {
        month: "long",
        year: isSameDay(date, new Date()) ? undefined : "numeric",
    }).format(date);
}

function formatTime(date: Date) {
    return new Intl.DateTimeFormat("en", {
        hour: "numeric",
        minute: "2-digit",
    }).format(date);
}
