type FittedPageLayoutProps = {
    children: React.ReactNode;
};

export default function FittedPageLayout({ children }: FittedPageLayoutProps) {
    return (
        // <div className="flex h-full min-h-0 overflow-hidden">
        <div className="h-[calc(100dvh-6rem)] min-h-0 overflow-hidden sm:h-[calc(100dvh-11.5rem)]">
            {children}
        </div>
    );
}