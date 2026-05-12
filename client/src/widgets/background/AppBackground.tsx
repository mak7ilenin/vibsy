export default function AppBackground() {
    return (
        <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
            {/* Light theme */}
            <div
                className="
                    absolute inset-0
                    bg-[image:var(--bg-app-light)]
                    opacity-100
                    transition-opacity duration-300 ease-out
                    dark:opacity-0
                "
            />

            {/* Dark theme */}
            <div
                className="
                    absolute inset-0
                    bg-[image:var(--bg-app-dark)]
                    opacity-0
                    transition-opacity duration-300 ease-out
                    dark:opacity-100
                "
            />
        </div>
    );
}