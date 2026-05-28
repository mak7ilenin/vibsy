type PageLayoutProps = {
    children: React.ReactNode;
};

export default function PageLayout({ children }: PageLayoutProps) {
    return (
        // <div className="flex h-full min-h-0 overflow-hidden">
        // <div className="h-[calc(100dvh-6rem)] min-h-0 overflow-hidden sm:h-[calc(100dvh-11.5rem)]">
        <div className="flex w-full min-h-full items-center justify-center py-8 sm:py-12 pb-12 sm:pb-30">
            {children}
        </div>
    );
}