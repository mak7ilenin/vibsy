import { createBrowserRouter } from "react-router";

import RootLayout from "@/widgets/layouts/root/RootLayout";
import WelcomeLayout from "@/widgets/layouts/welcome/WelcomeLayout";
import WelcomePage from "@/pages/WelcomePage";

export const router = createBrowserRouter([
    {
        path: '/',
        element: <WelcomeLayout />,
        children: [
            { index: true, element: <WelcomePage /> }
        ]
    }
]);