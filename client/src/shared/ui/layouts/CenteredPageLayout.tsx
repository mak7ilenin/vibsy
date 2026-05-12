type CenteredPageLayoutProps = {
    children: React.ReactNode;
};

export default function CenteredPageLayout({ children }: CenteredPageLayoutProps) {
    return (
        <div className="flex min-h-full items-center justify-center py-8 sm:py-12">
            {children}
        </div>
    );
}