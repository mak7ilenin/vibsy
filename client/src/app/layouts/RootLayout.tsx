import { Outlet, useOutletContext } from "react-router";
import Header from "@/widgets/header/Header";
import PageLayout from "@/shared/ui/layouts/PageLayout";

export type AppOutletContext = {
    openLogin: () => void;
};

export default function RootLayout() {
    const context = useOutletContext<AppOutletContext>();

    return (
        <div className="flex min-h-dvh overflow-hidden">
            <div className="mx-auto flex flex-1 w-full max-w-6xl flex-col overflow-hidden px-7 sm:px-16">
                <Header />

                <main className="flex w-full min-h-0 flex-1 overflow-hidden">
                    <PageLayout>
                        <Outlet context={context} />
                    </PageLayout>
                </main>
            </div>
        </div>
    );
}
