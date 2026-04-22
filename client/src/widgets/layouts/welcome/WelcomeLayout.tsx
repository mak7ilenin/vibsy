import { Outlet } from "react-router";

import Header from "@/widgets/header/Header";
import WelcomeHeroVisual from "./WelcomeHeroVisual";

export default function WelcomeLayout() {
    return (
        <div className="relative min-h-screen overflow-hidden">
            <div className="relative z-10 mx-auto w-full max-w-6xl px-7 sm:px-16 pt-4 flex flex-col min-h-screen">
                <Header />
                <Outlet />
            </div>

            <WelcomeHeroVisual />
        </div>
    );
}