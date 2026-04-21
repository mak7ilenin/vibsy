import { Outlet } from "react-router";
import Header from "@/widgets/header/Header";

export default function RootLayout() {
    return (
        <div className="mx-auto w-full min-h-screen max-w-6xl px-7 sm:px-16 pt-4 flex flex-col">
            <Header />

            <main className="flex-1">
                <Outlet />
            </main>
        </div>
    );
}