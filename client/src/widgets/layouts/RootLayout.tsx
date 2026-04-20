import { Outlet } from "react-router";
import Header from "@/widgets/header/Header";

import '@/shared/styles/global.css';

export default function RootLayout() {
    return (
        <div className="mx-auto w-full max-w-6xl px-16 pt-6">
            <Header />

            <main className="mt-2">
                <Outlet />
            </main>
        </div>
    );
}