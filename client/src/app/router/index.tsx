import { createBrowserRouter } from "react-router";

import RootLayout from "@/widgets/layouts/RootLayout";
import WelcomePage from "@/pages/WelcomePage";
import RegistrationPage from "@/pages/RegistrationPage";

export const router = createBrowserRouter([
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
]);