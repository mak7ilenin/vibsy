import { createBrowserRouter } from "react-router";

import RootLayout from "@/widgets/layouts/RootLayout";
import WelcomePage from "@/pages/WelcomePage";

export const router = createBrowserRouter([
    {
        path: "/",
        Component: RootLayout,
        children: [
            { index: true, Component: WelcomePage },
        ],
    },
]);