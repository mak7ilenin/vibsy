import type { Cortisol } from "@/entities/profile/model/types";

export function getCortisolHeroClass(value: Cortisol) {
    switch (value) {
        case "low":
            return "border-emerald-500/20 bg-emerald-500/[0.03]";
        case "medium":
            return "border-amber-500/20 bg-amber-500/[0.03]";
        case "high":
            return "border-rose-500/20 bg-rose-500/[0.03]";
    }
}

export function getCortisolBadgeClass(value: Cortisol) {
    switch (value) {
        case "low":
            return "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400";
        case "medium":
            return "border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400";
        case "high":
            return "border-rose-500/30 bg-rose-500/10 text-rose-600 dark:text-rose-400";
    }
}