import { Outlet, useOutletContext } from "react-router";
import Header from "@/widgets/header/Header";

type AppOutletContext = {
    openLogin: () => void;
};

export default function RootLayout() {
    const context = useOutletContext<AppOutletContext>();

    return (
        <div className="mx-auto w-full min-h-screen max-w-6xl px-7 sm:px-16 flex flex-col">
            <Header />

            <main className="flex flex-1 flex-col py-[7svh] sm:py-[3svh]">
                <Outlet context={context} />
            </main>
        </div>
    );
}
