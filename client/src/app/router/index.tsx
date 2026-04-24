import { createBrowserRouter } from "react-router";

import RootLayout from "@/widgets/layouts/RootLayout";
import WelcomePage from "@/pages/WelcomePage";
import RegistrationPage from "@/pages/RegistrationPage";
import AppLayout from "@/widgets/layouts/AppLayout";

export const router = createBrowserRouter([
    {
        element: <AppLayout />,
        children: [
            {
                path: '/',
                element: <WelcomePage />
            },
            {
                element: <RootLayout />,
                children: [
                    { path: '/sign-up', element: <RegistrationPage /> }
                ]
            }
        ]
    }
]);