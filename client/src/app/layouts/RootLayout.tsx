import { Outlet, useOutletContext } from "react-router";
import Header from "@/widgets/header/Header";

export type AppOutletContext = {
    openLogin: () => void;
};

export default function RootLayout() {
    const context = useOutletContext<AppOutletContext>();

    return (
        <div className="min-h-dvh overflow-hidden">
            <div className="mx-auto flex h-full w-full max-w-6xl flex-col overflow-hidden px-7 sm:px-16">
                <Header />

                <main className="min-h-0 flex-1 overflow-hidden">
                    <Outlet context={context} />
                </main>
            </div>
        </div>
    );
}
